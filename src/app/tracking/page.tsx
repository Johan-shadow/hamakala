import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/ui/icon';
import { MobileNav } from '@/components/layout/mobile-nav';
import { PageHeader } from '@/components/layout/page-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { OrderStatusBadge, OrderTimeline } from '@/components/orders/order-timeline';
import { getOrderTracking } from '@/lib/orders/service';
import type { OrderItemView } from '@/lib/orders/types';
import { formatNumber, formatOrderCode, formatToman, normalizeDigits } from '@/lib/format';
import { pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'پیگیری سفارش',
  description:
    'وضعیت سفارش خود را با کد سفارش در هاما کالا پیگیری کنید؛ مراحل ثبت، پرداخت، آماده‌سازی و ارسال سفارش از قم به سراسر ایران.',
  path: '/tracking',
  keywords: ['پیگیری سفارش هاما کالا', 'رهگیری خرید از خوانسار', 'وضعیت ارسال هاما کالا'],
});

export const dynamic = 'force-dynamic';

function LookupCard({
  value,
  badge,
}: {
  value: string;
  badge?: React.ReactNode;
}) {
  return (
    <section className="flex h-full flex-col gap-gutter-sm rounded-2xl border border-light-outline-variant/50 bg-light-surface-container-low/70 p-gutter-md md:justify-between md:gap-gutter-md md:rounded-3xl md:p-gutter-lg">
      <div className="flex items-center justify-between md:hidden">
        <span className="font-label text-label-sm text-light-on-surface-variant">شماره سفارش</span>
        {badge}
      </div>
      <span className="hidden font-label text-label-lg text-light-on-surface md:block">
        جستجوی شماره سفارش
      </span>
      <form action="/tracking" method="get" className="flex items-center gap-2">
        <input
          name="code"
          defaultValue={value}
          placeholder="شماره سفارش را وارد کنید"
          aria-label="شماره سفارش"
          dir="ltr"
          required
          className="min-h-11 flex-1 rounded-full border border-light-outline-variant/80 bg-light-surface-container-lowest px-gutter-md py-1.5 text-right font-body text-body-md tabular-nums text-light-on-surface outline-none transition-colors placeholder:text-light-on-surface-variant/60 focus:border-light-primary focus:ring-1 focus:ring-light-primary"
        />
        <button
          type="submit"
          className="inline-flex min-h-11 shrink-0 items-center justify-center rounded-full bg-light-primary px-gutter-lg py-1.5 font-label text-label-lg text-light-on-primary transition-all hover:bg-light-primary-container active:scale-95"
        >
          بررسی
        </button>
      </form>
    </section>
  );
}

function ItemRows({ items }: { items: OrderItemView[] }) {
  return (
    <div className="flex flex-col divide-y divide-light-outline-variant/40">
      {items.map((item) => (
        <div key={item.id} className="flex items-center justify-between gap-2 py-2.5 md:py-3">
          <div className="flex items-center gap-gutter-sm">
            <span className="relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-light-surface-container-lowest md:h-14 md:w-14">
              <Image src={item.image} alt={item.productName} fill sizes="56px" className="object-cover" />
            </span>
            <div>
              <p className="font-title text-title-md text-light-on-surface">{item.productName}</p>
              <p className="font-label text-label-sm tabular-nums text-light-on-surface-variant">
                {item.optionLabel} · {formatNumber(item.quantity)} عدد
              </p>
            </div>
          </div>
          <span className="shrink-0 font-body text-body-md tabular-nums text-light-on-surface">
            {formatToman(item.lineTotal)}
          </span>
        </div>
      ))}
    </div>
  );
}

