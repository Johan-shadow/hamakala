'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, LayoutGrid, Store, Truck } from 'lucide-react';

const items = [
  { href: '/', label: 'خانه', icon: Home },
  { href: '/products', label: 'محصولات', icon: Store },
  { href: '/categories', label: 'دسته‌بندی‌ها', icon: LayoutGrid },
  { href: '/tracking', label: 'پیگیری', icon: Truck },
];

export function MobileNav() {
  const pathname = usePathname();

  return (
    <nav
      aria-label="ناوبری موبایل"
      className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-md md:hidden"
    >
      <div className="grid grid-cols-4 gap-1 rounded-full border border-light-outline-variant/60 bg-light-surface-container-lowest/95 px-3 py-2 text-light-on-surface shadow-lg backdrop-blur-md">
        {items.map((item) => {
          const active =
            item.href === '/'
              ? pathname === '/'
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={
                active
                  ? 'flex flex-col items-center justify-center gap-0.5 py-1 text-light-primary'
                  : 'flex flex-col items-center justify-center gap-0.5 py-1 text-light-on-surface-variant transition-colors hover:text-light-on-surface'
              }
            >
              <Icon className="h-5 w-5" strokeWidth={active ? 2.2 : 1.7} aria-hidden />
              <span className={`font-label text-label-sm ${active ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
              {active ? (
                <span className="h-1 w-1 rounded-full bg-honey" aria-hidden />
              ) : (
                <span className="h-1 w-1" aria-hidden />
              )}
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
