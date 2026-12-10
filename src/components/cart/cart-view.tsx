'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from 'lucide-react';
import { changeItemQuantity, removeItem } from '@/store/cart-slice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { formatNumber, formatToman } from '@/lib/format';
import { useHydrated } from '@/lib/use-hydrated';

export function CartView() {
  const dispatch = useAppDispatch();
  const hydrated = useHydrated();
  const cart = useAppSelector((state) => state.cart.data);
  const cartHydrated = useAppSelector((state) => state.cart.hydrated);
  const mutatingItemId = useAppSelector((state) => state.cart.mutatingItemId);

  if (!hydrated || !cartHydrated) {
    return (
      <div className="flex flex-col gap-3" aria-busy="true">
        {[0, 1].map((index) => (
          <div
            key={index}
            className="h-28 animate-pulse rounded-3xl border border-light-outline-variant/50 bg-light-surface-container-low"
          />
        ))}
      </div>
    );
  }

  if (cart.items.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center gap-3 rounded-[28px] border border-dashed border-light-outline-variant bg-light-surface-container-lowest px-6 py-16 text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-light-secondary-container text-light-secondary">
          <ShoppingBag className="h-7 w-7" aria-hidden />
        </span>
        <h2 className="font-headline text-headline-md text-light-on-surface">سبد خرید شما خالی است</h2>
        <p className="max-w-xs font-body text-body-md leading-relaxed text-light-on-surface-variant">
          از میان عسل طبیعی، شیرینی خوانساری، کشمش و گردو انتخاب کنید و طعم اصیل را به خانه بیاورید.
        </p>
        <Link
          href="/products"
          className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-light-primary px-6 py-2.5 font-label text-label-lg text-light-on-primary transition-all hover:bg-light-primary-container active:scale-[0.98]"
        >
          مشاهده محصولات
          <ArrowLeft className="h-4 w-4" aria-hidden />
        </Link>
      </div>
    );
  }

  return (
    <div className="grid gap-5 lg:grid-cols-[1fr_340px] lg:items-start">
      <div className="flex flex-col gap-3">
        {cart.items.map((item) => {
          const busy = mutatingItemId === item.id;
          return (
            <article key={item.id} className="card-sheet flex gap-3 p-3">
              <Link
                href={`/products/${item.productSlug}`}
                className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl bg-light-surface-container"
              >
                <Image src={item.image} alt={item.productName} fill sizes="96px" className="object-cover" />
              </Link>

              <div className="flex min-w-0 flex-1 flex-col gap-1">
                <div className="flex items-start justify-between gap-2">
                  <Link
                    href={`/products/${item.productSlug}`}
                    className="font-title text-title-md text-light-on-surface transition-colors hover:text-light-secondary"
                  >
                    {item.productName}
                  </Link>
                  <button
                    type="button"
                    aria-label={`حذف ${item.productName}`}
                    disabled={busy}
                    onClick={() => void dispatch(removeItem({ itemId: item.id }))}
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-light-on-surface-variant transition-colors hover:bg-light-error-container hover:text-light-error disabled:opacity-40"
                  >
                    <Trash2 className="h-4 w-4" aria-hidden />
                  </button>
                </div>
                <span className="font-body text-label-sm text-light-on-surface-variant">{item.optionLabel}</span>
                <span className="font-body text-label-sm tabular-nums text-light-on-surface-variant">
                  {formatToman(item.unitPrice)} × {formatNumber(item.quantity)}
                </span>

                <div className="mt-auto flex items-center justify-between gap-2 pt-1.5">
                  <div className="flex items-center gap-1 rounded-full border border-light-outline-variant/70 bg-light-surface-container-lowest p-0.5">
                    <button
                      type="button"
                      aria-label="کاهش تعداد"
                      disabled={busy || item.quantity <= 1}
                      onClick={() =>
                        void dispatch(changeItemQuantity({ itemId: item.id, quantity: item.quantity - 1 }))
                      }
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-light-on-surface transition-colors hover:bg-light-surface-container disabled:opacity-35"
                    >
                      <Minus className="h-3.5 w-3.5" aria-hidden />
                    </button>
                    <span className="min-w-7 text-center font-label text-label-lg tabular-nums text-light-on-surface">
                      {formatNumber(item.quantity)}
                    </span>
                    <button
                      type="button"
                      aria-label="افزایش تعداد"
                      disabled={busy || item.quantity >= Math.min(20, item.stock)}
                      onClick={() =>
                        void dispatch(changeItemQuantity({ itemId: item.id, quantity: item.quantity + 1 }))
                      }
                      className="inline-flex h-7 w-7 items-center justify-center rounded-full text-light-on-surface transition-colors hover:bg-light-surface-container disabled:opacity-35"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden />
                    </button>
                  </div>
                  <span className="font-title text-title-md tabular-nums text-light-on-surface">
                    {formatToman(item.lineTotal)}
                  </span>
                </div>
              </div>
            </article>
          );
        })}

        <Link
          href="/products"
          className="inline-flex w-fit items-center gap-1.5 font-label text-label-lg text-light-on-surface-variant transition-colors hover:text-light-primary"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden />
          ادامه خرید
        </Link>
      </div>

      <aside className="card-sheet flex flex-col gap-3 p-4 lg:sticky lg:top-24">
        <h2 className="font-headline text-headline-md text-light-on-surface">خلاصه سفارش</h2>
        <dl className="flex flex-col gap-2 font-body text-body-md text-light-on-surface-variant">
          <div className="flex items-center justify-between gap-2">
            <dt>جمع کالاها</dt>
            <dd className="tabular-nums text-light-on-surface">{formatToman(cart.subtotal)}</dd>
          </div>
          <div className="flex items-center justify-between gap-2">
            <dt>هزینه ارسال</dt>
            <dd className="tabular-nums text-light-on-surface">{formatToman(cart.shippingFee)}</dd>
          </div>
        </dl>
        <div className="flex items-center justify-between gap-2 border-t border-light-outline-variant/60 pt-3">
          <span className="font-label text-label-lg text-light-on-surface">مبلغ قابل پرداخت</span>
          <span className="font-title text-title-md tabular-nums text-light-on-surface">
            {formatToman(cart.total)}
          </span>
        </div>
        <Link
          href="/checkout"
          className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary transition-all hover:bg-light-primary-container active:scale-[0.99]"
        >
          ادامه و ثبت سفارش
          <ArrowLeft className="h-4 w-4" aria-hidden />
        </Link>
        <p className="font-body text-label-sm leading-relaxed text-light-on-surface-variant">
          ورود یا ثبت‌نام با شماره موبایل در مرحله بعد انجام می‌شود. سبد خرید شما حفظ خواهد شد.
        </p>
      </aside>
    </div>
  );
}
