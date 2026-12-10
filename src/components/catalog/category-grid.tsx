'use client';

import { useState } from 'react';
import { CategoryCard } from '@/components/catalog/category-card';
import type { Category } from '@/lib/catalog/types';

export function CategoryGrid({ categories }: { categories: Category[] }) {
  const [active, setActive] = useState('all');
  const visible =
    active === 'all' ? categories : categories.filter((category) => category.slug === active);

  const pill = (selected: boolean) =>
    selected
      ? 'inline-flex min-h-10 shrink-0 items-center justify-center rounded-full bg-light-primary px-gutter-md py-1.5 font-label text-label-lg text-light-on-primary transition-colors'
      : 'inline-flex min-h-10 shrink-0 items-center justify-center rounded-full border border-light-outline-variant/60 bg-light-surface-container-low px-gutter-md py-1.5 font-label text-label-lg text-light-on-surface-variant transition-colors hover:border-honey';

  return (
    <div className="flex flex-col gap-gutter-md">
      <div
        className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 md:flex-wrap md:gap-3 md:overflow-visible"
        role="tablist"
        aria-label="دسته‌بندی محصولات"
      >
        <button
          type="button"
          role="tab"
          aria-selected={active === 'all'}
          onClick={() => setActive('all')}
          className={pill(active === 'all')}
        >
          همه
        </button>
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            role="tab"
            aria-selected={active === category.slug}
            onClick={() => setActive(category.slug)}
            className={pill(active === category.slug)}
          >
            {category.name}
          </button>
        ))}
      </div>

      <section aria-label="لیست دسته‌بندی‌ها" className="grid grid-cols-2 gap-gutter-md md:grid-cols-4 md:gap-gutter-lg">
        {visible.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </section>
    </div>
  );
}
