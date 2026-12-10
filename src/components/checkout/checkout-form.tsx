'use client';

import { useRef, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, Truck } from 'lucide-react';
import { formatToman, normalizeDigits } from '@/lib/format';

interface CheckoutFormProps {
  defaultName: string;
  defaultPhone: string;
  total: number;
}

const fields = [
  { name: 'recipientName', label: 'نام و نام خانوادگی گیرنده', placeholder: 'مثلاً مریم احمدی', autoComplete: 'name' },
  { name: 'province', label: 'استان', placeholder: 'مثلاً اصفهان', autoComplete: 'address-level1' },
  { name: 'city', label: 'شهر', placeholder: 'مثلاً خوانسار', autoComplete: 'address-level2' },
] as const;

export function CheckoutForm({ defaultName, defaultPhone, total }: CheckoutFormProps) {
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

  return (
    <form onSubmit={handleSubmit} className="card-sheet flex flex-col gap-4 p-4 md:p-5">
      <div className="flex items-center gap-2">
        <Truck className="h-5 w-5 text-light-secondary" aria-hidden />
        <h2 className="font-headline text-headline-md text-light-on-surface">نشانی تحویل</h2>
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
              minLength={field.name === 'recipientName' ? 2 : 2}
              className="min-h-11 rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 font-body text-body-md text-light-on-surface outline-none transition-colors placeholder:text-light-on-surface-variant/45 focus:border-honey"
            />
          </label>
        ))}

        <label className="flex flex-col gap-1.5 sm:col-span-2">
          <span className="font-label text-label-lg text-light-on-surface">شماره موبایل گیرنده</span>
          <input
            value={values.phone}
            onChange={(event) => update('phone', normalizeDigits(event.target.value).replace(/[^\d]/g, '').slice(0, 11))}
            inputMode="numeric"
            autoComplete="tel"
            dir="ltr"
            placeholder="09123456789"
            required
            pattern="09[0-9]{9}"
            className="min-h-11 rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 text-right font-body text-body-md text-light-on-surface outline-none transition-colors placeholder:text-light-on-surface-variant/45 focus:border-honey"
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
            className="rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 py-2.5 font-body text-body-md leading-relaxed text-light-on-surface outline-none transition-colors placeholder:text-light-on-surface-variant/45 focus:border-honey"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-light-on-surface">کد پستی (اختیاری)</span>
          <input
            value={values.postalCode}
            onChange={(event) => update('postalCode', normalizeDigits(event.target.value).replace(/[^\d]/g, '').slice(0, 10))}
            inputMode="numeric"
            autoComplete="postal-code"
            dir="ltr"
            placeholder="3334567890"
            pattern="[0-9]{10}"
            className="min-h-11 rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 text-right font-body text-body-md text-light-on-surface outline-none transition-colors placeholder:text-light-on-surface-variant/45 focus:border-honey"
          />
        </label>

        <label className="flex flex-col gap-1.5">
          <span className="font-label text-label-lg text-light-on-surface">توضیحات سفارش (اختیاری)</span>
          <input
            value={values.note}
            onChange={(event) => update('note', event.target.value)}
            placeholder="مثلاً زنگ واحد ۳"
            maxLength={300}
            className="min-h-11 rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest px-3.5 font-body text-body-md text-light-on-surface outline-none transition-colors placeholder:text-light-on-surface-variant/45 focus:border-honey"
          />
        </label>
      </div>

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
        <Lock className="h-4 w-4" aria-hidden />
        {pending ? 'در حال انتقال به درگاه…' : `پرداخت ${formatToman(total)}`}
      </button>

      <p className="text-center font-body text-label-sm leading-relaxed text-light-on-surface-variant">
        با ثبت سفارش، قوانین فروشگاه را می‌پذیرید. پرداخت در محیط امن درگاه انجام می‌شود.
      </p>
    </form>
  );
}
