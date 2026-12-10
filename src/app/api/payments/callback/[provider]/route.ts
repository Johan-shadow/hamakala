import { NextResponse, type NextRequest } from 'next/server';
import { confirmPayment } from '@/lib/orders/service';
import { AppError, jsonError } from '@/lib/http';

export async function GET(
  request: NextRequest,
  context: { params: Promise<{ provider: string }> }
) {
  const authority = request.nextUrl.searchParams.get('authority');
  const status = request.nextUrl.searchParams.get('status');
  const signature = request.nextUrl.searchParams.get('signature');

  try {
    if (!authority) {
      throw new AppError('شناسه تراکنش ارسال نشده است.', 400, 'INVALID_PAYMENT_REQUEST');
    }

    const { provider } = await context.params;
    const result = await confirmPayment({ provider, authority, status, signature });

    const target = new URL(
      `/checkout/confirm/${result.code}?payment=${result.ok ? 'success' : 'failed'}`,
      request.url
    );
    return NextResponse.redirect(target, 303);
  } catch (error) {
    if (error instanceof AppError) {
      const target = new URL('/checkout?payment=failed', request.url);
      return NextResponse.redirect(target, 303);
    }
    if (process.env.NODE_ENV !== 'production') {
      console.error('[payment callback]', error);
    }
    return jsonError(error);
  }
}
