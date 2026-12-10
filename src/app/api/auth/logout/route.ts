import { NextResponse } from 'next/server';
import { destroyCurrentSession } from '@/lib/auth/session';
import { clearCartCookie } from '@/lib/cart/cookies';
import { assertSameOrigin, jsonError } from '@/lib/http';

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    await destroyCurrentSession();
    await clearCartCookie();
    return NextResponse.json({ ok: true });
  } catch (error) {
    return jsonError(error);
  }
}
