import type { Metadata } from 'next';
import Link from 'next/link';
import { PackageSearch, Truck } from 'lucide-react';
import { PageIntro } from '@/components/layout/page-heading';
import { PageShell } from '@/components/layout/page-shell';
import { OrderStatusBadge, OrderTimeline } from '@/components/orders/order-timeline';
import { OrderSummary } from '@/components/orders/order-summary';
import { getOrderTracking } from '@/lib/orders/service';
import { formatDateTime, formatOrderCode, normalizeDigits } from '@/lib/format';

export const metadata: Metadata = {
  title: 'پیگیری سفارش',
  description: 'وضعیت سفارش خود را با شماره سفارش هاما کالا پیگیری کنید.',
};

export const dynamic = 'force-dynamic';

export default async function TrackingPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string }>;
}) {
  const { code } = await searchParams;
  const normalized = normalizeDigits(code?.trim() ?? '')
    .replace(/^#/, '')
    .toUpperCase();
  const order = normalized ? await getOrderTracking(normalized) : null;

  return (
    <PageShell>
      <div className="flex flex-col gap-5">
        <PageIntro
          eyebrow="پشتیبانی سفارش"
          title="پیگیری سفارش"
          description="شماره سفارش خود را وارد کنید تا وضعیت آماده‌سازی و ارسال را ببینید."
        />

        <form
          action="/tracking"
          method="get"
          className="card-sheet flex flex-col gap-3 p-4 sm:flex-row sm:items-end"
        >
          <label className="flex flex-1 flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">شماره سفارش</span>
            <input
              name="code"
              defaultValue={normalized}
              placeholder="HK-XXXXXX"
              dir="ltr"
              required
              className="min-h-11 rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 text-right font-body text-body-md tracking-wider text-light-on-surface outline-none transition-colors placeholder:text-light-on-surface-variant/45 focus:border-honey"
            />
          </label>
          <button
            type="submit"
            className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-2.5 font-label text-label-lg text-light-on-primary transition-all hover:bg-light-primary-container active:scale-[0.99]"
          >
            <PackageSearch className="h-4 w-4" aria-hidden />
            پیگیری
          </button>
        </form>

        <p className="font-body text-label-sm text-light-on-surface-variant">
          شماره سفارش در پیام تایید و صفحه پرداخت نمایش داده شده است. برای آزمایش می‌توانید
          <Link
            href="/tracking?code=HK-140382"
            className="mx-1 font-label text-light-secondary underline-offset-4 hover:underline"
          >
            سفارش نمونه #HK-140382
          </Link>
          را ببینید.
        </p>

        {normalized && !order ? (
          <div className="rounded-[28px] border border-light-error-container bg-light-error-container/40 px-6 py-10 text-center">
            <h2 className="font-headline text-headline-md text-light-on-error-container">سفارشی پیدا نشد</h2>
            <p className="mt-1.5 font-body text-body-md text-light-on-error-container/80">
              شماره سفارش را بررسی کنید. شماره با حروف HK و شش کاراکتر نمایش داده می‌شود.
            </p>
          </div>
        ) : null}

        {order ? (
          <div className="grid gap-5 lg:grid-cols-[1fr_360px] lg:items-start">
            <div className="flex flex-col gap-4">
              <div className="card-sheet flex flex-wrap items-center justify-between gap-3 p-4">
                <div className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-light-secondary">سفارش</span>
                  <h2 className="font-headline text-headline-md tabular-nums text-light-on-surface">
                    {formatOrderCode(order.code)}
                  </h2>
                  <span className="font-body text-label-sm text-light-on-surface-variant">
                    ثبت‌شده در {formatDateTime(order.createdAt)}
                  </span>
                </div>
                <OrderStatusBadge status={order.status} label={order.statusLabel} />
              </div>

              <div className="card-sheet p-4">
                <h2 className="mb-3 flex items-center gap-2 font-headline text-headline-md text-light-on-surface">
                  <Truck className="h-5 w-5 text-light-secondary" aria-hidden />
                  وضعیت ارسال
                </h2>
                {order.status === 'CANCELLED' ? (
                  <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">
                    این سفارش لغو شده است. برای اطلاعات بیشتر با پشتیبانی تماس بگیرید.
                  </p>
                ) : (
                  <OrderTimeline steps={order.steps} />
                )}
              </div>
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
        ) : null}
      </div>
    </PageShell>
  );
}
