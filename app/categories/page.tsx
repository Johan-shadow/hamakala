'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { CATEGORIES, CategoryId } from '@/lib/catalog';
import { SiteHeader } from '@/components/SiteHeader';
import { MobileNav } from '@/components/MobileNav';
import { SafeImage } from '@/components/SafeImage';
import { SiteFooter } from '@/components/SiteFooter';

export default function CategoriesPage() {
  const [selectedCat, setSelectedCat] = useState<'all' | CategoryId>('all');

  const visibleCategories =
    selectedCat === 'all'
      ? CATEGORIES
      : CATEGORIES.filter((c) => c.id === selectedCat);

  return (
    <>
      <div className="w-full max-w-md md:max-w-3xl lg:max-w-5xl mx-auto min-h-screen flex flex-col justify-between bg-light-surface-container-lowest md:my-6 md:rounded-3xl md:overflow-hidden md:shadow-sm md:border md:border-light-outline-variant/50">
        <div className="px-page-margin pt-gutter-md pb-12 flex flex-col gap-gutter-lg">
          <SiteHeader activeNav="categories" variant="minimal" />

          <main className="flex flex-col gap-gutter-md">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              دسته‌بندی‌ها
            </h1>

            {/* Category Filter Tabs */}
            <div
              className="flex items-center gap-2 overflow-x-auto pb-1"
              role="tablist"
              aria-label="دسته‌بندی محصولات"
            >
              <button
                type="button"
                role="tab"
                aria-selected={selectedCat === 'all'}
                onClick={() => setSelectedCat('all')}
                className={`shrink-0 inline-flex items-center justify-center min-h-10 px-gutter-md py-1.5 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  selectedCat === 'all'
                    ? 'bg-light-primary text-light-on-primary'
                    : 'bg-light-surface-container-low border border-light-outline-variant/60 text-light-on-surface-variant hover:border-honey'
                }`}
              >
                <span className="font-label text-label-lg">همه</span>
              </button>

              {CATEGORIES.map((category) => {
                const isSelected = selectedCat === category.id;
                return (
                  <button
                    key={category.id}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => setSelectedCat(category.id)}
                    className={`shrink-0 inline-flex items-center justify-center min-h-10 px-gutter-md py-1.5 rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container-low border border-light-outline-variant/60 text-light-on-surface-variant hover:border-honey'
                    }`}
                  >
                    <span className="font-label text-label-lg">{category.name}</span>
                  </button>
                );
              })}
            </div>

            {/* 2x2 / 4-col Image Category Grid */}
            <section
              aria-label="لیست دسته‌بندی‌ها"
              className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md"
            >
              {visibleCategories.map((category) => (
                <Link
                  key={category.id}
                  href={`/products?category=${category.id}`}
                  className="group rounded-[22px] rounded-tl-[10px] overflow-hidden bg-light-surface-container-lowest ring-1 ring-light-outline-variant/55 shadow-xs hover:ring-honey/75 hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-light-surface-container-low">
                    <SafeImage
                      src={category.image}
                      alt={category.name}
                      sizes="(max-width: 768px) 50vw, 25vw"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-light-on-surface/10 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="relative z-10 -mt-3 flex-1 rounded-t-[18px] bg-light-surface-container-lowest px-3 pt-2.5 pb-3 flex flex-col gap-1.5">
                    <span
                      className="w-5 h-0.5 rounded-full bg-honey/45 group-hover:w-7 group-hover:bg-honey transition-all"
                      aria-hidden="true"
                    />
                    <div className="flex items-center justify-between gap-1">
                      <h2 className="font-title text-title-md text-light-on-surface group-hover:text-light-primary transition-colors">
                        {category.name}
                      </h2>
                      <ArrowLeft
                        className="w-[18px] h-[18px] text-light-on-surface-variant group-hover:text-light-primary transition-colors shrink-0"
                        aria-hidden="true"
                      />
                    </div>
                  </div>
                </Link>
              ))}
            </section>
          </main>
        </div>

        <SiteFooter />
      </div>

      <MobileNav activeNav="categories" />
    </>
  );
}
