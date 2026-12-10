'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  Check,
  X,
  Clock,
  ArrowLeft,
  RotateCcw,
  RefreshCw,
} from 'lucide-react';
import { formatToman } from '@/lib/catalog';

export type PaymentState = 'success' | 'failed' | 'pending';

interface PaymentResultModalProps {
  open: boolean;
  orderDisplayId: string;
  orderId: string;
  paidAmount: number;
  onClose: () => void;
}

export function PaymentResultModal({
  open,
  orderDisplayId,
  orderId,
  paidAmount,
  onClose,
}: PaymentResultModalProps) {
  const [payState, setPayState] = useState<PaymentState>('success');

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-light-on-surface/40 backdrop-blur-sm">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="payment-modal-title"
        className="w-full max-w-md md:max-w-lg rounded-3xl bg-light-surface-container-lowest border border-light-outline-variant/60 shadow-xl p-6 md:p-8 flex flex-col gap-6"
      >
        <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant/50 pb-4">
          <div className="flex items-center gap-2">
            <span className="font-headline text-title-md text-light-on-surface">
              نتیجه پرداخت
            </span>
          </div>

          <div className="flex items-center gap-2">
            <div
              className="inline-flex items-center gap-0.5 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 p-0.5"
              role="tablist"
              aria-label="وضعیت پرداخت"
            >
              {(
                [
                  { id: 'success', label: 'موفق' },
                  { id: 'failed', label: 'ناموفق' },
                  { id: 'pending', label: 'در انتظار' },
                ] as const
              ).map((tab) => {
                const isSelected = payState === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setPayState(tab.id)}
                    className={`px-2.5 py-1 rounded-full font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن"
              className="w-8 h-8 rounded-full bg-light-surface-container-low text-light-on-surface-variant hover:text-light-on-surface flex items-center justify-center cursor-pointer"
            >
              <X className="w-[18px] h-[18px]" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* State 1: Payment Success */}
        {payState === 'success' && (
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl bg-light-surface-container-low/70 border border-light-outline-variant/50 p-6 flex flex-col items-center text-center gap-4">
              <span className="w-16 h-16 rounded-full bg-light-primary text-light-on-primary flex items-center justify-center shadow-sm">
                <Check className="w-8 h-8" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <h2
                  id="payment-modal-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  پرداخت با موفقیت انجام شد
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  سفارش شما ثبت شد و در حال آماده‌سازی است.
                </p>
              </div>
              <div className="w-full rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant/60 p-4 flex flex-col gap-2 text-right">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    شماره سفارش
                  </span>
                  <span className="font-title text-title-md text-light-on-surface tabular-nums">
                    #{orderDisplayId}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">
                    مبلغ پرداخت‌شده
                  </span>
                  <span className="font-title text-title-md text-light-primary tabular-nums">
                    {formatToman(paidAmount)}
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <Link
                href={`/tracking?order=${orderId}`}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-12 px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-all shadow-sm font-label text-label-lg"
              >
                <span>پیگیری سفارش</span>
                <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
              </Link>
              <Link
                href="/"
                className="flex-1 inline-flex items-center justify-center min-h-12 px-5 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-honey transition-colors font-label text-label-lg"
              >
                بازگشت به فروشگاه
              </Link>
            </div>
          </div>
        )}

        {/* State 2: Payment Failed */}
        {payState === 'failed' && (
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl bg-light-surface-container-low/70 border border-light-outline-variant/50 p-6 flex flex-col items-center text-center gap-4">
              <span className="w-16 h-16 rounded-full bg-light-error/15 text-light-error flex items-center justify-center">
                <X className="w-8 h-8" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <h2
                  id="payment-modal-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  پرداخت ناموفق بود
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  تراکنش تکمیل نشد. در صورت کسر وجه، مبلغ طی ۷۲ ساعت بازگردانده می‌شود. سبد خرید شما حفظ شده است.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-12 px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-all shadow-sm font-label text-label-lg cursor-pointer"
              >
                <span>تلاش مجدد پرداخت</span>
                <RotateCcw className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
              <Link
                href="/cart"
                className="flex-1 inline-flex items-center justify-center min-h-12 px-5 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-honey transition-colors font-label text-label-lg"
              >
                بازگشت به سبد خرید
              </Link>
            </div>
          </div>
        )}

        {/* State 3: Payment Pending */}
        {payState === 'pending' && (
          <div className="flex flex-col gap-6">
            <div className="rounded-2xl bg-light-surface-container-low/70 border border-light-outline-variant/50 p-6 flex flex-col items-center text-center gap-4">
              <span className="w-16 h-16 rounded-full bg-honey/20 text-light-primary flex items-center justify-center">
                <Clock className="w-8 h-8" aria-hidden="true" />
              </span>
              <div className="flex flex-col gap-1">
                <h2
                  id="payment-modal-title"
                  className="font-headline text-headline-md text-light-on-surface"
                >
                  در انتظار تایید پرداخت
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
                  تراکنش شما در حال بررسی توسط درگاه بانکی است. لطفاً چند لحظه صبر کنید.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={() => setPayState('success')}
                className="flex-1 inline-flex items-center justify-center gap-2 min-h-12 px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-all shadow-sm font-label text-label-lg cursor-pointer"
              >
                <span>بررسی مجدد وضعیت</span>
                <RefreshCw className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
              <Link
                href={`/tracking?order=${orderId}`}
                className="flex-1 inline-flex items-center justify-center min-h-12 px-5 py-2.5 rounded-full bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface hover:border-honey transition-colors font-label text-label-lg"
              >
                پیگیری سفارش
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
