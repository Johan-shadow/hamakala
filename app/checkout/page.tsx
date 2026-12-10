'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, User, BadgeCheck, Lock } from 'lucide-react';
import { OrderRecord, useStore } from '@/context/StoreContext';
import { formatToman, toPersianDigits } from '@/lib/catalog';
import { SafeImage } from '@/components/SafeImage';
import { PaymentResultModal } from '@/components/PaymentResultModal';

export default function CheckoutPage() {
  const {
    cart,
    totalItems,
    subtotal,
    shipping,
    totalPayable,
    verifiedPhone,
    placeOrder,
  } = useStore();

  const [submitting, setSubmitting] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [submittedOrder, setSubmittedOrder] = useState<OrderRecord | null>(null);

  const displayItems = submittedOrder ? submittedOrder.items : cart;
  const displayCount = submittedOrder
    ? submittedOrder.items.reduce((a, b) => a + b.qty, 0)
    : totalItems;
  const displaySubtotal = submittedOrder ? submittedOrder.subtotal : subtotal;
  const displayShipping = submittedOrder ? submittedOrder.shipping : shipping;
  const displayTotal = submittedOrder ? submittedOrder.total : totalPayable;

  const handleSubmitOrder = () => {
    if (submitting) return;
    setSubmitting(true);
    setTimeout(() => {
      let order = submittedOrder;
      if (!order) {
        order = placeOrder();
        setSubmittedOrder(order);
      }
      setSubmitting(false);
      setModalOpen(true);
    }, 350);
  };

  return (
    <>
      <div className="w-full max-w-md md:max-w-2xl mx-auto min-h-screen flex flex-col justify-between px-page-margin pt-gutter-md pb-gutter-xl gap-gutter-lg bg-light-surface-container-lowest md:my-6 md:rounded-3xl md:shadow-sm md:border md:border-light-outline-variant/50">
        <div className="flex flex-col gap-gutter-lg">
          {/* Clean Header */}
          <header className="flex items-center justify-between py-gutter-xs border-b border-light-outline-variant/50 pb-gutter-md">
            <Link
              href="/cart"
              aria-label="بازگشت به سبد خرید"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/90 backdrop-blur-sm border border-light-outline-variant/50 text-light-on-surface hover:border-honey shadow-sm transition-all active:scale-95"
            >
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>

            <h1 className="font-headline text-headline-md text-light-on-surface">
              تایید نهایی سفارش
            </h1>

            <span className="w-10" aria-hidden="true" />
          </header>

          {/* Step Indicator (Step 2 Active) */}
          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm flex items-center justify-center">
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">
                احراز هویت
              </span>
            </div>
            <span className="flex-1 h-px bg-light-primary mx-3" aria-hidden="true" />
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm flex items-center justify-center tabular-nums">
                ۲
              </span>
              <span className="font-label text-label-lg text-light-on-surface">
                تایید و پرداخت
              </span>
            </div>
          </div>

          {/* Verified Account Card */}
          <section className="rounded-2xl bg-light-surface-container-low/70 border border-light-outline-variant/50 p-gutter-md flex items-center justify-between gap-2">
            <div className="flex items-center gap-gutter-sm">
              <span className="w-10 h-10 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/60 flex items-center justify-center text-light-primary">
                <User className="w-5 h-5" aria-hidden="true" />
              </span>
              <div>
                <p className="font-label text-label-sm text-light-on-surface-variant">
                  شماره تاییدشده
                </p>
                <p
                  dir="ltr"
                  className="font-title text-title-md text-light-on-surface text-right tabular-nums"
                >
                  {verifiedPhone}
                </p>
              </div>
            </div>
            <span className="inline-flex items-center gap-1 font-label text-label-sm text-light-secondary">
              <BadgeCheck className="w-4 h-4" aria-hidden="true" />
              <span>تایید شده</span>
            </span>
          </section>

          {/* Preserved Order Summary with Selected Weights */}
          <section
            aria-label="خلاصه سفارش"
            className="rounded-2xl bg-light-surface-container-low/70 border border-light-outline-variant/50 p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between border-b border-light-outline-variant/50 pb-gutter-sm">
              <h2 className="font-title text-title-md text-light-on-surface">
                اقلام سفارش
              </h2>
              <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                {toPersianDigits(displayCount)} کالا
              </span>
            </div>

            <div className="flex flex-col divide-y divide-light-outline-variant/40">
              {displayItems.map((item) => (
                <div
                  key={item.variantKey}
                  className="py-2.5 flex items-center justify-between gap-2"
                >
                  <div className="flex items-center gap-gutter-sm">
                    <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-light-surface-container-lowest shrink-0">
                      <SafeImage
                        src={item.image}
                        alt={item.name}
                        sizes="48px"
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <p className="font-title text-title-md text-light-on-surface">
                        {item.name}
                      </p>
                      <p className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                        {item.weightLabel} · {toPersianDigits(item.qty)} عدد
                      </p>
                    </div>
                  </div>
                  <span className="font-body text-body-md text-light-on-surface tabular-nums">
                    {formatToman(item.qty * item.unitPrice)}
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Final Amount & Payment CTA */}
        <footer className="border-t border-light-outline-variant/60 pt-gutter-md flex flex-col gap-gutter-md">
          <div className="flex flex-col gap-2">
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-light-on-surface-variant">
                جمع کل کالاها
              </span>
              <span className="font-body text-body-md text-light-on-surface tabular-nums">
                {formatToman(displaySubtotal)}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="font-body text-body-md text-light-on-surface-variant">
                هزینه ارسال
              </span>
              <span className="font-body text-body-md text-light-on-surface tabular-nums">
                {formatToman(displayShipping)}
              </span>
            </div>
            <div className="flex items-center justify-between pt-1">
              <span className="font-title text-title-md text-light-on-surface">
                مبلغ قابل پرداخت
              </span>
              <span className="font-headline text-headline-md text-light-primary tabular-nums">
                {formatToman(displayTotal)}
              </span>
            </div>
          </div>

          <button
            type="button"
            disabled={submitting || displayItems.length === 0}
            onClick={handleSubmitOrder}
            className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-14 px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-60 disabled:cursor-not-allowed transition-all active:scale-[0.99] shadow-sm cursor-pointer"
          >
            <Lock className="w-5 h-5" aria-hidden="true" />
            <span className="font-label text-label-lg tabular-nums">
              {submitting
                ? 'در حال دریافت نتیجه از درگاه...'
                : `پرداخت و ثبت نهایی · ${formatToman(displayTotal)}`}
            </span>
          </button>
        </footer>
      </div>

      <PaymentResultModal
        open={modalOpen}
        orderDisplayId={submittedOrder?.displayId ?? 'HK-۱۴۰۳۸۲'}
        orderId={submittedOrder?.id ?? 'HK-140382'}
        paidAmount={displayTotal}
        onClose={() => setModalOpen(false)}
      />
    </>
  );
}
