import Link from 'next/link';
import { Icon } from '@/components/ui/icon';

export default function NotFound() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-light-surface px-page-margin">
      <div className="flex w-full max-w-md flex-col items-center gap-4 rounded-3xl border border-light-outline-variant/50 bg-light-surface-container-lowest px-6 py-12 text-center shadow-sm md:my-6">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-light-secondary-container text-light-secondary">
          <Icon name="search_off" className="text-[30px]" />
        </span>
        <h1 className="font-headline text-headline-lg text-light-on-surface">این صفحه پیدا نشد</h1>
        <p className="max-w-sm font-body text-body-md leading-relaxed text-light-on-surface-variant">
          ممکن است نشانی تغییر کرده باشد یا محصول از فروشگاه حذف شده باشد. از صفحه محصولات شروع کنید.
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-2">
          <Link
            href="/products"
            className="inline-flex min-h-11 items-center rounded-full bg-light-primary px-6 py-2.5 font-label text-label-lg text-light-on-primary transition-all hover:bg-light-primary-container"
          >
            مشاهده محصولات
          </Link>
          <Link
            href="/"
            className="inline-flex min-h-11 items-center rounded-full border border-light-outline-variant px-6 py-2.5 font-label text-label-lg text-light-on-surface transition-colors hover:bg-light-surface-container-low"
          >
            بازگشت به خانه
          </Link>
        </div>
      </div>
    </main>
  );
}
