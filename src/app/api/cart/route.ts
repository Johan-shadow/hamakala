import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getCurrentUser } from '@/lib/auth/session';
import { getCartToken, setCartCookie } from '@/lib/cart/cookies';
import { addCartItem, resolveCartForRead, serializeCart } from '@/lib/cart/service';
import { assertSameOrigin, jsonError, readJson } from '@/lib/http';

const addItemSchema = z.object({
  optionId: z.string().min(1, 'گزینه محصول معتبر نیست.'),
  quantity: z.number().int().min(1).max(20),
});

export async function GET() {
  try {
    const [user, token] = await Promise.all([getCurrentUser(), getCartToken()]);
    const cart = await resolveCartForRead({ token, userId: user?.id });
    return NextResponse.json({ cart: serializeCart(cart) });
  } catch (error) {
    return jsonError(error);
  }
}

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const [user, token] = await Promise.all([getCurrentUser(), getCartToken()]);
    const body = await readJson(request);
    const { optionId, quantity } = addItemSchema.parse(body);

    const result = await addCartItem({
      token,
      userId: user?.id,
      optionId,
      quantity,
    });

    if (result.token !== token) {
      await setCartCookie(result.token);
    }

    return NextResponse.json({ cart: serializeCart(result.cart) });
  } catch (error) {
    return jsonError(error);
  }
}
