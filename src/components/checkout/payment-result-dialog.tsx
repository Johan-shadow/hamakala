'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import { Icon } from '@/components/ui/icon';
import { formatOrderCode, formatToman } from '@/lib/format';

export function PaymentResultDialog({
  code,
  result,
  paymentStatus,
  total,
}: {
  code: string;
  result: 'success' | 'failed' | 'pending' | null;
  paymentStatus: string | null;
  total: number;
}) {
  const [open, setOpen] = useState(result !== null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  if (!result) return null;

  const success = result === 'success' && paymentStatus === 'SUCCEEDED';
  const state = success ? 'success' : result === 'failed' ? 'failed' : 'pending';
  const pendingState = state === 'pending';

  async function retryPayment() {
    setError(null);
    setPending(true);
    try {
      const response = await fetch(`/api/orders/${encodeURIComponent(code)}/pay`, {
        method: 'POST',
      });
      const data = (await response.json().catch(() => null)) as
        | { redirectUrl?: string | null; code?: string; error?: string }
        | null;

      if (!response.ok) {
        setError(data?.error ?? 'شروع دوباره پرداخت انجام نشد.');
        return;
      }
      if (data?.redirectUrl) {
        window.location.assign(data.redirectUrl);
        return;
      }
      if (data?.code) {
        router.push(`/checkout/confirm/${data.code}?payment=success`);
      }
    } catch {
      setError('ارتباط با سرور برقرار نشد. دوباره تلاش کنید.');
    } finally {
      setPending(false);
    }
  }

  return (
    <Dialog
      open={open}
      onClose={() => setOpen(false)}
      fullWidth
      maxWidth="sm"
      aria-labelledby="payment-result-title"
      slotProps={{
        backdrop: { className: 'bg-light-on-surface/40 backdrop-blur-sm' },
        paper: {
          className:
            '!m-4 !w-full !max-w-md overflow-hidden rounded-3xl border border-light-outline-variant/60 bg-light-surface-container-lowest shadow-xl md:!max-w-lg',
        },
      }}
    >
      <div className="flex flex-col gap-6 p-6 md:p-8">
        <div className="flex items-center justify-between gap-2 border-b border-light-outline-variant/50 pb-4">
          <div className="flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-honey" aria-hidden />
            <span className="font-headline text-title-md text-light-on-surface">نتیجه پرداخت</span>
          </div>
          <div className="flex items-center gap-2">
            <span
              className={
                success
                  ? 'rounded-full bg-light-primary px-2.5 py-1 font-label text-label-sm text-light-on-primary'
                  : pendingState
                    ? 'rounded-full bg-honey/20 px-2.5 py-1 font-label text-label-sm text-light-primary'
                    : 'rounded-full bg-light-error-container px-2.5 py-1 font-label text-label-sm text-light-on-error-container'
              }
            >
              {success ? 'موفق' : pendingState ? 'در انتظار' : 'ناموفق'}
            </span>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="بستن"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-light-surface-container-low text-light-on-surface-variant transition-colors hover:text-light-on-surface"
            >
              <Icon name="close" className="text-[18px]" />
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-6">
          <div className="flex flex-col items-center gap-4 rounded-2xl border border-light-outline-variant/50 bg-light-surface-container-low/70 p-6 text-center">
            <span
              className={
                success
                  ? 'flex h-16 w-16 items-center justify-center rounded-full bg-light-primary text-light-on-primary shadow-sm'
                  : pendingState
                    ? 'flex h-16 w-16 items-center justify-center rounded-full bg-honey/20 text-light-primary'
                    : 'flex h-16 w-16 items-center justify-center rounded-full bg-light-error/15 text-light-error'
              }
            >
              <Icon
                name={success ? 'check' : pendingState ? 'schedule' : 'close'}
                className="text-[32px]"
              />
            </span>
            <div className="flex flex-col gap-1">
              <h2 id="payment-result-title" className="font-headline text-headline-md text-light-on-surface">
                {success
                  ? 'پرداخت با موفقیت انجام شد'
                  : pendingState
                    ? 'در انتظار تایید پرداخت'
                    : 'پرداخت ناموفق بود'}
              </h2>
              <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">
                {success
                  ? 'سفارش شما ثبت شد و در حال آماده‌سازی است.'
                  : pendingState
                    ? 'تراکنش شما در حال بررسی توسط درگاه بانکی است. لطفاً چند لحظه صبر کنید.'
                    : paymentStatus === 'CANCELED'
                      ? 'تراکنش از سوی شما لغو شد. سفارش و سبد خرید حفظ شده است و می‌توانید دوباره پرداخت کنید.'
                      : 'تراکنش تکمیل نشد. در صورت کسر وجه، مبلغ طی ۷۲ ساعت بازگردانده می‌شود. سبد خرید شما حفظ شده است.'}
              </p>
            </div>

            {success ? (
              <div className="flex w-full flex-col gap-2 rounded-2xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-4 text-right">
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">شماره سفارش</span>
                  <span dir="ltr" className="font-title text-title-md tabular-nums text-light-on-surface">
                    {formatOrderCode(code)}
                  </span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-body text-body-md text-light-on-surface-variant">مبلغ پرداخت‌شده</span>
                  <span className="font-title text-title-md tabular-nums text-light-primary">
                    {formatToman(total)}
                  </span>
                </div>
              </div>
            ) : null}
          </div>

          {error ? (
            <p
              role="alert"
              className="rounded-2xl bg-light-error-container px-4 py-3 font-body text-label-sm text-light-on-error-container"
            >
              {error}
            </p>
          ) : null}

          <div className="flex flex-col gap-3 sm:flex-row">
            {success ? (
              <Link
                href={`/tracking?code=${encodeURIComponent(code)}`}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-2.5 font-label text-label-lg text-light-on-primary shadow-sm transition-all hover:bg-light-primary-container"
              >
                <span>پیگیری سفارش</span>
                <Icon name="arrow_back" className="text-[18px]" />
              </Link>
            ) : pendingState ? (
              <button
                type="button"
                onClick={() => window.location.reload()}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-2.5 font-label text-label-lg text-light-on-primary shadow-sm transition-all hover:bg-light-primary-container"
              >
                <span>بررسی مجدد وضعیت</span>
                <Icon name="sync" className="text-[18px]" />
              </button>
            ) : (
              <button
                type="button"
                onClick={retryPayment}
                disabled={pending}
                className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-2.5 font-label text-label-lg text-light-on-primary shadow-sm transition-all hover:bg-light-primary-container disabled:opacity-50"
              >
                <span>{pending ? 'در حال انتقال…' : 'تلاش مجدد پرداخت'}</span>
                <Icon name="refresh" className="text-[18px]" />
              </button>
            )}

            <Link
              href={success ? '/' : pendingState ? `/tracking?code=${encodeURIComponent(code)}` : '/cart'}
              className="inline-flex min-h-12 flex-1 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-lowest px-5 py-2.5 font-label text-label-lg text-light-on-surface transition-colors hover:border-honey"
            >
              {success ? 'بازگشت به فروشگاه' : pendingState ? 'پیگیری سفارش' : 'بازگشت به سبد خرید'}
            </Link>
          </div>
        </div>
      </div>
    </Dialog>
  );
}
