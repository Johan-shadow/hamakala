'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { formatOrderCode } from '@/lib/format';

export function PaymentResultDialog({
  code,
  result,
  paymentStatus,
}: {
  code: string;
  result: 'success' | 'failed' | null;
  paymentStatus: string | null;
}) {
  const [open, setOpen] = useState(result !== null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  if (!result) return null;

  const success = result === 'success' && paymentStatus === 'SUCCEEDED';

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
      maxWidth="xs"
      aria-labelledby="payment-result-title"
    >
      <DialogContent className="flex flex-col items-center gap-4 px-6 py-8 text-center">
        <span
          className={
            success
              ? 'flex h-16 w-16 items-center justify-center rounded-full bg-success/12 text-success'
              : 'flex h-16 w-16 items-center justify-center rounded-full bg-light-error-container text-light-error'
          }
        >
          {success ? (
            <CheckCircle2 className="h-9 w-9" aria-hidden />
          ) : (
            <XCircle className="h-9 w-9" aria-hidden />
          )}
        </span>

        <div className="flex flex-col gap-1.5">
          <h2 id="payment-result-title" className="font-headline text-headline-md text-light-on-surface">
            {success ? 'پرداخت با موفقیت انجام شد' : 'پرداخت تکمیل نشد'}
          </h2>
          <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">
            {success
              ? 'سفارش شما ثبت شد و برای آماده‌سازی به انبار ارسال شد.'
              : paymentStatus === 'CANCELED'
                ? 'پرداخت از سوی شما لغو شد. سفارش و سبد خرید حفظ شده است و می‌توانید دوباره پرداخت کنید.'
                : 'پرداخت تایید نشد. سفارش شما حفظ شده است؛ می‌توانید دوباره تلاش کنید.'}
          </p>
          <p className="font-label text-label-lg tabular-nums text-light-secondary">
            شماره سفارش: {formatOrderCode(code)}
          </p>
        </div>

        {error ? (
          <p role="alert" className="w-full rounded-2xl bg-light-error-container px-4 py-3 font-body text-label-sm text-light-on-error-container">
            {error}
          </p>
        ) : null}

        <div className="flex w-full flex-col gap-2">
          {success ? (
            <Link
              href={`/tracking?code=${encodeURIComponent(code)}`}
              className="inline-flex min-h-12 items-center justify-center rounded-full bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary transition-all hover:bg-light-primary-container"
            >
              پیگیری سفارش
            </Link>
          ) : (
            <button
              type="button"
              onClick={retryPayment}
              disabled={pending}
              className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary transition-all hover:bg-light-primary-container disabled:opacity-50"
            >
              <RotateCcw className="h-4 w-4" aria-hidden />
              {pending ? 'در حال انتقال…' : 'تلاش دوباره برای پرداخت'}
            </button>
          )}

          <button
            type="button"
            onClick={() => setOpen(false)}
            className="inline-flex min-h-11 items-center justify-center rounded-full border border-light-outline-variant px-6 py-2.5 font-label text-label-lg text-light-on-surface transition-colors hover:bg-light-surface-container-low"
          >
            {success ? 'بستن' : 'بازگشت به سفارش'}
          </button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
