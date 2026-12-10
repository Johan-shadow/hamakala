'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/ui/icon';
import type { CartDTO } from '@/lib/cart/types';
import { formatNumber, formatToman, normalizeDigits } from '@/lib/format';

interface CheckoutFormProps {
  defaultName: string;
  defaultPhone: string;
  total: number;
  cart: CartDTO;
  paymentFailed?: boolean;
}

const fields = [
  {
    name: 'recipientName',
    label: 'نام و نام خانوادگی گیرنده',
    placeholder: 'مثلاً مریم احمدی',
    autoComplete: 'name',
  },
  { name: 'province', label: 'استان', placeholder: 'مثلاً اصفهان', autoComplete: 'address-level1' },
  { name: 'city', label: 'شهر', placeholder: 'مثلاً خوانسار', autoComplete: 'address-level2' },
] as const;

const fieldClass =
  'min-h-11 w-full rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 font-body text-body-md text-light-on-surface outline-none transition-colors placeholder:text-light-on-surface-variant/45 focus:border-honey md:min-h-12 md:rounded-xl';

function VerifiedCard({ phone, flat = false }: { phone: string; flat?: boolean }) {
  return (
    <section
      className={
        flat
          ? 'flex items-center justify-between gap-2 rounded-2xl border border-light-outline-variant/50 bg-light-surface-container-low/70 p-gutter-md'
          : 'flex items-center justify-between gap-4 rounded-3xl border border-light-outline-variant/50 bg-light-surface-container-lowest p-6 shadow-sm'
      }
    >
      <div className={flat ? 'flex items-center gap-gutter-sm' : 'flex items-center gap-4'}>
        <span
          className={
            flat
              ? 'flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant/60 bg-light-surface-container-lowest text-light-primary'
              : 'flex h-12 w-12 items-center justify-center rounded-full border border-light-outline-variant/60 bg-light-surface-container-low text-light-primary'
          }
        >
          <Icon name="person" className={flat ? 'text-[20px]' : 'text-[22px]'} />
        </span>
        <div>
          <p className="font-label text-label-sm text-light-on-surface-variant">شماره تاییدشده</p>
          <p dir="ltr" className="text-right font-title text-title-md tabular-nums text-light-on-surface">
            {phone}
          </p>
        </div>
      </div>
      <span
        className={
          flat
            ? 'inline-flex items-center gap-1 rounded-full border border-honey/40 bg-honey/15 px-2.5 py-1 font-label text-label-sm text-light-primary'
            : 'inline-flex items-center gap-1.5 rounded-full border border-honey/40 bg-honey/15 px-3.5 py-1.5 font-label text-label-sm text-light-primary'
        }
      >
        <Icon name="verified" className="text-[14px]" />
        تایید شده
      </span>
    </section>
  );
}

