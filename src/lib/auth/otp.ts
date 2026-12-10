import { createHmac, randomBytes, randomInt, timingSafeEqual } from 'node:crypto';
import { prisma } from '@/lib/prisma';
import { withSerializableTransaction } from '@/lib/db';
import { AppError } from '@/lib/http';
import { OTP_MAX_ATTEMPTS, OTP_TTL_SECONDS } from '@/lib/constants';
import { getSmsService } from '@/lib/sms/service';
import { hashToken } from './session';
import { attachCartToUser } from '@/lib/cart/service';
import { normalizePhone } from '@/lib/format';

function otpSecret() {
  const secret = process.env.OTP_SECRET;
  if (!secret) {
    throw new AppError('OTP_SECRET پیکربندی نشده است.', 500, 'OTP_NOT_CONFIGURED');
  }
  return secret;
}

function hashOtp(phone: string, code: string) {
  return createHmac('sha256', otpSecret()).update(`${phone}:${code}`).digest('hex');
}

export async function requestOtp(rawPhone: string) {
  const phone = normalizePhone(rawPhone);
  if (!/^09\d{9}$/.test(phone)) {
    throw new AppError('شماره موبایل معتبر نیست.', 422, 'INVALID_PHONE');
  }

  const latest = await prisma.phoneOtp.findFirst({
    where: { phone },
    orderBy: { createdAt: 'desc' },
  });
  if (latest && Date.now() - latest.createdAt.getTime() < 60_000) {
    const retryAfter = Math.ceil(
      (60_000 - (Date.now() - latest.createdAt.getTime())) / 1000
    );
    throw new AppError(
      `برای ارسال دوباره ${retryAfter} ثانیه صبر کنید.`,
      429,
      'OTP_RATE_LIMITED'
    );
  }

  const lastHour = await prisma.phoneOtp.count({
    where: { phone, createdAt: { gte: new Date(Date.now() - 60 * 60 * 1000) } },
  });
  if (lastHour >= 5) {
    throw new AppError(
      'تعداد درخواست‌های کد تایید زیاد است. یک ساعت دیگر تلاش کنید.',
      429,
      'OTP_RATE_LIMITED'
    );
  }

  const code = String(randomInt(0, 100_000)).padStart(5, '0');
  const expiresAt = new Date(Date.now() + OTP_TTL_SECONDS * 1000);

  const record = await prisma.phoneOtp.create({
    data: {
      phone,
      codeHash: hashOtp(phone, code),
      expiresAt,
    },
  });

  try {
    await getSmsService().sendOtp(phone, code);
  } catch (error) {
    await prisma.phoneOtp.delete({ where: { id: record.id } }).catch(() => null);
    throw error;
  }

  const expose = process.env.AUTH_EXPOSE_OTP === 'true' && process.env.NODE_ENV !== 'production';
  return {
    phone,
    expiresInSeconds: OTP_TTL_SECONDS,
    ...(expose ? { devCode: code } : {}),
  };
}

export async function verifyOtpAndSignIn({
  rawPhone,
  code,
  cartToken,
}: {
  rawPhone: string;
  code: string;
  cartToken?: string | null;
}) {
  const phone = normalizePhone(rawPhone);
  if (!/^09\d{9}$/.test(phone)) {
    throw new AppError('شماره موبایل معتبر نیست.', 422, 'INVALID_PHONE');
  }
  if (!/^\d{5}$/.test(code)) {
    throw new AppError('کد تایید باید ۵ رقم باشد.', 422, 'INVALID_OTP');
  }

  const record = await prisma.phoneOtp.findFirst({
    where: { phone, consumedAt: null },
    orderBy: { createdAt: 'desc' },
  });

  if (!record) {
    throw new AppError('کدی برای این شماره ثبت نشده است. دوباره درخواست کنید.', 400, 'OTP_NOT_FOUND');
  }
  if (record.expiresAt.getTime() <= Date.now()) {
    throw new AppError('کد تایید منقضی شده است. دوباره درخواست کنید.', 400, 'OTP_EXPIRED');
  }
  if (record.attempts >= OTP_MAX_ATTEMPTS) {
    throw new AppError('تعداد تلاش‌های ناموفق زیاد است. کد جدید بگیرید.', 429, 'OTP_LOCKED');
  }

  const expected = Buffer.from(record.codeHash, 'hex');
  const received = Buffer.from(hashOtp(phone, code), 'hex');
  const matches = expected.length === received.length && timingSafeEqual(expected, received);

  if (!matches) {
    await prisma.phoneOtp.update({
      where: { id: record.id },
      data: { attempts: { increment: 1 } },
    });
    throw new AppError('کد وارد شده صحیح نیست.', 400, 'INVALID_OTP');
  }

  return withSerializableTransaction(async (tx) => {
    const consumed = await tx.phoneOtp.updateMany({
      where: { id: record.id, consumedAt: null },
      data: { consumedAt: new Date() },
    });
    if (consumed.count === 0) {
      throw new AppError('این کد قبلاً استفاده شده است.', 400, 'OTP_USED');
    }

    const user = await tx.user.upsert({
      where: { phone },
      update: {},
      create: { phone },
    });

    const sessionToken = randomBytes(32).toString('base64url');
    const expiresAt = new Date(
      Date.now() + Number(process.env.SESSION_TTL_DAYS ?? 14) * 24 * 60 * 60 * 1000
    );

    await tx.session.create({
      data: { userId: user.id, tokenHash: hashToken(sessionToken), expiresAt },
    });

    const cart = await attachCartToUser(tx, user.id, cartToken);

    return {
      token: sessionToken,
      expiresAt,
      user: { id: user.id, phone: user.phone, name: user.name, role: user.role },
      cartToken: cart.token,
    };
  });
}
