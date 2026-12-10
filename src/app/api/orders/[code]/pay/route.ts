import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/session';
import { retryOrderPayment } from '@/lib/orders/service';
import { AppError, assertSameOrigin, jsonError } from '@/lib/http';

export async function POST(
  request: Request,
  context: { params: Promise<{ code: string }> }
) {
  try {
    assertSameOrigin(request);
    const user = await getCurrentUser();
    if (!user) throw new AppError('برای پرداخت ابتدا وارد شوید.', 401, 'UNAUTHORIZED');

    const { code } = await context.params;
    const result = await retryOrderPayment(code, user.id);
    return NextResponse.json(result);
  } catch (error) {
    return jsonError(error);
  }
}