function ItemsCard({ cart, flat = false }: { cart: CartDTO; flat?: boolean }) {
  return (
    <section
      aria-label="خلاصه سفارش"
      className={
        flat
          ? 'flex flex-col gap-gutter-md rounded-2xl border border-light-outline-variant/50 bg-light-surface-container-low/70 p-gutter-lg'
          : 'flex flex-col gap-5 rounded-3xl border border-light-outline-variant/50 bg-light-surface-container-lowest p-7 shadow-sm'
      }
    >
      <div className="flex items-center justify-between border-b border-light-outline-variant/50 pb-gutter-sm">
        <h2 className="font-title text-title-md text-light-on-surface">اقلام سفارش</h2>
        <span className="rounded-full bg-light-surface-container-low px-2.5 py-1 font-label text-label-sm tabular-nums text-light-on-surface-variant">
          {formatNumber(cart.itemCount)} کالا
        </span>
      </div>
      <div className="flex flex-col divide-y divide-light-outline-variant/40">
        {cart.items.map((item) => (
          <div
            key={item.id}
            className={flat ? 'flex items-center justify-between gap-2 py-2.5' : 'flex items-center justify-between gap-4 py-4'}
          >
            <div className={flat ? 'flex items-center gap-gutter-sm' : 'flex items-center gap-4'}>
              <span
                className={
                  flat
                    ? 'relative h-12 w-12 shrink-0 overflow-hidden rounded-xl bg-light-surface-container-lowest'
                    : 'relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl bg-light-surface-container-low'
                }
              >
                <Image
                  src={item.image}
                  alt={item.productName}
                  fill
                  sizes={flat ? '48px' : '64px'}
                  className="object-cover"
                />
              </span>
              <div>
                <p className="font-title text-title-md text-light-on-surface">{item.productName}</p>
                <p className="font-label text-label-sm tabular-nums text-light-on-surface-variant">
                  {item.shortLabel} · {formatNumber(item.quantity)} عدد
                </p>
              </div>
            </div>
            <span
              className={
                flat
                  ? 'shrink-0 font-body text-body-md tabular-nums text-light-on-surface'
                  : 'shrink-0 font-title text-title-md tabular-nums text-light-on-surface'
              }
            >
              {formatToman(item.lineTotal)}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}

function Totals({ total, cart }: { total: number; cart: CartDTO }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="font-body text-body-md text-light-on-surface-variant">جمع کل کالاها</span>
        <span className="font-body text-body-md tabular-nums text-light-on-surface">
          {formatToman(cart.subtotal)}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-body text-body-md text-light-on-surface-variant">هزینه ارسال</span>
        <span className="font-body text-body-md tabular-nums text-light-on-surface">
          {formatToman(cart.shippingFee)}
        </span>
      </div>
      <div className="flex items-center justify-between pt-1">
        <span className="font-title text-title-md text-light-on-surface">مبلغ قابل پرداخت</span>
        <span className="font-headline text-headline-md tabular-nums text-light-primary">
          {formatToman(total)}
        </span>
      </div>
    </div>
  );
}

export function CheckoutForm({
  defaultName,
  defaultPhone,
  total,
  cart,
  paymentFailed = false,
}: CheckoutFormProps) {
  const router = useRouter();
  const requestId = useRef<string | null>(null);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [values, setValues] = useState({
    recipientName: defaultName,
    phone: defaultPhone,
    province: '',
    city: '',
    address: '',
    postalCode: '',
    note: '',
  });

  function update(name: keyof typeof values, value: string) {
    setValues((current) => ({ ...current, [name]: value }));
  }

  async function handleSubmit(event: React.FormEvent) {
    event.preventDefault();
    setError(null);
    setPending(true);
    try {
      const body = JSON.stringify({
        ...values,
        clientRequestId: requestId.current ?? (requestId.current = crypto.randomUUID()),
      });
      const response = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      });
      const data = (await response.json().catch(() => null)) as
        | { code?: string; redirectUrl?: string | null; error?: string }
        | null;

      if (!response.ok) {
        setError(data?.error ?? 'ثبت سفارش انجام نشد. دوباره تلاش کنید.');
        return;
      }
      if (data?.redirectUrl) {
        window.location.assign(data.redirectUrl);
        return;
      }
      if (data?.code) {
        router.push(`/checkout/confirm/${data.code}`);
      }
    } catch {
      setError('ارتباط با سرور برقرار نشد. دوباره تلاش کنید.');
    } finally {
      setPending(false);
    }
  }

  const addressFields = (
    <div className="flex flex-col gap-gutter-md">
      <div className="flex flex-col gap-2">
        <h2 className="font-title text-title-md text-light-on-surface">نشانی تحویل</h2>
        <p className="font-body text-body-md text-light-on-surface-variant">
          نشانی دقیق را وارد کنید تا سفارش به دست شما برسد.
        </p>
      </div>

      <div className="grid gap-3 sm:grid-cols-2">
        {fields.map((field) => (
          <label
            key={field.name}
            className={field.name === 'recipientName' ? 'flex flex-col gap-1.5 sm:col-span-2' : 'flex flex-col gap-1.5'}
          >
            <span className="font-label text-label-lg text-light-on-surface">{field.label}</span>
            <input
              value={values[field.name]}
              onChange={(event) => update(field.name, event.target.value)}
              placeholder={field.placeholder}
              autoComplete={field.autoComplete}
              required
              minLength={2}
              className={fieldClass}
            />
          </label>
        ))}

        <label className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="font-label text-label-lg text-light-on-surface">شماره موبایل گیرنده</span>
          <input
            value={values.phone}
            onChange={(event) =>
              update('phone', normalizeDigits(event.target.value).replace(/[^\d]/g, '').slice(0, 11))
            }
            inputMode="numeric"
            autoComplete="tel"
            dir="ltr"
            placeholder="09123456789"
            required
            pattern="09[0-9]{9}"
            className={`${fieldClass} text-right`}
          />
        </label>

        <label className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="font-label text-label-lg text-light-on-surface">نشانی کامل</span>
          <textarea
            value={values.address}
            onChange={(event) => update('address', event.target.value)}
            placeholder="خیابان، کوچه، پلاک، واحد"
            autoComplete="street-address"
            required
            minLength={10}
            rows={3}
            className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md leading-relaxed text-light-on-surface outline-none transition-colors placeholder:text-light-on-surface-variant/45 focus:border-honey md:rounded-xl"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-light-on-surface">کد پستی (اختیاری)</span>
          <input
            value={values.postalCode}
            onChange={(event) =>
              update('postalCode', normalizeDigits(event.target.value).replace(/[^\d]/g, '').slice(0, 10))
            }
            inputMode="numeric"
            autoComplete="postal-code"
            dir="ltr"
            placeholder="3334567890"
            pattern="[0-9]{10}"
            className={`${fieldClass} text-right`}
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-light-on-surface">توضیحات سفارش (اختیاری)</span>
          <input
            value={values.note}
            onChange={(event) => update('note', event.target.value)}
            placeholder="مثلاً زنگ واحد ۳"
            maxLength={300}
            className={fieldClass}
          />
        </label>
      </div>
    </div>
  );

  const errorBox = error ? (
    <p
      role="alert"
      className="rounded-2xl bg-light-error-container px-4 py-3 font-body text-label-sm text-light-on-error-container"
    >
      {error}
    </p>
  ) : null;

  const payButton = (desktop: boolean) => (
    <button
      type="submit"
      disabled={pending}
      className={
        desktop
          ? 'inline-flex min-h-14 w-full items-center justify-center gap-2 rounded-full bg-light-primary px-8 py-3 font-label text-label-lg text-light-on-primary shadow-sm transition-all hover:bg-light-primary-container active:scale-[0.99] disabled:opacity-60'
          : 'inline-flex min-h-14 w-full items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-xl py-gutter-sm font-label text-label-lg text-light-on-primary shadow-sm transition-all hover:bg-light-primary-container active:scale-[0.99] disabled:opacity-60'
      }
    >
      <Icon name="lock" className="text-[20px]" />
      <span>
        {pending ? 'در حال انتقال به درگاه…' : `پرداخت و ثبت نهایی · ${formatToman(total)}`}
      </span>
    </button>
  );

  return (
    <div className="min-h-screen bg-light-surface">
      {/* Mobile frame */}
      <form
        id="checkout-mobile"
        onSubmit={handleSubmit}
        className="mx-auto flex min-h-[884px] w-full max-w-md flex-col justify-between gap-gutter-lg bg-light-surface-container-lowest px-page-margin pt-gutter-md pb-gutter-xl md:hidden"
      >
        <div className="flex flex-col gap-gutter-lg">
          <header className="flex items-center justify-between border-b border-light-outline-variant/50 py-gutter-xs pb-gutter-md">
            <Link
              href="/cart"
              aria-label="بازگشت به سبد خرید"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant/50 bg-light-surface-container-lowest/90 text-light-on-surface shadow-sm backdrop-blur-sm transition-all hover:border-honey active:scale-95"
            >
              <Icon name="arrow_forward" className="text-[20px]" />
            </Link>
            <h1 className="font-headline text-headline-md text-light-on-surface">تایید نهایی سفارش</h1>
            <span className="w-10" aria-hidden />
          </header>

          <div className="flex items-center justify-between px-2">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-light-primary font-label text-label-sm text-light-on-primary">
                <Icon name="check" className="text-[14px]" />
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">احراز هویت</span>
            </div>
            <span className="mx-3 h-px flex-1 bg-light-primary" aria-hidden />
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-light-primary font-label text-label-sm tabular-nums text-light-on-primary">
                ۲
              </span>
              <span className="font-label text-label-lg text-light-on-surface">تایید و پرداخت</span>
            </div>
          </div>

          <VerifiedCard phone={values.phone} flat />

          {paymentFailed ? (
            <p className="rounded-2xl bg-light-error-container px-4 py-3 font-body text-label-sm text-light-on-error-container">
              پرداخت قبلی تکمیل نشد. سبد خرید شما حفظ شده است؛ دوباره تلاش کنید.
            </p>
          ) : null}

          <section className="rounded-2xl border border-light-outline-variant/50 bg-light-surface-container-low/70 p-gutter-lg">
            {addressFields}
          </section>

          <ItemsCard cart={cart} flat />

          {errorBox}
        </div>

        <footer className="flex flex-col gap-gutter-md border-t border-light-outline-variant/60 pt-gutter-md">
          <Totals total={total} cart={cart} />
          {payButton(false)}
        </footer>
      </form>

      {/* Desktop header */}
      <header className="sticky top-0 z-30 hidden w-full border-b border-light-outline-variant/50 bg-light-surface-container-lowest/95 backdrop-blur-md md:block">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-6 px-10 py-3.5">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="inline-block h-2.5 w-2.5 rounded-full bg-honey" aria-hidden />
              <span className="font-headline text-title-md text-light-on-surface">هاما کالا</span>
            </Link>
            <span className="h-5 w-px bg-light-outline-variant/60" aria-hidden />
            <h1 className="font-headline text-headline-md text-light-on-surface">تایید نهایی سفارش</h1>
          </div>
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-light-primary font-label text-label-sm text-light-on-primary">
                <Icon name="check" className="text-[14px]" />
              </span>
              <span className="font-label text-label-sm text-light-on-surface-variant">احراز هویت</span>
            </div>
            <span className="h-px w-12 bg-light-primary" aria-hidden />
            <div className="flex items-center gap-2">
              <span className="flex h-6 w-6 items-center justify-center rounded-full bg-light-primary font-label text-label-sm tabular-nums text-light-on-primary">
                ۲
              </span>
              <span className="font-label text-label-lg text-light-on-surface">تایید و پرداخت</span>
            </div>
          </div>
          <Link
            href="/cart"
            className="inline-flex items-center gap-2 rounded-full border border-light-outline-variant/60 bg-light-surface-container-low px-4 py-2 font-label text-label-sm text-light-on-surface transition-all hover:border-honey"
          >
            <Icon name="arrow_forward" className="text-[18px]" />
            <span>بازگشت به سبد خرید</span>
          </Link>
        </div>
      </header>

      {/* Desktop main */}
      <form onSubmit={handleSubmit} className="mx-auto hidden w-full max-w-6xl grid-cols-12 items-start gap-8 px-10 py-12 md:grid">
        <div className="col-span-7 flex flex-col gap-6">
          <VerifiedCard phone={values.phone} />

          {paymentFailed ? (
            <p className="rounded-2xl bg-light-error-container px-4 py-3 font-body text-label-sm text-light-on-error-container">
              پرداخت قبلی تکمیل نشد. سبد خرید شما حفظ شده است؛ دوباره تلاش کنید.
            </p>
          ) : null}

          <section className="rounded-3xl border border-light-outline-variant/50 bg-light-surface-container-lowest p-7 shadow-sm">
            {addressFields}
          </section>

          <ItemsCard cart={cart} />
        </div>

        <aside className="sticky top-28 col-span-5 flex flex-col gap-6 rounded-3xl border border-light-outline-variant/50 bg-light-surface-container-lowest p-8 shadow-sm">
          <h2 className="border-b border-light-outline-variant/50 pb-4 font-title text-title-md text-light-on-surface">
            خلاصه پرداخت
          </h2>
          <Totals total={total} cart={cart} />
          {errorBox}
          {payButton(true)}
          <p className="text-center font-body text-body-md text-light-on-surface-variant/80">
            با کلیک روی دکمه پرداخت، به درگاه امن بانکی متصل می‌شوید.
          </p>
        </aside>
      </form>
    </div>
  );
}
