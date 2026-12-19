'use client';

import Image from 'next/image';
import { useState } from 'react';
import { ProductCard } from '@/components/catalog/product-card';
import { Icon } from '@/components/ui/icon';
import type { Category, ProductSummary } from '@/lib/catalog/types';
import { formatNumber } from '@/lib/format';

export function CategoryExplorer({
  categories,
  products,
  initialCategory,
}: {
  categories: Category[];
  products: ProductSummary[];
  initialCategory?: string;
}) {
  const initial = categories.some((category) => category.slug === initialCategory)
    ? (initialCategory as string)
    : 'all';
  const [active, setActive] = useState(initial);

  const activeCategory = categories.find((category) => category.slug === active);
  const visible =
    active === 'all' ? products : products.filter((product) => product.category.slug === active);

  function select(slug: string) {
    setActive(slug);
    const base = window.location.pathname;
    const url = slug === 'all' ? base : `${base}?category=${slug}`;
    window.history.replaceState(null, '', url);
  }

  const tabClass = (selected: boolean) =>
    selected
      ? 'inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-light-primary bg-light-primary py-1.5 pe-3 ps-1.5 font-label text-label-lg text-light-on-primary shadow-sm transition-all'
      : 'inline-flex min-h-11 shrink-0 items-center gap-1.5 rounded-full border border-light-outline-variant/60 bg-light-surface-container-lowest py-1.5 pe-3 ps-1.5 font-label text-label-lg text-light-on-surface transition-all hover:border-honey/70 hover:text-light-primary';

  return (
    <div className="flex flex-col gap-gutter-lg">
      <div
        className="no-scrollbar -mx-page-margin flex items-center gap-1.5 overflow-x-auto px-page-margin pb-1 md:mx-0 md:px-0"
        role="tablist"
        aria-label="انتخاب دسته‌بندی محصولات خوانسار"
      >
        <button
          type="button"
          role="tab"
          aria-selected={active === 'all'}
          aria-controls="category-products"
          onClick={() => select('all')}
          className={
            active === 'all'
              ? 'inline-flex min-h-11 shrink-0 items-center rounded-full border border-light-primary bg-light-primary px-3.5 font-label text-label-lg text-light-on-primary shadow-sm transition-all'
              : 'inline-flex min-h-11 shrink-0 items-center rounded-full border border-light-outline-variant/60 bg-light-surface-container-lowest px-3.5 font-label text-label-lg text-light-on-surface transition-all hover:border-honey/70 hover:text-light-primary'
          }
        >
          همه
        </button>
        {categories.map((category) => {
          const selected = active === category.slug;
          return (
            <button
              key={category.id}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-controls="category-products"
              onClick={() => select(category.slug)}
              className={tabClass(selected)}
            >
              <span className="relative block h-7 w-7 shrink-0 overflow-hidden rounded-full bg-light-surface-container-low ring-1 ring-light-outline-variant/50">
                <Image
                  src={category.image}
                  alt=""
                  fill
                  sizes="28px"
                  className="object-cover object-center"
                />
              </span>
              <span className="whitespace-nowrap">{category.name}</span>
            </button>
          );
        })}
      </div>

      <section
        id="category-products"
        role="tabpanel"
        aria-live="polite"
        className="flex flex-col gap-gutter-md"
      >
        <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-light-outline-variant/45 bg-light-surface-container-low/60 px-gutter-md py-3.5">
          <div className="flex flex-col gap-0.5">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              {activeCategory ? `محصولات ${activeCategory.name}` : 'همه محصولات خوانسار'}
            </h2>
            <p className="max-w-2xl font-body text-body-md leading-relaxed text-light-on-surface-variant">
              {activeCategory?.description ??
                'عسل طبیعی، نان خوانساری، مغزیجات و خشکبار اصیل خوانسار مستقیم از تولیدکنندگان.'}
            </p>
          </div>
          <span className="shrink-0 rounded-full border border-honey/35 bg-honey/10 px-3 py-1 font-label text-label-sm tabular-nums text-light-primary">
            {formatNumber(visible.length)} محصول
          </span>
        </div>

        {visible.length === 0 ? (
          <div className="flex flex-col items-center gap-2 rounded-[24px] border border-dashed border-light-outline-variant bg-light-surface-container-lowest px-6 py-14 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-light-surface-container-low text-light-on-surface-variant">
              <Icon name="inventory_2" className="text-[24px]" />
            </span>
            <p className="font-headline text-headline-md text-light-on-surface">
              محصولی در این دسته موجود نیست
            </p>
            <p className="font-body text-body-md text-light-on-surface-variant">
              به‌زودی محصولات تازه این دسته اضافه می‌شود. دسته دیگری را انتخاب کنید.
            </p>
            <button
              type="button"
              onClick={() => select('all')}
              className="mt-2 inline-flex min-h-11 items-center justify-center rounded-full bg-light-primary px-6 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-primary-container"
            >
              مشاهده همه محصولات
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-gutter-md md:grid-cols-3 lg:grid-cols-4">
            {visible.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
