'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { Check, Truck, Home, ArrowLeft } from 'lucide-react';
import { DEMO_ORDER, useStore } from '@/context/StoreContext';
import { formatToman, toPersianDigits } from '@/lib/catalog';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { MobileNav } from '@/components/MobileNav';
import { SafeImage } from '@/components/SafeImage';

export function TrackingClient() {
  const searchParams = useSearchParams();
  const queryOrder = searchParams.get('order');
  const { orders, findOrder } = useStore();

  const defaultOrderId = queryOrder || orders[0]?.id || DEMO_ORDER.id;
  const [inputOverride, setInputOverride] = useState<string | null>(null);
  const [searchedOrderId, setSearchedOrderId] = useState<string | null>(null);

  const inputVal = inputOverride ?? defaultOrderId;
  const targetLookupId = searchedOrderId ?? defaultOrderId;

  const { activeOrder, notFoundError } = useMemo(() => {
    const found = findOrder(targetLookupId);
    if (found) {
      return { activeOrder: found, notFoundError: false };
    }
    return { activeOrder: orders[0] ?? DEMO_ORDER, notFoundError: Boolean(searchedOrderId) };
  }, [findOrder, targetLookupId, orders, searchedOrderId]);

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchedOrderId(inputVal.trim() || DEMO_ORDER.id);
  };

  const progressPercentage =
    activeOrder.activeStep === 1
      ? '15%'
      : activeOrder.activeStep === 2
      ? '42%'
      : activeOrder.activeStep === 3
      ? '66%'
      : '100%';

  const itemCount = activeOrder.items.reduce((acc, item) => acc + item.qty, 0);

  return (
    <>
      <div className="w-full max-w-md md:max-w-3xl lg:max-w-5xl mx-auto min-h-screen flex flex-col justify-between bg-light-surface-container-lowest md:my-6 md:rounded-3xl md:overflow-hidden md:shadow-sm md:border md:border-light-outline-variant/50">
        <div className="px-page-margin pt-gutter-md pb-12 flex flex-col gap-gutter-lg">
          <SiteHeader activeNav="tracking" variant="minimal" />

          <main className="flex flex-col gap-gutter-lg max-w-xl w-full mx-auto">
            <div className="text-center flex flex-col gap-1">
              <h1 className="font-headline text-headline-lg text-light-on-surface">
                پیگیری سفارش
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                سفارش #{activeOrder.displayId}
              </p>
            </div>

            {/* Clean Order Lookup Bar */}
            <section className="rounded-2xl bg-light-surface-container-low/70 border border-light-outline-variant/50 p-gutter-md flex flex-col gap-gutter-sm">
              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  شماره سفارش
                </span>
                <span className="font-label text-label-sm text-light-secondary">
                  وضعیت: {activeOrder.statusLabel}
                </span>
              </div>

              <form onSubmit={handleLookup} className="flex items-center gap-2">
                <input
                  type="text"
                  dir="ltr"
                  value={inputVal}
                  onChange={(e) => setInputOverride(e.target.value)}
                  placeholder="HK-140382"
                  aria-label="شماره سفارش"
                  className="flex-1 min-h-11 px-gutter-md py-1.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/80 text-light-on-surface placeholder:text-light-on-surface-variant/60 font-body text-body-md text-left tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 inline-flex items-center justify-center min-h-11 px-gutter-lg py-1.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-all active:scale-95 cursor-pointer"
                >
                  <span className="font-label text-label-lg">بررسی</span>
                </button>
              </form>

              {notFoundError && (
                <p className="font-body text-body-md text-light-error">
                  سفارشی با شماره واردشده یافت نشد. کد نمونه: HK-140382
                </p>
              )}
            </section>

            {/* Horizontal 4-Step Progress Timeline */}
            <section
              aria-label="وضعیت ارسال"
              className="rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/60 p-gutter-lg"
            >
              <div className="relative grid grid-cols-4 gap-1 items-start text-center">
                <div
                  className="absolute top-4 right-8 left-8 h-0.5 bg-light-outline-variant/60"
                  aria-hidden="true"
                />
                <div
                  className="absolute top-4 right-8 h-0.5 bg-light-primary transition-all duration-300"
                  style={{ width: progressPercentage }}
                  aria-hidden="true"
                />

                {activeOrder.steps.map((stepItem, index) => {
                  const stepNum = index + 1;
                  const isCompleted = stepNum < activeOrder.activeStep;
                  const isCurrent = stepNum === activeOrder.activeStep;

                  return (
                    <div
                      key={stepItem.label}
                      className="relative z-10 flex flex-col items-center gap-1.5"
                    >
                      <span
                        className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                          isCompleted
                            ? 'bg-light-primary text-light-on-primary'
                            : isCurrent
                            ? 'bg-light-primary text-light-on-primary ring-4 ring-honey/25'
                            : 'bg-light-surface-container-lowest border-2 border-light-outline-variant text-light-on-surface-variant'
                        }`}
                      >
                        {isCompleted ? (
                          <Check className="w-4 h-4" aria-hidden="true" />
                        ) : stepNum === 3 ? (
                          <Truck className="w-4 h-4" aria-hidden="true" />
                        ) : stepNum === 4 ? (
                          <Home className="w-3.5 h-3.5" aria-hidden="true" />
                        ) : (
                          <span className="font-label text-label-sm tabular-nums">
                            {toPersianDigits(stepNum)}
                          </span>
                        )}
                      </span>

                      <span
                        className={`font-label text-label-sm ${
                          isCurrent
                            ? 'text-light-primary font-semibold'
                            : isCompleted
                            ? 'text-light-on-surface'
                            : 'text-light-on-surface-variant'
                        }`}
                      >
                        {stepItem.label}
                      </span>

                      <span
                        className={`font-label text-label-sm tabular-nums ${
                          isCurrent
                            ? 'text-light-secondary'
                            : 'text-light-on-surface-variant'
                        }`}
                      >
                        {stepItem.date}
                      </span>
                    </div>
                  );
                })}
              </div>
            </section>

            {/* Clean Order Details Card */}
            <section
              aria-label="جزئیات سفارش"
              className="rounded-2xl bg-light-surface-container-low/70 border border-light-outline-variant/50 p-gutter-lg flex flex-col gap-gutter-md"
            >
              <div className="flex items-center justify-between border-b border-light-outline-variant/50 pb-gutter-sm">
                <h2 className="font-title text-title-md text-light-on-surface">
                  جزئیات سفارش
                </h2>
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  {toPersianDigits(itemCount)} کالا
                </span>
              </div>

              <div className="flex flex-col divide-y divide-light-outline-variant/40">
                {activeOrder.items.map((item) => (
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
                          {item.shortWeightLabel} · {toPersianDigits(item.qty)} عدد
                        </p>
                      </div>
                    </div>
                    <span className="font-body text-body-md text-light-on-surface tabular-nums">
                      {formatToman(item.qty * item.unitPrice)}
                    </span>
                  </div>
                ))}
              </div>

              <div className="border-t border-light-outline-variant/50 pt-gutter-sm flex flex-col gap-1.5">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    هزینه ارسال
                  </span>
                  <span className="font-body text-body-md text-light-on-surface tabular-nums">
                    {formatToman(activeOrder.shipping)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-title text-title-md text-light-on-surface">
                    مبلغ کل
                  </span>
                  <span className="font-headline text-headline-md text-light-primary tabular-nums">
                    {formatToman(activeOrder.total)}
                  </span>
                </div>
              </div>

              <Link
                href="/"
                className="mt-1 w-full inline-flex items-center justify-center gap-2 min-h-12 px-gutter-lg py-2 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/80 text-light-on-surface hover:border-honey transition-colors"
              >
                <span className="font-label text-label-lg">
                  بازگشت به فروشگاه
                </span>
                <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
              </Link>
            </section>
          </main>
        </div>

        <SiteFooter />
      </div>

      <MobileNav activeNav="tracking" />
    </>
  );
}
