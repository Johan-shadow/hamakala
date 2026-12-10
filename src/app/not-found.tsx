import Link from 'next/link';
import { PackageSearch } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 bg-light-surface px-5 text-center">
      <span className="flex h-20 w-20 items-center justify-center rounded-full bg-light-secondary-container text-light-secondary">
        <PackageSearch className="h-9 w-9" aria-hidden />
      </span>
      <h1 className="font-headline text-headline-lg text-light-on-surface">این صفحه پیدا نشد</h1>
      <p className="max-w-sm font-body text-body-md leading-relaxed text-light-on-surface-variant">
        ممکن است نشانی تغییر کرده باشد یا محصول از فروشگاه حذف شده باشد. از صفحه محصولات شروع
        کنید.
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
    </main>
  );
}
