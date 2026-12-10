import { createHmac, timingSafeEqual } from 'node:crypto';
import type { PaymentProvider } from '@prisma/client';
import { AppError } from '@/lib/http';
import type { CreatePaymentInput, PaymentGateway, VerifyPaymentInput, VerifyPaymentResult } from './types';

function sandboxSecret() {
  const secret = process.env.PAYMENT_SANDBOX_SECRET;
  if (!secret) {
    throw new AppError(
      'PAYMENT_SANDBOX_SECRET پیکربندی نشده است.',
      503,
      'PAYMENT_NOT_CONFIGURED'
    );
  }
  return secret;
}

function sign(payload: string) {
  return createHmac('sha256', sandboxSecret()).update(payload).digest('hex');
}

function safeEqual(a: string, b: string) {
  const left = Buffer.from(a);
  const right = Buffer.from(b);
  return left.length === right.length && timingSafeEqual(left, right);
}

export class SandboxGateway implements PaymentGateway {
  provider: PaymentProvider = 'SANDBOX';

  async createPayment({ authority, amount }: CreatePaymentInput) {
    if (
      process.env.NODE_ENV === 'production' &&
      process.env.ALLOW_SANDBOX_PAYMENTS !== 'true'
    ) {
      throw new AppError(
        'درگاه آزمایشی در محیط production غیرفعال است. درگاه پرداخت واقعی را پیکربندی کنید.',
        503,
        'PAYMENT_NOT_CONFIGURED'
      );
    }

    const signature = sign(`${authority}:${amount}`);
    const params = new URLSearchParams({ authority, signature });
    return { redirectUrl: `/api/payments/sandbox/start?${params.toString()}` };
  }

  async verifyCallback({
    authority,
    amount,
    status,
    signature,
  }: VerifyPaymentInput): Promise<VerifyPaymentResult> {
    if (!status || !signature) {
      return { ok: false, failureReason: 'پاسخ درگاه ناقص است.' };
    }

    const expected = sign(`${authority}:${amount}:${status}`);
    if (!safeEqual(expected, signature)) {
      return { ok: false, failureReason: 'امضای پاسخ درگاه معتبر نیست.' };
    }

    if (status === 'OK') {
      return {
        ok: true,
        referenceId: `SBX-${authority.slice(0, 10).toUpperCase()}`,
      };
    }

    return {
      ok: false,
      canceled: status === 'CANCELED',
      failureReason:
        status === 'CANCELED'
          ? 'پرداخت توسط کاربر لغو شد.'
          : 'پرداخت از سوی درگاه تایید نشد.',
    };
  }
}

class ZarinpalGateway implements PaymentGateway {
  provider: PaymentProvider = 'ZARINPAL';

  async createPayment(): Promise<{ redirectUrl: string }> {
    throw new AppError(
      'اتصال به درگاه زرین‌پال هنوز پیاده‌سازی نشده است. PAYMENT_PROVIDER را روی sandbox بگذارید.',
      503,
      'PAYMENT_NOT_CONFIGURED'
    );
  }

  async verifyCallback(): Promise<VerifyPaymentResult> {
    throw new AppError(
      'اتصال به درگاه زرین‌پال هنوز پیاده‌سازی نشده است.',
      503,
      'PAYMENT_NOT_CONFIGURED'
    );
  }
}

class IdPayGateway implements PaymentGateway {
  provider: PaymentProvider = 'IDPAY';

  async createPayment(): Promise<{ redirectUrl: string }> {
    throw new AppError(
      'اتصال به درگاه آیدی‌پی هنوز پیاده‌سازی نشده است. PAYMENT_PROVIDER را روی sandbox بگذارید.',
      503,
      'PAYMENT_NOT_CONFIGURED'
    );
  }

  async verifyCallback(): Promise<VerifyPaymentResult> {
    throw new AppError(
      'اتصال به درگاه آیدی‌پی هنوز پیاده‌سازی نشده است.',
      503,
      'PAYMENT_NOT_CONFIGURED'
    );
  }
}

const gateways: Record<PaymentProvider, PaymentGateway> = {
  SANDBOX: new SandboxGateway(),
  ZARINPAL: new ZarinpalGateway(),
  IDPAY: new IdPayGateway(),
};

export function getPaymentGateway(provider?: PaymentProvider): PaymentGateway {
  const selected = (
    provider ??
    (process.env.PAYMENT_PROVIDER ?? 'sandbox').toUpperCase()
  ) as PaymentProvider;

  const gateway = gateways[selected];
  if (!gateway) {
    throw new AppError('درگاه پرداخت نامعتبر است.', 500, 'PAYMENT_NOT_CONFIGURED');
  }
  return gateway;
}

export function verifySandboxStartSignature(
  authority: string,
  amount: number,
  signature: string
) {
  return safeEqual(sign(`${authority}:${amount}`), signature);
}

export function getSandboxStartStatus() {
  return process.env.PAYMENT_SANDBOX_RESULT === 'failed' ? 'FAILED' : 'OK';
}

export function signSandboxStatus(authority: string, amount: number, status: string) {
  const secret = process.env.PAYMENT_SANDBOX_SECRET ?? '';
  return createHmac('sha256', secret)
    .update(`${authority}:${amount}:${status}`)
    .digest('hex');
}
