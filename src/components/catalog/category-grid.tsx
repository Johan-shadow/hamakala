'use client';

import { useState } from 'react';
import { CategoryCard } from '@/components/catalog/category-card';
import { Icon } from '@/components/ui/icon';
import type { Category } from '@/lib/catalog/types';

const pills = [
  { key: 'all', label: 'همه' },
  { key: 'honey', label: 'عسل' },
  { key: 'bread', label: 'نان خوانساری' },
  { key: 'walnuts', label: 'مغز گردو' },
  { key: 'almonds', label: 'مغز بادام' },
  { key: 'raisins', label: 'کشمش' },
  { key: 'dried-fruit', label: 'آلو و برگه' },
  { key: 'nuts', label: 'آجیل' },
];

const groupBySlug: Record<string, string> = {
  honey: 'honey',
  bread: 'bread',
  walnut: 'walnuts',
  almond: 'almonds',
  raisins: 'raisins',
  plum: 'dried-fruit',
  apricot: 'dried-fruit',
  nuts: 'nuts',
};

const unavailableCategories = [
  { name: 'مویز', group: 'raisins', icon: 'spa' },
  { name: 'سبزیجات خشک', group: 'dried-fruit', icon: 'eco' },
];

export function CategoryGrid({ categories }: { categories: Category[] }) {
  const [active, setActive] = useState('all');

  const visible = categories.filter(
    (category) => active === 'all' || (groupBySlug[category.slug] ?? category.slug) === active
  );
  const unavailableVisible = unavailableCategories.filter(
    (category) => active === 'all' || category.group === active
  );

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
        {pills.map((entry) => (
          <button
            key={entry.key}
            type="button"
            role="tab"
            aria-selected={active === entry.key}
            onClick={() => setActive(entry.key)}
            className={pill(active === entry.key)}
          >
            {entry.label}
          </button>
        ))}
      </div>

      <section
        aria-label="لیست دسته‌بندی‌ها"
        className="grid grid-cols-2 gap-gutter-md md:grid-cols-5"
      >
        {visible.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
        {unavailableVisible.map((category) => (
          <div
            key={category.name}
            className="flex flex-col overflow-hidden rounded-[22px] rounded-tl-[10px] bg-light-surface-container-lowest opacity-75 ring-1 ring-light-outline-variant/55"
          >
            <div className="relative flex aspect-square w-full items-center justify-center overflow-hidden bg-light-surface-container-low">
              <Icon name={category.icon} className="text-[40px] text-light-outline" />
              <span className="absolute right-2.5 top-2.5 rounded-full bg-light-surface-container-highest px-2.5 py-0.5 font-label text-label-sm text-light-on-surface-variant">
                ناموجود
              </span>
            </div>
            <div className="relative z-10 -mt-3 flex flex-1 flex-col gap-1.5 rounded-t-[18px] bg-light-surface-container-lowest px-3.5 pb-3 pt-2.5">
              <span className="h-0.5 w-5 rounded-full bg-light-outline-variant" aria-hidden />
              <div className="flex items-center justify-between gap-1">
                <h2 className="font-title text-title-md text-light-on-surface-variant">
                  {category.name}
                </h2>
                <span className="font-label text-label-sm text-light-outline">موجود نیست</span>
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
