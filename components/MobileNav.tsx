'use client';

import React from 'react';
import Link from 'next/link';
import { Home, Store, LayoutGrid, Truck } from 'lucide-react';

interface MobileNavProps {
  activeNav: 'home' | 'products' | 'categories' | 'tracking';
}

export function MobileNav({ activeNav }: MobileNavProps) {
  const items = [
    { key: 'home', label: 'خانه', href: '/', Icon: Home },
    { key: 'products', label: 'محصولات', href: '/products', Icon: Store },
    {
      key: 'categories',
      label: 'دسته‌بندی‌ها',
      href: '/categories',
      Icon: LayoutGrid,
    },
    { key: 'tracking', label: 'پیگیری', href: '/tracking', Icon: Truck },
  ] as const;

  return (
    <nav
      aria-label="ناوبری موبایل"
      className="fixed bottom-4 inset-x-4 z-40 max-w-md mx-auto md:hidden"
    >
      <div className="rounded-full bg-light-surface-container-lowest/95 backdrop-blur-md text-light-on-surface shadow-lg px-3 py-1.5 grid grid-cols-4 gap-1 border border-light-outline-variant/60">
        {items.map(({ key, label, href, Icon }) => {
          const isActive = activeNav === key;
          return (
            <Link
              key={key}
              href={href}
              className={`flex flex-col items-center justify-center py-1 transition-colors ${
                isActive
                  ? 'text-light-primary'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              <Icon
                className="w-[19px] h-[19px]"
                strokeWidth={isActive ? 2.25 : 1.75}
                aria-hidden="true"
              />
              <span
                className={`font-label text-label-sm whitespace-nowrap ${
                  isActive ? 'font-semibold' : ''
                }`}
              >
                {label}
              </span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
