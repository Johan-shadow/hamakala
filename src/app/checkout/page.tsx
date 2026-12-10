import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import { CheckoutForm } from '@/components/checkout/checkout-form';
import { PageIntro } from '@/components/layout/page-heading';
import { PageShell } from '@/components/layout/page-shell';
import { OrderSummary } from '@/components/orders/order-summary';
import { getCurrentUser } from '@/lib/auth/session';
import { getCartToken } from '@/lib/cart/cookies';
import { resolveCartForRead, serializeCart } from '@/lib/cart/service';

export const metadata: Metadata = {
  title: 'تکمیل سفارش',
  description: 'ثبت نشانی و پرداخت سفارش هاما کالا.',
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
    <PageShell>
      <div className="flex flex-col gap-5">
        <PageIntro
          eyebrow="مرحله ۲ از ۲"
          title="تکمیل سفارش"
          description="نشانی تحویل را وارد کنید. پس از تایید، به درگاه پرداخت منتقل می‌شوید."
        />

        {payment === 'failed' ? (
          <p className="rounded-2xl bg-light-error-container px-4 py-3 font-body text-label-sm text-light-on-error-container">
            پرداخت قبلی تکمیل نشد. سبد خرید شما حفظ شده است؛ دوباره تلاش کنید.
          </p>
        ) : null}

        <div className="grid gap-5 lg:grid-cols-[1fr_360px] lg:items-start">
          <CheckoutForm
            defaultName={user.name ?? ''}
            defaultPhone={user.phone}
            total={cart.total}
          />

          <aside className="flex flex-col gap-3 lg:sticky lg:top-24">
            <OrderSummary
              items={cart.items}
              subtotal={cart.subtotal}
              shippingFee={cart.shippingFee}
              total={cart.total}
            />
            <a
              href="/cart"
              className="inline-flex items-center gap-1.5 px-1 font-label text-label-sm text-light-on-surface-variant transition-colors hover:text-light-primary"
            >
              <ArrowRight className="h-3.5 w-3.5" aria-hidden />
              بازگشت به سبد خرید
            </a>
          </aside>
        </div>
      </div>
    </PageShell>
  );
}
