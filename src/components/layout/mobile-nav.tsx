'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Icon } from '@/components/ui/icon';

const baseItems = [
  { href: '/', label: 'خانه', icon: 'home' },
  { href: '/products', label: 'محصولات', icon: 'storefront' },
  { href: '/categories', label: 'دسته‌بندی‌ها', icon: 'grid_view' },
];

export function MobileNav() {
  const pathname = usePathname();
  const onAbout = pathname === '/about' || pathname.startsWith('/about/');
  const items = [
    ...baseItems,
    onAbout
      ? { href: '/about', label: 'درباره ما', icon: 'info' }
      : { href: '/tracking', label: 'پیگیری', icon: 'local_shipping' },
  ];

  return (
    <nav aria-label="ناوبری موبایل" className="fixed inset-x-4 bottom-4 z-40 mx-auto max-w-md md:hidden">
      <div className="grid grid-cols-4 gap-1 rounded-full border border-light-outline-variant/60 bg-light-surface-container-lowest/95 px-3 py-2 text-light-on-surface shadow-lg backdrop-blur-md">
        {items.map((item) => {
          const active =
            item.href === '/'
              ? pathname === '/'
              : pathname === item.href || pathname.startsWith(`${item.href}/`);
          return (
            <Link
              key={item.href}
              href={item.href}
              aria-current={active ? 'page' : undefined}
              className={
                active
                  ? 'flex flex-col items-center justify-center py-1 text-light-primary transition-colors'
                  : 'flex flex-col items-center justify-center py-1 text-light-on-surface-variant transition-colors hover:text-light-on-surface'
              }
            >
              <Icon name={item.icon} className="text-[20px]" filled={active} />
              <span className={`font-label text-label-sm ${active ? 'font-semibold' : ''}`}>
                {item.label}
              </span>
              <span
                className={`mt-0.5 h-1 w-1 rounded-full ${active ? 'bg-light-primary' : 'bg-transparent'}`}
                aria-hidden
              />
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
