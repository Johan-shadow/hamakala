import Image from 'next/image';
import type { OrderItemView } from '@/lib/orders/types';
import { formatNumber, formatToman } from '@/lib/format';

export function OrderSummary({
  items,
  subtotal,
  shippingFee,
  total,
}: {
  items: OrderItemView[];
  subtotal: number;
  shippingFee: number;
  total: number;
}) {
  return (
    <div className="card-sheet flex flex-col gap-3 p-4">
      <h2 className="font-headline text-headline-md text-light-on-surface">اقلام سفارش</h2>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li key={item.id} className="flex items-center gap-3">
            <span className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-light-surface-container">
              <Image src={item.image} alt={item.productName} fill sizes="56px" className="object-cover" />
            </span>
            <span className="flex min-w-0 flex-1 flex-col">
              <span className="truncate font-title text-label-lg text-light-on-surface">{item.productName}</span>
              <span className="font-body text-label-sm text-light-on-surface-variant">
                {item.optionLabel} × {formatNumber(item.quantity)}
              </span>
            </span>
            <span className="shrink-0 font-label text-label-lg tabular-nums text-light-on-surface">
              {formatToman(item.lineTotal)}
            </span>
          </li>
        ))}
      </ul>

      <dl className="flex flex-col gap-1.5 border-t border-light-outline-variant/60 pt-3 font-body text-body-md text-light-on-surface-variant">
        <div className="flex items-center justify-between gap-2">
          <dt>جمع کالاها</dt>
          <dd className="tabular-nums">{formatToman(subtotal)}</dd>
        </div>
        <div className="flex items-center justify-between gap-2">
          <dt>هزینه ارسال</dt>
          <dd className="tabular-nums">{formatToman(shippingFee)}</dd>
        </div>
        <div className="flex items-center justify-between gap-2 pt-1 font-label text-label-lg text-light-on-surface">
          <dt>مبلغ کل</dt>
          <dd className="font-title text-title-md tabular-nums">{formatToman(total)}</dd>
        </div>
      </dl>
    </div>
  );
}
