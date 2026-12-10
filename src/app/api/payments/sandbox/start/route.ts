import { NextResponse, type NextRequest } from 'next/server';
import { PaymentStatus } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import {
  getSandboxStartStatus,
  signSandboxStatus,
  verifySandboxStartSignature,
} from '@/lib/payments/gateway';
import { AppError, jsonError } from '@/lib/http';

export async function GET(request: NextRequest) {
  try {
    const authority = request.nextUrl.searchParams.get('authority');
    const signature = request.nextUrl.searchParams.get('signature');
    if (!authority || !signature) {
      throw new AppError('اطلاعات درگاه ناقص است.', 400, 'INVALID_PAYMENT_REQUEST');
    }

    const payment = await prisma.payment.findUnique({
      where: { authority },
      include: { order: true },
    });

    if (!payment) {
      throw new AppError('تراکنش پیدا نشد.', 404, 'PAYMENT_NOT_FOUND');
    }

    if (payment.provider !== 'SANDBOX') {
      throw new AppError('این مسیر فقط برای درگاه آزمایشی است.', 400, 'INVALID_PROVIDER');
    }

    if (!verifySandboxStartSignature(authority, payment.amount, signature)) {
      throw new AppError('امضای درگاه معتبر نیست.', 403, 'INVALID_SIGNATURE');
    }

    if (payment.status === PaymentStatus.SUCCEEDED) {
      return NextResponse.redirect(
        new URL(`/checkout/confirm/${payment.order.code}?payment=success`, request.url),
        303
      );
    }

    const status = getSandboxStartStatus();
    const callbackSignature = signSandboxStatus(authority, payment.amount, status);
    const callback = new URL('/api/payments/callback/sandbox', request.url);
    callback.searchParams.set('authority', authority);
    callback.searchParams.set('status', status);
    callback.searchParams.set('signature', callbackSignature);

    return NextResponse.redirect(callback, 303);
  } catch (error) {
    return jsonError(error);
  }
}
