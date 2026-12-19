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

export function PageHeader({
  className = '',
  backHref,
  nav = true,
}: {
  className?: string;
  backHref?: string;
  nav?: boolean;
}) {
  const pathname = usePathname();
  const hydrated = useHydrated();
  const cartCount = useAppSelector((state) => state.cart.data.itemCount);
  const count = hydrated ? cartCount : 0;

  return (
    <header
      className={`flex items-center justify-between gap-3 border-b border-light-outline-variant/50 py-gutter-xs pb-gutter-md ${className}`}
    >
      <div className="flex items-center gap-3">
        {backHref ? (
          <Link
            href={backHref}
            aria-label="بازگشت به محصولات"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-light-outline-variant/50 bg-light-surface-container-lowest/90 text-light-on-surface shadow-sm backdrop-blur-sm transition-all hover:border-honey active:scale-95"
          >
            <Icon name="arrow_forward" className="text-[20px]" />
          </Link>
        ) : null}
        <Logo />
      </div>

      {nav ? (
        <nav aria-label="ناوبری دسکتاپ" className="hidden items-center gap-gutter-lg md:flex lg:gap-gutter-xl">
          {mainLinks.map((link) => {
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
      ) : null}

      <Link
        href="/cart"
        aria-label={`سبد خرید، ${formatNumber(count)} کالا`}
        className="relative inline-flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-full border border-light-outline-variant/60 bg-light-surface-container-low px-3 text-light-on-surface transition-all hover:border-honey active:scale-95 md:h-11 md:gap-2 md:px-4"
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
