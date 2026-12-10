'use client';

import React from 'react';
import Link from 'next/link';
import { ShoppingBag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { toPersianDigits } from '@/lib/catalog';

interface SiteHeaderProps {
  activeNav: 'home' | 'products' | 'categories' | 'tracking';
  variant?: 'floating' | 'minimal';
}

const NAV_ITEMS = [
  { key: 'home', label: 'خانه', href: '/' },
  { key: 'products', label: 'محصولات', href: '/products' },
  { key: 'categories', label: 'دسته‌بندی‌ها', href: '/categories' },
  { key: 'tracking', label: 'پیگیری سفارش', href: '/tracking' },
] as const;

export function SiteHeader({ activeNav, variant = 'minimal' }: SiteHeaderProps) {
  const { totalItems } = useStore();
  const countLabel = toPersianDigits(totalItems);

  if (variant === 'floating') {
    return (
      <header className="absolute top-0 inset-x-0 z-20 flex items-center justify-between gap-8 px-page-margin pt-gutter-md pb-gutter-sm">
        <Link
          href="/"
          className="flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/40 shadow-sm whitespace-nowrap shrink-0"
        >
          <span className="font-headline text-title-md text-light-on-surface whitespace-nowrap shrink-0">
            هاما کالا
          </span>
        </Link>

        <nav
          aria-label="ناوبری دسکتاپ"
          className="hidden md:flex items-center gap-gutter-lg px-5 py-2 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/40 shadow-sm"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.key;
            return (
              <Link
                key={item.key}
                href={item.href}
                className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors ${
                  isActive
                    ? 'text-light-primary border-b-2 border-honey pb-0.5'
                    : 'text-light-on-surface-variant hover:text-light-on-surface'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <Link
          href="/cart"
          aria-label={`سبد خرید، ${countLabel} کالا`}
          className="relative inline-flex items-center justify-center gap-1.5 min-w-10 h-10 px-3 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-md border border-light-outline-variant/40 text-light-on-surface hover:border-honey shadow-sm transition-all active:scale-95 whitespace-nowrap shrink-0"
        >
          <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
          <span className="hidden md:inline font-label text-label-sm whitespace-nowrap">
            سبد خرید
          </span>
          <span className="min-w-4 h-4 px-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm flex items-center justify-center tabular-nums">
            {countLabel}
          </span>
        </Link>
      </header>
    );
  }

  return (
    <header className="flex items-center justify-between gap-8 py-gutter-xs border-b border-light-outline-variant/50 pb-gutter-md">
      <Link href="/" className="flex items-center gap-2 whitespace-nowrap shrink-0">
        <span className="font-headline text-headline-md text-light-on-surface whitespace-nowrap shrink-0">
          هاما کالا
        </span>
      </Link>

      <nav aria-label="ناوبری دسکتاپ" className="hidden md:flex items-center gap-gutter-xl">
        {NAV_ITEMS.map((item) => {
          const isActive = activeNav === item.key;
          return (
            <Link
              key={item.key}
              href={item.href}
              className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors ${
                isActive
                  ? 'text-light-primary border-b-2 border-honey pb-1'
                  : 'text-light-on-surface-variant hover:text-light-on-surface'
              }`}
            >
              {item.label}
            </Link>
          );
        })}
      </nav>

      <Link
        href="/cart"
        aria-label={`سبد خرید، ${countLabel} کالا`}
        className="relative inline-flex items-center justify-center gap-1.5 min-w-10 h-10 px-3 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 text-light-on-surface hover:border-honey transition-all active:scale-95 whitespace-nowrap shrink-0"
      >
        <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
        <span className="hidden md:inline font-label text-label-sm whitespace-nowrap">
          سبد خرید
        </span>
        <span className="min-w-4 h-4 px-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm flex items-center justify-center tabular-nums">
          {countLabel}
        </span>
      </Link>
    </header>
  );
}
