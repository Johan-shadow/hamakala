import Image from 'next/image';
import type { OrderItemView } from '@/lib/orders/types';
import { formatNumber, formatToman } from '@/lib/format';

export function OrderSummary({
  items,
  subtotal,
  shippingFee,
  total,
  title = 'جزئیات سفارش',
}: {
  items: OrderItemView[];
  subtotal: number;
  shippingFee: number;
  total: number;
  title?: string;
}) {
  return (
    <section
      aria-label={title}
      className="flex flex-col gap-gutter-md rounded-2xl border border-light-outline-variant/50 bg-light-surface-container-low/70 p-gutter-lg md:rounded-3xl"
    >
      <div className="flex items-center justify-between border-b border-light-outline-variant/50 pb-gutter-sm">
        <h2 className="font-title text-title-md text-light-on-surface">{title}</h2>
        <span className="font-label text-label-sm tabular-nums text-light-on-surface-variant">
          {formatNumber(items.reduce((sum, item) => sum + item.quantity, 0))} کالا
        </span>
      </div>

      <div className="flex flex-col divide-y divide-light-outline-variant/40">
        {items.map((item) => (
          <div key={item.id} className="flex items-center justify-between gap-2 py-2.5">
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

      <div className="flex flex-col gap-1.5 border-t border-light-outline-variant/50 pt-gutter-sm">
        <div className="flex items-center justify-between">
          <span className="font-body text-body-md text-light-on-surface-variant">جمع اقلام</span>
          <span className="font-body text-body-md tabular-nums text-light-on-surface">
            {formatToman(subtotal)}
          </span>
        </div>
        <div className="flex items-center justify-between">
          <span className="font-body text-body-md text-light-on-surface-variant">هزینه ارسال</span>
          <span className="font-body text-body-md tabular-nums text-light-on-surface">
            {formatToman(shippingFee)}
          </span>
        </div>
        <div className="flex items-center justify-between pt-1">
          <span className="font-title text-title-md text-light-on-surface">مبلغ کل</span>
          <span className="font-headline text-headline-md tabular-nums text-light-primary">
            {formatToman(total)}
          </span>
        </div>
      </div>
    </section>
  );
}
