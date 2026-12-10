import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound, redirect } from 'next/navigation';
import { ArrowLeft, MapPin, ReceiptText } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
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

  const result = payment === 'success' || payment === 'failed' ? payment : null;
  const needsPayment = order.paymentStatus !== 'SUCCEEDED';

  return (
    <PageShell>
      <PaymentResultDialog
        code={order.code}
        result={result}
        paymentStatus={order.paymentStatus}
      />

      <div className="flex flex-col gap-5">
        <div className="flex flex-col gap-3 rounded-[28px] border border-light-outline-variant/50 bg-light-surface-container-lowest p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-light-secondary">جزئیات سفارش</span>
              <h1 className="font-headline text-headline-lg tabular-nums text-light-on-surface">
                {formatOrderCode(order.code)}
              </h1>
              <span className="font-body text-label-sm text-light-on-surface-variant">
                ثبت‌شده در {formatDateTime(order.createdAt)}
              </span>
            </div>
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

          <div className="grid gap-2 border-t border-light-outline-variant/60 pt-3 sm:grid-cols-2">
            <div className="flex items-start gap-2">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-light-secondary" aria-hidden />
              <div className="flex flex-col">
                <span className="font-label text-label-sm text-light-on-surface">{order.recipientName}</span>
                <span className="font-body text-label-sm leading-relaxed text-light-on-surface-variant">
                  {order.phone}
                </span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <ReceiptText className="mt-0.5 h-4 w-4 shrink-0 text-light-secondary" aria-hidden />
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
          </div>
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_360px] lg:items-start">
          <div className="flex flex-col gap-4">
            <div className="card-sheet p-4">
              <h2 className="mb-3 font-headline text-headline-md text-light-on-surface">
                {order.status === 'CANCELLED' ? 'این سفارش لغو شده است' : 'مسیر سفارش'}
              </h2>
              {order.status === 'CANCELLED' ? (
                <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">
                  این سفارش لغو شده و موجودی اقلام آزاد شده است. اگر مبلغی پرداخت کرده‌اید، برای
                  بازگشت وجه با پشتیبانی تماس بگیرید.
                </p>
              ) : (
                <OrderTimeline steps={order.steps} />
              )}
            </div>

            <Link
              href="/products"
              className="inline-flex w-fit items-center gap-1.5 font-label text-label-lg text-light-on-surface-variant transition-colors hover:text-light-primary"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden />
              ادامه خرید
            </Link>
          </div>

          <aside className="flex flex-col gap-3">
            <OrderSummary
              items={order.items}
              subtotal={order.subtotal}
              shippingFee={order.shippingFee}
              total={order.total}
            />
          </aside>
        </div>
      </div>
    </PageShell>
  );
}
