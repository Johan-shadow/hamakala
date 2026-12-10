import type { Metadata } from 'next';
import { CartView } from '@/components/cart/cart-view';
import { PageIntro } from '@/components/layout/page-heading';
import { PageShell } from '@/components/layout/page-shell';

export const metadata: Metadata = {
  title: 'سبد خرید',
  description: 'سبد خرید هاما کالا؛ تعداد و وزن اقلام را بررسی کنید.',
};

export default function CartPage() {
  return (
    <PageShell>
      <div className="flex flex-col gap-5">
        <PageIntro
          eyebrow="مرحله ۱ از ۲"
          title="سبد خرید"
          description="وزن و تعداد هر قلم را بررسی کنید. ورود یا ثبت‌نام در مرحله بعد و بدون از دست رفتن سبد انجام می‌شود."
        />
        <CartView />
      </div>
    </PageShell>
  );
}
