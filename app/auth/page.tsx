'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { ArrowRight, ArrowLeft, Check, ShieldCheck } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatToman, toPersianDigits } from '@/lib/catalog';

function normalizeDigits(val: string): string {
  const persian = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  const arabic = ['٠', '١', '٢', '٣', '٤', '٥', '٦', '٧', '٨', '٩'];
  let res = val;
  persian.forEach((d, i) => {
    res = res.replaceAll(d, String(i));
  });
  arabic.forEach((d, i) => {
    res = res.replaceAll(d, String(i));
  });
  return res;
}

export default function AuthPage() {
  const router = useRouter();
  const { totalItems, totalPayable, verifiedPhone, setVerifiedPhone } = useStore();

  const [step, setStep] = useState<'phone' | 'otp'>('phone');
  const [phone, setPhone] = useState(verifiedPhone || '09123456789');
  const [phoneError, setPhoneError] = useState(false);
  const [sending, setSending] = useState(false);

  const [otp, setOtp] = useState('');
  const [otpError, setOtpError] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [countdown, setCountdown] = useState(59);

  useEffect(() => {
    if (step !== 'otp' || countdown <= 0) return;
    const timer = setInterval(() => {
      setCountdown((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [step, countdown]);

  const handleSendOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = normalizeDigits(phone).trim();
    if (!/^09\d{9}$/.test(cleaned)) {
      setPhoneError(true);
      return;
    }
    setPhoneError(false);
    setPhone(cleaned);
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setStep('otp');
      setCountdown(59);
      setOtp('');
      setOtpError(false);
    }, 350);
  };

  const handleResend = () => {
    if (countdown > 0) return;
    setCountdown(59);
    setOtpError(false);
  };

  const handleVerifyOtp = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedOtp = normalizeDigits(otp).trim();
    if (!/^\d{5}$/.test(cleanedOtp)) {
      setOtpError(true);
      return;
    }
    setOtpError(false);
    setVerifying(true);
    setVerifiedPhone(phone);
    setTimeout(() => {
      router.push('/checkout');
    }, 300);
  };

  return (
    <div className="w-full max-w-md md:max-w-lg mx-auto min-h-screen flex flex-col justify-between px-page-margin pt-gutter-md pb-gutter-xl gap-gutter-lg bg-light-surface-container-lowest md:my-6 md:rounded-3xl md:shadow-sm md:border md:border-light-outline-variant/50">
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

          <Link href="/" className="flex items-center gap-2">
            <span className="font-headline text-title-md text-light-on-surface">
              هاما کالا
            </span>
          </Link>

          <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
            {toPersianDigits(totalItems)} کالا
          </span>
        </header>

        {/* Step Indicator */}
        <div className="flex items-center justify-between px-2">
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm flex items-center justify-center tabular-nums">
              ۱
            </span>
            <span className="font-label text-label-lg text-light-on-surface">
              احراز هویت
            </span>
          </div>
          <span
            className="flex-1 h-px bg-light-outline-variant/60 mx-3"
            aria-hidden="true"
          />
          <div className="flex items-center gap-2">
            <span className="w-6 h-6 rounded-full bg-light-surface-container-low border border-light-outline-variant text-light-on-surface-variant font-label text-label-sm flex items-center justify-center tabular-nums">
              ۲
            </span>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              تایید سفارش
            </span>
          </div>
        </div>

        {/* Step 2A: Phone Number Entry */}
        {step === 'phone' ? (
          <main className="rounded-2xl bg-light-surface-container-low/65 border border-light-outline-variant/50 p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex flex-col gap-1">
              <h1 className="font-headline text-headline-md text-light-on-surface">
                ورود با شماره موبایل
              </h1>
              <p className="font-body text-body-md text-light-on-surface-variant">
                برای ادامه خرید و ثبت سفارش، شماره موبایل خود را وارد کنید.
              </p>
            </div>

            <form onSubmit={handleSendOtp} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">
                  شماره موبایل
                </span>
                <input
                  type="tel"
                  dir="ltr"
                  inputMode="numeric"
                  maxLength={11}
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="09123456789"
                  className="w-full min-h-12 px-gutter-md rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant/50 font-body text-body-lg text-left tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
                />
              </label>

              {phoneError && (
                <p className="font-body text-body-md text-light-error">
                  لطفاً یک شماره موبایل معتبر ۱۱ رقمی وارد کنید.
                </p>
              )}

              <button
                type="submit"
                disabled={sending}
                className="w-full inline-flex items-center justify-center gap-2 min-h-12 px-gutter-lg py-2 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-60 transition-all active:scale-[0.99] shadow-sm cursor-pointer"
              >
                <span className="font-label text-label-lg">
                  {sending ? 'در حال ارسال...' : 'ارسال کد تایید'}
                </span>
                <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </form>
          </main>
        ) : (
          /* Step 2B: OTP Verification */
          <main className="rounded-2xl bg-light-surface-container-low/65 border border-light-outline-variant/50 p-gutter-lg flex flex-col gap-gutter-md">
            <div className="flex items-start justify-between gap-2">
              <div className="flex flex-col gap-1">
                <h1 className="font-headline text-headline-md text-light-on-surface">
                  کد تایید را وارد کنید
                </h1>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  کد ۵ رقمی به شماره{' '}
                  <span dir="ltr" className="font-title text-light-on-surface tabular-nums">
                    {phone}
                  </span>{' '}
                  ارسال شد.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setStep('phone')}
                className="shrink-0 font-label text-label-sm text-light-secondary hover:text-light-primary underline underline-offset-4 cursor-pointer"
              >
                ویرایش
              </button>
            </div>

            <form onSubmit={handleVerifyOtp} className="flex flex-col gap-gutter-md">
              <label className="flex flex-col gap-1.5">
                <span className="font-label text-label-lg text-light-on-surface">
                  کد تایید ۵ رقمی
                </span>
                <input
                  type="text"
                  dir="ltr"
                  inputMode="numeric"
                  maxLength={5}
                  value={otp}
                  onChange={(e) => setOtp(e.target.value)}
                  placeholder="• • • • •"
                  autoFocus
                  className="w-full min-h-12 px-gutter-md rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant text-light-on-surface placeholder:text-light-on-surface-variant/50 font-headline text-headline-md text-center tracking-widest tabular-nums focus:border-light-primary focus:ring-1 focus:ring-light-primary outline-none"
                />
              </label>

              {otpError && (
                <p className="font-body text-body-md text-light-error">
                  کد تایید واردشده صحیح نیست (کد نمونه: ۱۲۳۴۵).
                </p>
              )}

              <div className="flex items-center justify-between">
                <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
                  {countdown > 0
                    ? `ارسال مجدد تا ${toPersianDigits(countdown)} ثانیه دیگر`
                    : 'کد را دریافت نکردید؟'}
                </span>
                <button
                  type="button"
                  onClick={handleResend}
                  disabled={countdown > 0}
                  className={`font-label text-label-sm transition-colors ${
                    countdown > 0
                      ? 'text-light-on-surface-variant/50 cursor-not-allowed'
                      : 'text-light-primary underline underline-offset-4 cursor-pointer'
                  }`}
                >
                  ارسال مجدد کد
                </button>
              </div>

              <button
                type="submit"
                disabled={verifying}
                className="w-full inline-flex items-center justify-center gap-2 min-h-12 px-gutter-lg py-2 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container disabled:opacity-60 transition-all active:scale-[0.99] shadow-sm cursor-pointer"
              >
                <span className="font-label text-label-lg">
                  {verifying ? 'در حال انتقال به تایید سفارش...' : 'تایید و ادامه خرید'}
                </span>
                <Check className="w-[18px] h-[18px]" aria-hidden="true" />
              </button>
            </form>
          </main>
        )}
      </div>

      {/* Session Preservation Assurance */}
      <div className="rounded-2xl bg-light-surface-container-low/50 border border-light-outline-variant/40 p-gutter-md flex items-center gap-gutter-sm">
        <ShieldCheck
          className="w-5 h-5 text-light-secondary shrink-0"
          aria-hidden="true"
        />
        <p className="font-body text-body-md text-light-on-surface-variant tabular-nums">
          سبد خرید، وزن‌ها و تعداد انتخاب‌شده شما ({formatToman(totalPayable)}) بدون تغییر حفظ می‌شود.
        </p>
      </div>
    </div>
  );
}
