import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { Icon } from '@/components/ui/icon';
import { MobileNav } from '@/components/layout/mobile-nav';
import { PageHeader } from '@/components/layout/page-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { OrderStatusBadge, OrderTimeline } from '@/components/orders/order-timeline';
import { OrderSummary } from '@/components/orders/order-summary';
import { PaymentResultDialog } from '@/components/checkout/payment-result-dialog';
import { RetryPaymentButton } from '@/components/checkout/retry-payment-button';
import { getCurrentUser } from '@/lib/auth/session';
import { getOrderForConfirmation } from '@/lib/orders/service';
import { formatDateTime, formatOrderCode } from '@/lib/format';

export const metadata: Metadata = {
  title: 'تایید سفارش',
  description: 'نتیجه ثبت و پرداخت سفارش هاما کالا.',
  robots: { index: false, follow: true },
};

export const dynamic = 'force-dynamic';

export default async function CheckoutConfirmPage({
  params,
  searchParams,
}: {
  params: Promise<{ code: string }>;
  searchParams: Promise<{ payment?: string }>;
}) {
  const user = await getCurrentUser();
  const { code } = await params;
  if (!user) {
    redirect(`/auth?next=/checkout/confirm/${encodeURIComponent(code)}`);
  }

  const [{ payment }, order] = await Promise.all([
    searchParams,
    getOrderForConfirmation(code, user.id),
  ]);
  if (!order) notFound();

  const result = payment === 'success' || payment === 'failed' || payment === 'pending' ? payment : null;
  const needsPayment = order.paymentStatus !== 'SUCCEEDED';

  return (
    <div className="min-h-screen bg-light-surface">
      <PaymentResultDialog
        code={order.code}
        result={result}
        paymentStatus={order.paymentStatus}
        total={order.total}
      />

      <div className="mx-auto flex min-h-[884px] w-full max-w-md flex-col gap-gutter-lg bg-light-surface-container-lowest px-page-margin pt-gutter-md md:my-6 md:max-w-3xl md:rounded-3xl md:border md:border-light-outline-variant/50 md:px-gutter-xl md:pb-gutter-xl md:shadow-sm lg:max-w-5xl">
        <PageHeader />

        <main className="mx-auto flex w-full max-w-xl flex-col gap-gutter-lg md:max-w-none">
          <div className="flex flex-col items-center gap-2 text-center">
            <h1 className="font-headline text-headline-lg text-light-on-surface">جزئیات سفارش</h1>
            <p className="font-headline text-headline-md tabular-nums text-light-primary">
              {formatOrderCode(order.code)}
            </p>
            <span className="font-body text-label-sm text-light-on-surface-variant">
              ثبت‌شده در {formatDateTime(order.createdAt)}
            </span>
            <OrderStatusBadge status={order.status} label={order.statusLabel} />
          </div>

          {needsPayment && !result ? (
            <div className="flex flex-col gap-2 rounded-2xl border border-honey/40 bg-light-secondary-container/50 p-3.5">
              <p className="font-body text-label-sm leading-relaxed text-light-on-secondary-container">
                پرداخت این سفارش تکمیل نشده است. سفارش تا زمان پرداخت رزرو می‌ماند.
              </p>
              <RetryPaymentButton code={order.code} />
            </div>
          ) : null}

          <div className="grid grid-cols-1 items-start gap-gutter-lg md:grid-cols-12">
            <div className="flex flex-col gap-gutter-lg md:col-span-7">
              <section className="flex flex-col gap-gutter-md rounded-2xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-lg md:rounded-3xl">
                <h2 className="border-b border-light-outline-variant/50 pb-gutter-sm font-title text-title-md text-light-on-surface">
                  مسیر سفارش
                </h2>
                {order.status === 'CANCELLED' ? (
                  <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">
                    این سفارش لغو شده و موجودی اقلام آزاد شده است. اگر مبلغی پرداخت کرده‌اید،
                    برای بازگشت وجه با پشتیبانی تماس بگیرید.
                  </p>
                ) : (
                  <OrderTimeline steps={order.steps} />
                )}
              </section>

              <section className="flex flex-col gap-gutter-sm rounded-2xl border border-light-outline-variant/50 bg-light-surface-container-low/70 p-gutter-lg md:rounded-3xl">
                <div className="flex items-start gap-2">
                  <Icon name="person" className="mt-0.5 shrink-0 text-[20px] text-light-secondary" />
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface">
                      {order.recipientName}
                    </span>
                    <span dir="ltr" className="text-right font-body text-label-sm tabular-nums text-light-on-surface-variant">
                      {order.phone}
                    </span>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Icon name="local_shipping" className="mt-0.5 shrink-0 text-[20px] text-light-secondary" />
                  <div className="flex flex-col">
                    <span className="font-label text-label-sm text-light-on-surface">پیگیری سفارش</span>
                    <Link
                      href={`/tracking?code=${encodeURIComponent(order.code)}`}
                      className="font-body text-label-sm text-light-on-surface-variant underline-offset-4 hover:text-light-primary hover:underline"
                    >
                      مشاهده وضعیت ارسال
                    </Link>
                  </div>
                </div>
              </section>
            </div>

            <aside className="flex flex-col gap-gutter-md md:col-span-5">
              <OrderSummary
                items={order.items}
                subtotal={order.subtotal}
                shippingFee={order.shippingFee}
                total={order.total}
              />
              <Link
                href="/products"
                className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-light-outline-variant/80 bg-light-surface-container-lowest px-gutter-lg py-2 font-label text-label-lg text-light-on-surface transition-colors hover:border-honey"
              >
                <Icon name="arrow_back" className="text-[18px]" />
                ادامه خرید
              </Link>
            </aside>
          </div>
        </main>

        <SiteFooter />
      </div>

      <MobileNav />
    </div>
  );
}
