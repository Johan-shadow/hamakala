'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Icon } from '@/components/ui/icon';

export function RetryPaymentButton({ code }: { code: string }) {
  const router = useRouter();
  const [pending, setPending] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function retry() {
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
        setError(data?.error ?? 'شروع پرداخت انجام نشد.');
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
    <div className="flex flex-col gap-2">
      <button
        type="button"
        onClick={retry}
        disabled={pending}
        className="inline-flex min-h-11 items-center justify-center gap-2 rounded-full bg-light-primary px-5 py-2.5 font-label text-label-lg text-light-on-primary transition-all hover:bg-light-primary-container disabled:opacity-50"
      >
        <Icon name="refresh" className="text-[18px]" />
        {pending ? 'در حال انتقال…' : 'پرداخت این سفارش'}
      </button>
      {error ? (
        <p role="alert" className="font-body text-label-sm text-light-error">
          {error}
        </p>
      ) : null}
    </div>
  );
}
