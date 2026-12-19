import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { CheckoutForm } from '@/components/checkout/checkout-form';
import { getCurrentUser } from '@/lib/auth/session';
import { getCartToken } from '@/lib/cart/cookies';
import { resolveCartForRead, serializeCart } from '@/lib/cart/service';

export const metadata: Metadata = {
  title: 'تکمیل سفارش',
  description: 'ثبت نشانی و پرداخت سفارش هاما کالا.',
  robots: { index: false, follow: true },
};

export const dynamic = 'force-dynamic';

export default async function CheckoutPage({
  searchParams,
}: {
  searchParams: Promise<{ payment?: string }>;
}) {
  const user = await getCurrentUser();
  if (!user) {
    redirect('/auth?next=/checkout');
  }

  const [token, { payment }] = await Promise.all([getCartToken(), searchParams]);
  const cart = serializeCart(await resolveCartForRead({ token, userId: user.id }));

  if (cart.items.length === 0) {
    redirect('/cart');
  }

  return (
    <CheckoutForm
      defaultName={user.name ?? ''}
      defaultPhone={user.phone}
      total={cart.total}
      cart={cart}
      paymentFailed={payment === 'failed'}
    />
  );
}
