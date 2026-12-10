'use client';

import React from 'react';
import Link from 'next/link';
import {
  X,
  Trash2,
  Minus,
  Plus,
  ArrowLeft,
  ShoppingBag,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatToman, toPersianDigits } from '@/lib/catalog';
import { SafeImage } from '@/components/SafeImage';

export default function CartPage() {
  const {
    cart,
    totalItems,
    subtotal,
    shipping,
    totalPayable,
    updateItemQty,
    removeItem,
  } = useStore();

  return (
    <div className="w-full max-w-md md:max-w-2xl mx-auto min-h-screen flex flex-col justify-between px-page-margin pt-gutter-md pb-gutter-xl gap-gutter-lg bg-light-surface-container-lowest md:my-6 md:rounded-3xl md:shadow-sm md:border md:border-light-outline-variant/50">
      <div className="flex flex-col gap-gutter-md">
        {/* Clean Cart Header */}
        <header className="flex items-center justify-between py-gutter-xs border-b border-light-outline-variant/50 pb-gutter-md">
          <div className="flex items-baseline gap-2">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              سبد خرید
            </h1>
            <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
              ({toPersianDigits(totalItems)} کالا)
            </span>
          </div>
          <Link
            href="/products"
            aria-label="بستن سبد خرید"
            className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 text-light-on-surface hover:border-honey transition-all active:scale-95"
          >
            <X className="w-5 h-5" aria-hidden="true" />
          </Link>
        </header>

        {/* Cart Items or Empty State */}
        {cart.length === 0 ? (
          <main className="py-14 flex flex-col items-center justify-center text-center gap-4">
            <span className="w-16 h-16 rounded-full bg-light-surface-container-low border border-light-outline-variant/50 flex items-center justify-center text-light-on-surface-variant">
              <ShoppingBag className="w-7 h-7" aria-hidden="true" />
            </span>
            <div className="flex flex-col gap-1">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                سبد خرید شما خالی است
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant">
                برای ثبت سفارش، محصولات مورد نظر خود را به سبد اضافه کنید.
              </p>
            </div>
            <Link
              href="/products"
              className="mt-2 inline-flex items-center justify-center gap-2 min-h-11 px-gutter-lg py-2 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-all font-label text-label-lg"
            >
              <span>مشاهده محصولات</span>
              <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
            </Link>
          </main>
        ) : (
          <main className="flex flex-col divide-y divide-light-outline-variant/50">
            {cart.map((item) => (
              <article
                key={item.variantKey}
                className="py-gutter-md flex items-center gap-gutter-md"
              >
                <Link
                  href={`/products/${item.slug}`}
                  className="relative w-20 h-20 shrink-0 rounded-2xl overflow-hidden bg-light-surface-container-low border border-light-outline-variant/40 block"
                >
                  <SafeImage
                    src={item.image}
                    alt={item.name}
                    sizes="80px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0 flex flex-col gap-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <Link
                        href={`/products/${item.slug}`}
                        className="font-title text-title-md text-light-on-surface hover:text-light-primary transition-colors"
                      >
                        {item.name}
                      </Link>
                      <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                        {item.weightLabel}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeItem(item.variantKey)}
                      aria-label={`حذف ${item.name}`}
                      className="w-8 h-8 inline-flex items-center justify-center rounded-full text-light-on-surface-variant hover:text-light-error hover:bg-light-surface-container-low transition-colors cursor-pointer"
                    >
                      <Trash2 className="w-[18px] h-[18px]" aria-hidden="true" />
                    </button>
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <div
                      role="group"
                      aria-label={`تعداد ${item.name}`}
                      className="inline-flex items-center gap-1 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 p-0.5"
                    >
                      <button
                        type="button"
                        onClick={() => updateItemQty(item.variantKey, -1)}
                        aria-label="کاهش تعداد"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-lowest text-light-on-surface active:scale-95 transition-transform cursor-pointer"
                      >
                        <Minus className="w-[15px] h-[15px]" aria-hidden="true" />
                      </button>
                      <span className="font-label text-label-lg text-light-on-surface min-w-6 text-center tabular-nums">
                        {toPersianDigits(item.qty)}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateItemQty(item.variantKey, 1)}
                        aria-label="افزایش تعداد"
                        className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-light-surface-container-lowest text-light-on-surface active:scale-95 transition-transform cursor-pointer"
                      >
                        <Plus className="w-[15px] h-[15px]" aria-hidden="true" />
                      </button>
                    </div>

                    <span className="font-title text-title-md text-light-on-surface tabular-nums">
                      {formatToman(item.qty * item.unitPrice)}
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </main>
        )}
      </div>

      {/* Summary & Dark Pill Checkout CTA */}
      <footer className="border-t border-light-outline-variant/60 pt-gutter-md flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-2">
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-light-on-surface-variant">
              جمع کل
            </span>
            <span className="font-body text-body-md text-light-on-surface tabular-nums">
              {formatToman(subtotal)}
            </span>
          </div>
          <div className="flex items-center justify-between">
            <span className="font-body text-body-md text-light-on-surface-variant">
              هزینه ارسال
            </span>
            <span className="font-body text-body-md text-light-on-surface tabular-nums">
              {formatToman(shipping)}
            </span>
          </div>
          <div className="flex items-center justify-between pt-1">
            <span className="font-title text-title-md text-light-on-surface">
              مبلغ قابل پرداخت
            </span>
            <span className="font-headline text-headline-md text-light-primary tabular-nums">
              {formatToman(totalPayable)}
            </span>
          </div>
        </div>

        {cart.length > 0 ? (
          <Link
            href="/auth"
            className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-14 px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-all active:scale-[0.99] shadow-sm"
          >
            <span className="font-label text-label-lg">
              ادامه و تایید شماره موبایل
            </span>
            <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
          </Link>
        ) : (
          <Link
            href="/products"
            className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-14 px-gutter-xl py-gutter-sm rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface hover:border-honey transition-all"
          >
            <span className="font-label text-label-lg">بازگشت به فروشگاه</span>
          </Link>
        )}
      </footer>
    </div>
  );
}
