import { NextResponse } from 'next/server';
import { z } from 'zod';
import { getCurrentUser } from '@/lib/auth/session';
import { getCartToken, setCartCookie } from '@/lib/cart/cookies';
import { removeCartItem, serializeCart, updateCartItem } from '@/lib/cart/service';
import { assertSameOrigin, jsonError, readJson } from '@/lib/http';

const updateSchema = z.object({
  quantity: z.number().int().min(0).max(20),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    assertSameOrigin(request);
    const [user, token, body] = await Promise.all([
      getCurrentUser(),
      getCartToken(),
      readJson(request),
    ]);
    const { quantity } = updateSchema.parse(body);
    const { id } = await context.params;

    const result = await updateCartItem({
      token,
      userId: user?.id,
      itemId: id,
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

export async function DELETE(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  try {
    assertSameOrigin(request);
    const [user, token] = await Promise.all([getCurrentUser(), getCartToken()]);
    const { id } = await context.params;

    const result = await removeCartItem({ token, userId: user?.id, itemId: id });

    if (result.token !== token) {
      await setCartCookie(result.token);
    }

    return NextResponse.json({ cart: serializeCart(result.cart) });
  } catch (error) {
    return jsonError(error);
  }
}
