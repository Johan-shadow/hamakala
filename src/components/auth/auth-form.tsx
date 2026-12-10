'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import { Icon } from '@/components/ui/icon';
import { Logo } from '@/components/layout/brand';
import type { CartDTO } from '@/lib/cart/types';
import { formatNumber, formatToman, normalizeDigits, toPersianDigits } from '@/lib/format';

type Step = 'phone' | 'code';

function StepIndicator({ desktop = false }: { desktop?: boolean }) {
  return (
    <div className={desktop ? 'flex items-center gap-4' : 'flex items-center justify-between px-2'}>
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-light-primary font-label text-label-sm tabular-nums text-light-on-primary">
          ۱
        </span>
        <span className="font-label text-label-lg text-light-on-surface">احراز هویت</span>
      </div>
      <span
        className={desktop ? 'h-px w-12 bg-light-outline-variant/60' : 'mx-3 h-px flex-1 bg-light-outline-variant/60'}
        aria-hidden
      />
      <div className="flex items-center gap-2">
        <span className="flex h-6 w-6 items-center justify-center rounded-full border border-light-outline-variant bg-light-surface-container-low font-label text-label-sm tabular-nums text-light-on-surface-variant">
          ۲
        </span>
        <span className="font-label text-label-sm text-light-on-surface-variant">
          {desktop ? 'تایید نهایی سفارش' : 'تایید سفارش'}
        </span>
      </div>
    </div>
  );
}

function CartAside({ cart, desktop = false }: { cart: CartDTO; desktop?: boolean }) {
  return (
    <>
      <div
        className={
          desktop
            ? 'flex flex-col gap-5 rounded-3xl border border-light-outline-variant/50 bg-light-surface-container-lowest p-7 shadow-sm'
            : 'flex items-center gap-2 rounded-2xl border border-light-outline-variant/40 bg-light-surface-container-low/50 p-4'
        }
      >
        {desktop ? (
          <>
            <div className="flex items-center justify-between border-b border-light-outline-variant/50 pb-4">
              <h2 className="font-title text-title-md text-light-on-surface">خلاصه سبد خرید</h2>
              <span className="rounded-full bg-light-surface-container-low px-2.5 py-1 font-label text-label-sm tabular-nums text-light-on-surface-variant">
                {formatNumber(cart.itemCount)} کالا
              </span>
            </div>
            <div className="flex flex-col gap-4">
              {cart.items.map((item) => (
                <div key={item.id} className="flex items-center justify-between gap-3">
                  <div className="flex items-center gap-3">
                    <span className="relative h-12 w-12 overflow-hidden rounded-xl bg-light-surface-container-low">
                      <Image src={item.image} alt={item.productName} fill sizes="48px" className="object-cover" />
                    </span>
                    <div>
                      <p className="font-title text-body-md text-light-on-surface">{item.productName}</p>
                      <p className="font-label text-label-sm tabular-nums text-light-on-surface-variant">
                        {item.shortLabel} · {formatNumber(item.quantity)} عدد
                      </p>
                    </div>
                  </div>
                  <span className="font-body text-body-md tabular-nums text-light-on-surface">
                    {formatToman(item.lineTotal)}
                  </span>
                </div>
              ))}
            </div>
            <div className="flex flex-col gap-2 border-t border-light-outline-variant/50 pt-4">
              <div className="flex items-center justify-between font-body text-body-md text-light-on-surface-variant">
                <span>هزینه ارسال</span>
                <span className="tabular-nums">{formatToman(cart.shippingFee)}</span>
              </div>
              <div className="flex items-center justify-between pt-1">
                <span className="font-title text-title-md text-light-on-surface">مبلغ قابل پرداخت</span>
                <span className="font-headline text-headline-md tabular-nums text-light-primary">
                  {formatToman(cart.total)}
                </span>
              </div>
            </div>
          </>
        ) : (
          <>
            <Icon name="verified_user" className="shrink-0 text-[20px] text-light-secondary" />
            <p className="font-body text-body-md text-light-on-surface-variant">
              سبد خرید، وزن‌ها و تعداد انتخاب‌شده شما ({formatToman(cart.total)}) بدون تغییر حفظ می‌شود.
            </p>
          </>
        )}
      </div>

      {desktop ? (
        <div className="flex items-start gap-3 rounded-2xl border border-light-outline-variant/50 bg-light-surface-container-low/75 p-5">
          <Icon name="verified_user" className="mt-0.5 shrink-0 text-[20px] text-light-secondary" />
          <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">
            سبد خرید، وزن‌ها و تعداد انتخاب‌شده شما ({formatToman(cart.total)}) بدون تغییر حفظ می‌شود.
          </p>
        </div>
      ) : null}
    </>
  );
}

