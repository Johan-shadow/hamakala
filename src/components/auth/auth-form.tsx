'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, KeyRound, Phone, ShieldCheck } from 'lucide-react';
import { normalizeDigits, toPersianDigits } from '@/lib/format';

type Step = 'phone' | 'code';

export function AuthForm({ nextPath }: { nextPath: string }) {
  const router = useRouter();
  const [step, setStep] = useState<Step>('phone');
  const [phone, setPhone] = useState('');
  const [code, setCode] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [pending, setPending] = useState(false);
  const [devCode, setDevCode] = useState<string | null>(null);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (seconds <= 0) return;
    const timer = window.setInterval(() => setSeconds((value) => Math.max(0, value - 1)), 1000);
    return () => window.clearInterval(timer);
  }, [seconds]);

  async function requestCode(event?: React.FormEvent) {
    event?.preventDefault();
    setError(null);
    setPending(true);
    try {
      const response = await fetch('/api/auth/otp/request', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone }),
      });
      const data = (await response.json().catch(() => null)) as
        | { error?: string; devCode?: string }
        | null;
      if (!response.ok) {
        setError(data?.error ?? 'ارسال کد تایید انجام نشد.');
        return;
      }
      setDevCode(data?.devCode ?? null);
      setStep('code');
      setCode('');
      setSeconds(60);
    } catch {
      setError('ارتباط با سرور برقرار نشد. دوباره تلاش کنید.');
    } finally {
      setPending(false);
    }
  }

  async function verifyCode(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setPending(true);
    try {
      const response = await fetch('/api/auth/otp/verify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ phone, code }),
      });
      const data = (await response.json().catch(() => null)) as { error?: string } | null;
      if (!response.ok) {
        setError(data?.error ?? 'کد تایید صحیح نیست.');
        return;
      }
      router.replace(nextPath);
      router.refresh();
    } catch {
      setError('ارتباط با سرور برقرار نشد. دوباره تلاش کنید.');
    } finally {
      setPending(false);
    }
  }

  return (
    <div className="card-sheet mx-auto flex w-full max-w-md flex-col gap-5 p-6">
      <div className="flex flex-col items-center gap-2 text-center">
        <span className="flex h-14 w-14 items-center justify-center rounded-full bg-light-secondary-container text-light-secondary">
          {step === 'phone' ? (
            <Phone className="h-6 w-6" aria-hidden />
          ) : (
            <KeyRound className="h-6 w-6" aria-hidden />
          )}
        </span>
        <h1 className="font-headline text-headline-lg text-light-on-surface">
          {step === 'phone' ? 'ورود یا ثبت‌نام' : 'کد تایید را وارد کنید'}
        </h1>
        <p className="max-w-xs font-body text-body-md leading-relaxed text-light-on-surface-variant">
          {step === 'phone'
            ? 'شماره موبایل خود را وارد کنید تا کد تایید برای شما ارسال شود. سفارش‌ها با همین شماره پیگیری می‌شوند.'
            : `کد ۵ رقمی ارسال‌شده به ${toPersianDigits(phone)} را وارد کنید.`}
        </p>
      </div>

      {step === 'phone' ? (
        <form onSubmit={requestCode} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">شماره موبایل</span>
            <input
              value={phone}
              onChange={(event) => setPhone(normalizeDigits(event.target.value).replace(/[^\d]/g, '').slice(0, 11))}
              inputMode="numeric"
              autoComplete="tel"
              dir="ltr"
              placeholder="0912 345 6789"
              required
              pattern="09[0-9]{9}"
              aria-invalid={Boolean(error)}
              className="min-h-12 rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest px-4 text-center font-title text-title-md tracking-widest text-light-on-surface outline-none transition-colors placeholder:text-light-on-surface-variant/50 focus:border-honey"
            />
            <span className="font-body text-label-sm text-light-on-surface-variant">
              شماره موبایل باید با ۰۹ شروع شود.
            </span>
          </label>

          {error ? (
            <p role="alert" className="rounded-2xl bg-light-error-container px-4 py-3 font-body text-label-sm text-light-on-error-container">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={pending}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary transition-all hover:bg-light-primary-container active:scale-[0.99] disabled:opacity-50"
          >
            {pending ? 'در حال ارسال…' : 'ارسال کد تایید'}
            <ArrowLeft className="h-4 w-4" aria-hidden />
          </button>
        </form>
      ) : (
        <form onSubmit={verifyCode} className="flex flex-col gap-4">
          <label className="flex flex-col gap-1.5">
            <span className="font-label text-label-lg text-light-on-surface">کد تایید</span>
            <input
              value={code}
              onChange={(event) => setCode(normalizeDigits(event.target.value).replace(/[^\d]/g, '').slice(0, 5))}
              inputMode="numeric"
              autoComplete="one-time-code"
              dir="ltr"
              placeholder="- - - - -"
              required
              pattern="[0-9]{5}"
              autoFocus
              aria-invalid={Boolean(error)}
              className="min-h-12 rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest px-4 text-center font-title text-2xl tracking-[0.5em] text-light-on-surface outline-none transition-colors placeholder:text-light-on-surface-variant/40 focus:border-honey"
            />
          </label>

          {devCode ? (
            <p className="rounded-2xl border border-honey/40 bg-light-secondary-container/60 px-4 py-3 font-body text-label-sm text-light-on-secondary-container">
              محیط توسعه: کد ارسال‌شده {toPersianDigits(devCode)} است.
            </p>
          ) : null}

          {error ? (
            <p role="alert" className="rounded-2xl bg-light-error-container px-4 py-3 font-body text-label-sm text-light-on-error-container">
              {error}
            </p>
          ) : null}

          <button
            type="submit"
            disabled={pending || code.length !== 5}
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary transition-all hover:bg-light-primary-container active:scale-[0.99] disabled:opacity-50"
          >
            {pending ? 'در حال بررسی…' : 'تایید و ورود'}
            <ShieldCheck className="h-4 w-4" aria-hidden />
          </button>

          <div className="flex items-center justify-between gap-2">
            <button
              type="button"
              onClick={() => {
                setStep('phone');
                setError(null);
                setDevCode(null);
              }}
              className="font-label text-label-sm text-light-on-surface-variant underline-offset-4 transition-colors hover:text-light-on-surface hover:underline"
            >
              تغییر شماره
            </button>
            {seconds > 0 ? (
              <span className="font-body text-label-sm tabular-nums text-light-on-surface-variant">
                ارسال دوباره تا {toPersianDigits(seconds)} ثانیه
              </span>
            ) : (
              <button
                type="button"
                onClick={() => void requestCode()}
                disabled={pending}
                className="font-label text-label-sm text-light-secondary underline-offset-4 transition-colors hover:underline disabled:opacity-50"
              >
                ارسال دوباره کد
              </button>
            )}
          </div>
        </form>
      )}

      <p className="flex items-start gap-1.5 border-t border-light-outline-variant/60 pt-3 font-body text-label-sm leading-relaxed text-light-on-surface-variant">
        <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-light-tertiary" aria-hidden />
        ورود شما امن است؛ کد تایید فقط برای همین شماره و برای مدت کوتاه معتبر است.
      </p>
    </div>
  );
}
