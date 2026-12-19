'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@/components/ui/icon';
import { formatNumber } from '@/lib/format';
import { useHydrated } from '@/lib/use-hydrated';
import { useAppSelector } from '@/store/hooks';
import { Logo, mainLinks } from './brand';

function isActive(pathname: string, href: string) {
  if (href === '/') return pathname === '/';
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function SiteHeader() {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const cartCount = useAppSelector((state) => state.cart.data.itemCount);
  const count = hydrated ? cartCount : 0;

  return (
    <header className="absolute inset-x-0 top-0 z-20 flex items-center justify-between px-page-margin pt-gutter-md pb-gutter-sm md:px-gutter-xl md:pt-gutter-lg">
      <div className="rounded-full border border-light-outline-variant/40 bg-light-surface-container-lowest/90 px-3 py-1.5 shadow-sm backdrop-blur-md md:px-4 md:py-2">
        <Logo size="md" />
      </div>

      <nav
        aria-label="ناوبری دسکتاپ"
        className="hidden items-center gap-gutter-lg rounded-full border border-light-outline-variant/40 bg-light-surface-container-lowest/90 px-5 py-2 shadow-sm backdrop-blur-md md:flex lg:gap-gutter-xl lg:px-7 lg:py-2.5"
      >
        {mainLinks.map((link) => {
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
        className="relative inline-flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-full border border-light-outline-variant/40 bg-light-surface-container-lowest/90 px-3 text-light-on-surface shadow-sm backdrop-blur-md transition-all hover:border-honey active:scale-95 md:h-11 md:gap-2 md:px-4"
      >
        <Icon name="shopping_bag" className="text-[20px]" />
        <span className="hidden font-label text-label-lg md:inline">سبد خرید</span>
        <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-light-primary px-1 font-label text-label-sm tabular-nums text-light-on-primary md:h-5 md:min-w-5 md:px-1.5">
          {formatNumber(count)}
        </span>
      </Link>
    </header>
  );
}
