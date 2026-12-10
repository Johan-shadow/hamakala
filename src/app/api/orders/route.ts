import { NextResponse } from 'next/server';
import { getCurrentUser } from '@/lib/auth/session';
import { getCartToken } from '@/lib/cart/cookies';
import { createOrder } from '@/lib/orders/service';
import { createOrderSchema } from '@/lib/orders/validation';
import { AppError, assertSameOrigin, jsonError, readJson } from '@/lib/http';

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const user = await getCurrentUser();
    if (!user) throw new AppError('برای ثبت سفارش ابتدا وارد شوید.', 401, 'UNAUTHORIZED');

    const body = await readJson(request);
    const parsed = createOrderSchema.parse(body);
    const token = await getCartToken();

    const result = await createOrder({
      userId: user.id,
      cartToken: token,
      clientRequestId: parsed.clientRequestId,
      address: {
        recipientName: parsed.recipientName,
        phone: parsed.phone,
        province: parsed.province,
        city: parsed.city,
        address: parsed.address,
        postalCode: parsed.postalCode ? parsed.postalCode : null,
        note: parsed.note ? parsed.note : null,
      },
    });

    return NextResponse.json(result);
  } catch (error) {
    return jsonError(error);
  }
}
