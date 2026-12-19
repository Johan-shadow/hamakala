'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/ui/icon';
import { formatNumber } from '@/lib/format';
import { useHydrated } from '@/lib/use-hydrated';
import { useAppSelector } from '@/store/hooks';

export function ProductGallery({
  gallery,
  name,
}: {
  gallery: string[];
  name: string;
}) {
  const images = gallery.length > 0 ? gallery : [];
  const [activeIndex, setActiveIndex] = useState(0);
  const hydrated = useHydrated();
  const cartCount = useAppSelector((state) => state.cart.data.itemCount);
  const count = hydrated ? cartCount : 0;

  if (images.length === 0) {
    return <div className="aspect-square w-full bg-light-surface-container" />;
  }

  const active = images[Math.min(activeIndex, images.length - 1)];

  return (
    <div className="relative bg-light-surface-container-low md:flex md:gap-gutter-md md:bg-transparent">
      <header className="absolute inset-x-0 top-0 z-10 flex items-center justify-between px-page-margin pt-gutter-md md:hidden">
        <Link
          href="/products"
          aria-label="بازگشت به محصولات"
          className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant/50 bg-light-surface-container-lowest/90 text-light-on-surface shadow-sm backdrop-blur-sm transition-all hover:border-honey active:scale-95"
        >
          <Icon name="arrow_forward" className="text-[20px]" />
        </Link>

        <Link
          href="/cart"
          aria-label={`سبد خرید، ${formatNumber(count)} کالا`}
          className="relative inline-flex h-10 min-w-10 items-center justify-center gap-1.5 rounded-full border border-light-outline-variant/50 bg-light-surface-container-lowest/85 px-3 text-light-on-surface shadow-sm backdrop-blur-sm transition-all hover:border-honey active:scale-95"
        >
          <Icon name="shopping_bag" className="text-[20px]" />
          <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-light-primary px-1 font-label text-label-sm tabular-nums text-light-on-primary">
            {formatNumber(count)}
          </span>
        </Link>
      </header>

      {images.length > 1 ? (
        <div id="thumb-list" className="hidden shrink-0 flex-col gap-3 md:flex">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`تصویر ${index + 1} محصول`}
              aria-pressed={index === activeIndex}
              className={
                index === activeIndex
                  ? 'h-20 w-20 overflow-hidden rounded-2xl border-2 border-light-primary bg-light-surface-container-lowest shadow-sm transition-all'
                  : 'h-20 w-20 overflow-hidden rounded-2xl border border-light-outline-variant bg-light-surface-container-lowest opacity-80 shadow-sm transition-all hover:opacity-100'
              }
            >
              <Image src={image} alt="" width={80} height={80} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}

      <div className="relative aspect-square w-full overflow-hidden bg-light-surface-container-low md:flex-1 md:rounded-3xl md:border md:border-light-outline-variant/40">
        <Image
          src={active}
          alt={name}
          fill
          priority
          sizes="(max-width: 768px) 100vw, 640px"
          className="object-cover transition-opacity duration-300"
        />
      </div>

      {images.length > 1 ? (
        <div className="absolute bottom-10 right-page-margin z-10 flex items-center gap-2 md:hidden">
          {images.map((image, index) => (
            <button
              key={`${image}-mobile-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              aria-label={`نمای ${index + 1}`}
              aria-pressed={index === activeIndex}
              className={
                index === activeIndex
                  ? 'h-12 w-12 overflow-hidden rounded-xl border-2 border-light-primary bg-light-surface-container-lowest shadow-sm transition-all'
                  : 'h-12 w-12 overflow-hidden rounded-xl border border-light-outline-variant bg-light-surface-container-lowest/90 opacity-80 shadow-sm transition-all hover:opacity-100'
              }
            >
              <Image src={image} alt="" width={48} height={48} className="h-full w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
