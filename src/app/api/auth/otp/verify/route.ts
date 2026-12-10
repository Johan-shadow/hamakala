import { NextResponse } from 'next/server';
import { verifyOtpSchema } from '@/lib/auth/validation';
import { verifyOtpAndSignIn } from '@/lib/auth/otp';
import { setSessionCookie } from '@/lib/auth/session';
import { getCartToken, setCartCookie } from '@/lib/cart/cookies';
import { assertSameOrigin, jsonError, readJson } from '@/lib/http';

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const body = await readJson(request);
    const { phone, code } = verifyOtpSchema.parse(body);
    const cartToken = await getCartToken();

    const result = await verifyOtpAndSignIn({ rawPhone: phone, code, cartToken });

    await setSessionCookie(result.token, result.expiresAt);
    await setCartCookie(result.cartToken);

    return NextResponse.json({ user: result.user });
  } catch (error) {
    return jsonError(error);
  }
}
