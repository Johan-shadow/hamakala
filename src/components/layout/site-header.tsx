'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ShoppingBag } from 'lucide-react';
import { formatNumber } from '@/lib/format';
import { useHydrated } from '@/lib/use-hydrated';
import { useAppSelector } from '@/store/hooks';

const links = [
  { href: '/', label: 'خانه' },
  { href: '/products', label: 'محصولات' },
  { href: '/categories', label: 'دسته‌بندی‌ها' },
  { href: '/tracking', label: 'پیگیری سفارش' },
];

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader({ overlay = false }: { overlay?: boolean }) {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const cartCount = useAppSelector((state) => state.cart.data.itemCount);
  const count = hydrated ? cartCount : 0;

  if (overlay) {
    return (
      <header className="absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-3 px-5 pt-4 md:px-8 md:pt-6">
        <Link
          href="/"
          className="flex items-center gap-2 rounded-full border border-light-outline-variant/40 bg-light-surface-container-lowest/90 px-3.5 py-2 shadow-sm backdrop-blur-md"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-honey" aria-hidden />
          <span className="font-headline text-title-md text-light-on-surface">هاما کالا</span>
        </Link>

        <nav
          aria-label="ناوبری اصلی"
          className="hidden items-center gap-6 rounded-full border border-light-outline-variant/40 bg-light-surface-container-lowest/85 px-5 py-2 shadow-sm backdrop-blur-md md:flex"
        >
          {links.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={
                  active
                    ? 'border-b-2 border-honey pb-0.5 font-label text-label-lg text-light-primary'
                    : 'font-label text-label-lg text-light-on-surface-variant transition-colors hover:text-light-on-surface'
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/cart"
          aria-label={`سبد خرید، ${formatNumber(count)} کالا`}
          className="relative inline-flex h-11 items-center gap-2 rounded-full border border-light-outline-variant/40 bg-light-surface-container-lowest/90 px-4 text-light-on-surface shadow-sm backdrop-blur-md transition-all hover:border-honey active:scale-95"
        >
          <ShoppingBag className="h-5 w-5" strokeWidth={1.7} aria-hidden />
          <span className="hidden font-label text-label-sm md:inline">سبد خرید</span>
          <span className="flex min-w-5 items-center justify-center rounded-full bg-light-primary px-1.5 py-0.5 font-label text-label-sm tabular-nums text-light-on-primary">
            {formatNumber(count)}
          </span>
        </Link>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 border-b border-light-outline-variant/45 bg-light-surface-container-lowest/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-5xl items-center justify-between gap-4 px-4 md:px-8">
        <Link href="/" className="flex items-center gap-2">
          <span className="inline-block h-2.5 w-2.5 rounded-full bg-honey" aria-hidden />
          <span className="font-headline text-headline-md text-light-on-surface">هاما کالا</span>
        </Link>

        <nav aria-label="ناوبری اصلی" className="hidden items-center gap-7 md:flex">
          {links.map((link) => {
            const active = isActive(pathname, link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? 'page' : undefined}
                className={
                  active
                    ? 'border-b-2 border-honey pb-1 font-label text-label-lg text-light-primary'
                    : 'font-label text-label-lg text-light-on-surface-variant transition-colors hover:text-light-on-surface'
                }
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/cart"
          aria-label={`سبد خرید، ${formatNumber(count)} کالا`}
          className="relative inline-flex h-10 items-center gap-2 rounded-full border border-light-outline-variant/60 bg-light-surface-container-low px-3 text-light-on-surface transition-all hover:border-honey active:scale-95"
        >
          <ShoppingBag className="h-5 w-5" strokeWidth={1.7} aria-hidden />
          <span className="hidden font-label text-label-sm md:inline">سبد خرید</span>
          <span className="flex min-w-4 items-center justify-center rounded-full bg-light-primary px-1 py-0.5 font-label text-label-sm tabular-nums text-light-on-primary">
            {formatNumber(count)}
          </span>
        </Link>
      </div>
    </header>
  );
}
