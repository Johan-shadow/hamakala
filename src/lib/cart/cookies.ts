import { cookies } from 'next/headers';
import { CART_COOKIE_NAME } from '@/lib/constants';

export async function getCartToken() {
  const store = await cookies();
  return store.get(CART_COOKIE_NAME)?.value ?? null;
}

export async function clearCartCookie() {
  const store = await cookies();
  store.delete(CART_COOKIE_NAME);
}

export async function setCartCookie(token: string) {
  const store = await cookies();
  store.set(CART_COOKIE_NAME, token, {
    httpOnly: true,
    sameSite: 'lax',
    secure: process.env.NODE_ENV === 'production',
    path: '/',
    maxAge: 30 * 24 * 60 * 60,
  });
}
