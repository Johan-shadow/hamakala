import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AuthForm } from '@/components/auth/auth-form';
import { safeNextPath } from '@/lib/auth/redirect';
import { getCurrentUser } from '@/lib/auth/session';
import { getCartToken } from '@/lib/cart/cookies';
import { resolveCartForRead, serializeCart } from '@/lib/cart/service';

export const metadata: Metadata = {
  title: 'ورود و ثبت‌نام',
  description: 'ورود یا ثبت‌نام با شماره موبایل و کد تایید در هاما کالا.',
  robots: { index: false, follow: true },
};

export const dynamic = 'force-dynamic';

export default async function AuthPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const nextPath = safeNextPath(next, '/');
  const user = await getCurrentUser();

  if (user) {
    redirect(nextPath);
  }

  const token = await getCartToken();
  const cart = serializeCart(await resolveCartForRead({ token, userId: null }));

  return <AuthForm nextPath={nextPath} cart={cart} />;
}