export function AuthForm({ nextPath, cart }: { nextPath: string; cart: CartDTO }) {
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

  const phoneField = (
    <label className="flex flex-col gap-1.5 md:gap-2">
      <span className="font-label text-label-lg text-light-on-surface">شماره موبایل</span>
      <input
        value={phone}
        onChange={(event) =>
          setPhone(normalizeDigits(event.target.value).replace(/[^\d]/g, '').slice(0, 11))
        }
        inputMode="numeric"
        autoComplete="tel"
        dir="ltr"
        placeholder="09123456789"
        required
        pattern="09[0-9]{9}"
        aria-invalid={Boolean(error)}
        className="min-h-12 w-full rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md text-left font-body text-body-lg tabular-nums text-light-on-surface outline-none transition-colors placeholder:text-light-on-surface-variant/50 focus:border-light-primary focus:ring-1 focus:ring-light-primary md:min-h-14 md:bg-light-surface-container-low/60 md:px-5 md:focus:bg-light-surface-container-lowest"
      />
    </label>
  );

  const codeField = (
    <label className="flex flex-col gap-1.5 md:gap-2">
      <span className="font-label text-label-lg text-light-on-surface">کد تایید ۵ رقمی</span>
      <input
        value={code}
        onChange={(event) =>
          setCode(normalizeDigits(event.target.value).replace(/[^\d]/g, '').slice(0, 5))
        }
        inputMode="numeric"
        autoComplete="one-time-code"
        dir="ltr"
        placeholder="• • • • •"
        required
        pattern="[0-9]{5}"
        autoFocus
        aria-invalid={Boolean(error)}
        className="min-h-12 w-full rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest px-gutter-md text-center font-headline text-headline-md tracking-widest tabular-nums text-light-on-surface outline-none transition-colors placeholder:text-light-on-surface-variant/50 focus:border-light-primary focus:ring-1 focus:ring-light-primary md:min-h-14 md:bg-light-surface-container-low/60 md:px-5 md:focus:bg-light-surface-container-lowest"
      />
    </label>
  );

  return (
    <div className="min-h-screen bg-light-surface">
      {/* Desktop top header */}
      <header className="sticky top-0 z-30 hidden w-full border-b border-light-outline-variant/50 bg-light-surface-container-lowest/95 backdrop-blur-md md:block">
        <div className="mx-auto flex h-18 max-w-6xl items-center justify-between gap-6 px-10 py-3.5">
          <div className="flex items-center gap-4">
            <Logo />
            <span className="h-5 w-px bg-light-outline-variant/60" aria-hidden />
            <span className="font-label text-label-lg text-light-on-surface-variant">
              تکمیل خرید و احراز هویت
            </span>
          </div>
          <StepIndicator desktop />
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 rounded-full border border-light-outline-variant/60 bg-light-surface-container-low px-4 py-2 font-label text-label-sm text-light-on-surface transition-all hover:border-honey"
          >
            <Icon name="arrow_forward" className="text-[18px]" />
            <span>بازگشت به سبد خرید</span>
          </Link>
        </div>
      </header>

      {/* Mobile frame */}
      <div className="mx-auto flex min-h-[884px] w-full max-w-md flex-col justify-between gap-gutter-lg bg-light-surface-container-lowest px-page-margin pt-gutter-md pb-gutter-xl md:hidden">
        <div className="flex flex-col gap-gutter-lg">
          <header className="flex items-center justify-between border-b border-light-outline-variant/50 py-gutter-xs pb-gutter-md">
            <Link
              href="/cart"
              aria-label="بازگشت به سبد خرید"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant/50 bg-light-surface-container-lowest/90 text-light-on-surface shadow-sm backdrop-blur-sm transition-all hover:border-honey active:scale-95"
            >
              <Icon name="arrow_forward" className="text-[20px]" />
            </Link>
            <Logo size="sm" />
            <span className="rounded-full border border-light-outline-variant/60 bg-light-surface-container-low px-2.5 py-1 font-label text-label-sm tabular-nums text-light-on-surface-variant">
              {formatNumber(cart.itemCount)} کالا
            </span>
          </header>

          <StepIndicator />

          {step === 'phone' ? (
            <main className="flex flex-col gap-gutter-md rounded-2xl border border-light-outline-variant/50 bg-light-surface-container-low/65 p-gutter-lg">
              <div className="flex flex-col gap-1">
                <h1 className="font-headline text-headline-md text-light-on-surface">ورود با شماره موبایل</h1>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  برای ادامه خرید و ثبت سفارش، شماره موبایل خود را وارد کنید.
                </p>
              </div>
              <form onSubmit={requestCode} className="flex flex-col gap-gutter-md">
                {phoneField}
                {error ? (
                  <p role="alert" className="font-body text-body-md text-light-error">
                    {error}
                  </p>
                ) : null}
                <button
                  type="submit"
                  disabled={pending}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-light-primary px-gutter-lg py-2 font-label text-label-lg text-light-on-primary shadow-sm transition-all hover:bg-light-primary-container active:scale-[0.99] disabled:opacity-50"
                >
                  <span>{pending ? 'در حال ارسال…' : 'ارسال کد تایید'}</span>
                  <Icon name="arrow_back" className="text-[18px]" />
                </button>
              </form>
            </main>
          ) : (
            <section className="flex flex-col gap-gutter-md rounded-2xl border border-light-outline-variant/50 bg-light-surface-container-low/65 p-gutter-lg">
              <div className="flex items-start justify-between gap-2">
                <div className="flex flex-col gap-1">
                  <h2 className="font-headline text-headline-md text-light-on-surface">کد تایید را وارد کنید</h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    کد ۵ رقمی به شماره{' '}
                    <span dir="ltr" className="font-title tabular-nums text-light-on-surface">
                      {toPersianDigits(phone)}
                    </span>{' '}
                    ارسال شد.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setStep('phone');
                    setError(null);
                    setDevCode(null);
                  }}
                  className="shrink-0 font-label text-label-sm text-light-secondary underline underline-offset-4 transition-colors hover:text-light-primary"
                >
                  ویرایش
                </button>
              </div>
              <form onSubmit={verifyCode} className="flex flex-col gap-gutter-md">
                {codeField}
                {devCode ? (
                  <p className="rounded-xl border border-honey/40 bg-light-secondary-container/60 px-3 py-2 font-body text-label-sm text-light-on-secondary-container">
                    محیط توسعه: کد ارسال‌شده {toPersianDigits(devCode)} است.
                  </p>
                ) : null}
                {error ? (
                  <p role="alert" className="font-body text-body-md text-light-error">
                    {error}
                  </p>
                ) : null}
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm tabular-nums text-light-on-surface-variant">
                    {seconds > 0 ? `ارسال مجدد تا ${toPersianDigits(seconds)} ثانیه دیگر` : 'می‌توانید کد را دوباره دریافت کنید'}
                  </span>
                  <button
                    type="button"
                    onClick={() => void requestCode()}
                    disabled={pending || seconds > 0}
                    className="font-label text-label-sm text-light-on-surface-variant transition-colors hover:text-light-primary disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    ارسال مجدد کد
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={pending || code.length !== 5}
                  className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-light-primary px-gutter-lg py-2 font-label text-label-lg text-light-on-primary shadow-sm transition-all hover:bg-light-primary-container active:scale-[0.99] disabled:opacity-50"
                >
                  <span>{pending ? 'در حال بررسی…' : 'تایید و ادامه خرید'}</span>
                  <Icon name="check" className="text-[18px]" />
                </button>
              </form>
            </section>
          )}
        </div>

        <CartAside cart={cart} />
      </div>

      {/* Desktop main */}
      <main className="mx-auto hidden w-full max-w-5xl grid-cols-12 items-start gap-10 px-10 py-14 md:grid">
        <div className="col-span-7 flex flex-col gap-6">
          {step === 'phone' ? (
            <section className="flex flex-col gap-7 rounded-3xl border border-light-outline-variant/50 bg-light-surface-container-lowest p-10 shadow-sm">
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-sm text-light-secondary">
                  مرحله ۱ · احراز هویت سریع
                </span>
                <h1 className="font-headline text-headline-lg text-light-on-surface">ورود با شماره موبایل</h1>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  برای ادامه خرید و ثبت سفارش، شماره موبایل خود را وارد کنید. کد تایید ۵ رقمی برای
                  شما پیامک می‌شود.
                </p>
              </div>
              <form onSubmit={requestCode} className="flex flex-col gap-7">
                {phoneField}
                {error ? (
                  <p role="alert" className="font-body text-body-md text-light-error">
                    {error}
                  </p>
                ) : null}
                <button
                  type="submit"
                  disabled={pending}
                  className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-light-primary px-8 py-3 font-label text-label-lg text-light-on-primary shadow-sm transition-all hover:bg-light-primary-container active:scale-[0.99] disabled:opacity-50"
                >
                  <span>{pending ? 'در حال ارسال…' : 'ارسال کد تایید'}</span>
                  <Icon name="arrow_back" className="text-[18px]" />
                </button>
              </form>
            </section>
          ) : (
            <section className="flex flex-col gap-7 rounded-3xl border border-light-outline-variant/50 bg-light-surface-container-lowest p-10 shadow-sm">
              <div className="flex items-start justify-between gap-4">
                <div className="flex flex-col gap-2">
                  <h2 className="font-headline text-headline-lg text-light-on-surface">کد تایید را وارد کنید</h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    کد ۵ رقمی به شماره{' '}
                    <span dir="ltr" className="font-title tabular-nums text-light-on-surface">
                      {toPersianDigits(phone)}
                    </span>{' '}
                    ارسال شد.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setStep('phone');
                    setError(null);
                    setDevCode(null);
                  }}
                  className="shrink-0 font-label text-label-sm text-light-secondary underline underline-offset-4 transition-colors hover:text-light-primary"
                >
                  ویرایش شماره
                </button>
              </div>
              <form onSubmit={verifyCode} className="flex flex-col gap-7">
                {codeField}
                {devCode ? (
                  <p className="rounded-xl border border-honey/40 bg-light-secondary-container/60 px-3 py-2 font-body text-label-sm text-light-on-secondary-container">
                    محیط توسعه: کد ارسال‌شده {toPersianDigits(devCode)} است.
                  </p>
                ) : null}
                {error ? (
                  <p role="alert" className="font-body text-body-md text-light-error">
                    {error}
                  </p>
                ) : null}
                <div className="flex items-center justify-between">
                  <span className="font-label text-label-sm tabular-nums text-light-on-surface-variant">
                    {seconds > 0 ? `ارسال مجدد تا ${toPersianDigits(seconds)} ثانیه دیگر` : 'می‌توانید کد را دوباره دریافت کنید'}
                  </span>
                  <button
                    type="button"
                    onClick={() => void requestCode()}
                    disabled={pending || seconds > 0}
                    className="font-label text-label-sm text-light-on-surface-variant transition-colors hover:text-light-primary disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    ارسال مجدد کد
                  </button>
                </div>
                <button
                  type="submit"
                  disabled={pending || code.length !== 5}
                  className="inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-light-primary px-8 py-3 font-label text-label-lg text-light-on-primary shadow-sm transition-all hover:bg-light-primary-container active:scale-[0.99] disabled:opacity-50"
                >
                  <span>{pending ? 'در حال بررسی…' : 'تایید و ادامه خرید'}</span>
                  <Icon name="check" className="text-[18px]" />
                </button>
              </form>
            </section>
          )}
        </div>

        <aside className="sticky top-28 col-span-5 flex flex-col gap-5">
          <CartAside cart={cart} desktop />
        </aside>
      </main>
    </div>
  );
}