function ItemsCard({ items }: { items: OrderItemView[] }) {
  return (
    <section
      aria-label="اقلام سفارش"
      className="flex flex-col gap-gutter-md rounded-2xl border border-light-outline-variant/50 bg-light-surface-container-low/70 p-gutter-lg md:rounded-3xl"
    >
      <div className="flex items-center justify-between border-b border-light-outline-variant/50 pb-gutter-sm">
        <h2 className="font-title text-title-md text-light-on-surface">جزئیات سفارش</h2>
        <span className="font-label text-label-sm tabular-nums text-light-on-surface-variant">
          {formatNumber(items.reduce((sum, item) => sum + item.quantity, 0))} کالا
        </span>
      </div>
      <ItemRows items={items} />
    </section>
  );
}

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
    <div className="min-h-screen bg-light-surface">
      <div className="mx-auto flex min-h-[884px] w-full max-w-md flex-col gap-gutter-lg bg-light-surface-container-lowest px-page-margin pt-gutter-md md:my-6 md:max-w-3xl md:rounded-3xl md:border md:border-light-outline-variant/50 md:px-gutter-xl md:pb-gutter-xl md:shadow-sm lg:max-w-6xl">
        <PageHeader />

        <main className="mx-auto flex w-full max-w-xl flex-col gap-gutter-lg md:max-w-none">
          <div className="relative flex items-center justify-between gap-3">
            <div className="flex w-full flex-col gap-1 text-center md:w-auto md:text-right">
              <h1 className="font-headline text-headline-lg text-light-on-surface">پیگیری سفارش</h1>
              <p className="font-body text-body-md tabular-nums text-light-on-surface-variant">
                {order
                  ? `سفارش ${formatOrderCode(order.code)}`
                  : normalized
                    ? `سفارش ${formatOrderCode(normalized)}`
                    : 'وضعیت سفارش خود را ببینید'}
              </p>
            </div>
            {order ? (
              <div className="hidden md:block">
                <OrderStatusBadge status={order.status} label={order.statusLabel} />
              </div>
            ) : null}
          </div>

          <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-12 md:items-stretch">
            <div className="md:col-span-5">
              <LookupCard
                value={normalized}
                badge={
                  order ? (
                    <span className="md:hidden">
                      <OrderStatusBadge status={order.status} label={order.statusLabel} />
                    </span>
                  ) : null
                }
              />
            </div>

            {order ? (
              <section
                aria-label="وضعیت ارسال"
                className="flex items-center rounded-2xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-lg md:col-span-7 md:rounded-3xl"
              >
                {order.status === 'CANCELLED' ? (
                  <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">
                    این سفارش لغو شده است. برای اطلاعات بیشتر با پشتیبانی تماس بگیرید.
                  </p>
                ) : (
                  <OrderTimeline steps={order.steps} />
                )}
              </section>
            ) : null}
          </div>

          {normalized && !order ? (
            <div className="flex flex-col gap-2 rounded-2xl border border-light-error-container bg-light-error-container/40 px-6 py-8 text-center">
              <h2 className="font-headline text-headline-md text-light-on-error-container">
                سفارشی پیدا نشد
              </h2>
              <p className="font-body text-body-md text-light-on-error-container/80">
                شماره سفارش را بررسی کنید. شماره با حروف HK و شش کاراکتر نمایش داده می‌شود.
              </p>
            </div>
          ) : null}

          {!order && !normalized ? (
            <p className="text-center font-body text-label-sm leading-relaxed text-light-on-surface-variant">
              شماره سفارش در پیام تایید و صفحه پرداخت نمایش داده شده است. برای آزمایش می‌توانید{' '}
              <Link
                href="/tracking?code=HK-140382"
                className="font-label text-light-secondary underline-offset-4 hover:underline"
              >
                سفارش نمونه #HK-140382
              </Link>{' '}
              را ببینید.
            </p>
          ) : null}

          {order ? (
            <div className="grid grid-cols-1 items-start gap-gutter-lg md:grid-cols-12">
              <div className="md:col-span-7">
                <ItemsCard items={order.items} />
              </div>

              <aside className="flex flex-col gap-gutter-md rounded-2xl border border-light-outline-variant/50 bg-light-surface-container-low/70 p-gutter-lg md:col-span-5 md:rounded-3xl">
                <h2 className="border-b border-light-outline-variant/50 pb-gutter-sm font-title text-title-md text-light-on-surface">
                  خلاصه پرداخت
                </h2>
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-body text-body-md text-light-on-surface-variant">جمع اقلام</span>
                    <span className="font-body text-body-md tabular-nums text-light-on-surface">
                      {formatToman(order.subtotal)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="font-body text-body-md text-light-on-surface-variant">هزینه ارسال</span>
                    <span className="font-body text-body-md tabular-nums text-light-on-surface">
                      {formatToman(order.shippingFee)}
                    </span>
                  </div>
                  <div className="flex items-center justify-between pt-1">
                    <span className="font-title text-title-md text-light-on-surface">مبلغ کل</span>
                    <span className="font-headline text-headline-md tabular-nums text-light-primary">
                      {formatToman(order.total)}
                    </span>
                  </div>
                </div>

                <Link
                  href="/"
                  className="mt-1 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-light-outline-variant/80 bg-light-surface-container-lowest px-gutter-lg py-2 font-label text-label-lg text-light-on-surface transition-colors hover:border-honey"
                >
                  <span>بازگشت به فروشگاه</span>
                  <Icon name="arrow_back" className="text-[18px]" />
                </Link>
              </aside>
            </div>
          ) : null}
        </main>

        <SiteFooter />
      </div>

      <MobileNav />
    </div>
  );
}
