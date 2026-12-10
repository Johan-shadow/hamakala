'use client';

import React from 'react';
import Link from 'next/link';
import { useSearchParams } from 'next/navigation';
import { CATEGORIES, PRODUCTS, toPersianDigits } from '@/lib/catalog';
import { SiteHeader } from '@/components/SiteHeader';
import { ProductCard } from '@/components/ProductCard';
import { MobileNav } from '@/components/MobileNav';
import { SiteFooter } from '@/components/SiteFooter';

export function ProductsClient() {
  const searchParams = useSearchParams();
  const categoryParam = searchParams.get('category');

  const activeCategory = CATEGORIES.find((c) => c.id === categoryParam);
  const filteredProducts = activeCategory
    ? PRODUCTS.filter((p) => p.categoryId === activeCategory.id)
    : PRODUCTS;

  return (
    <>
      <div className="w-full max-w-md md:max-w-3xl lg:max-w-5xl mx-auto min-h-screen flex flex-col justify-between bg-light-surface-container-lowest md:my-6 md:rounded-3xl md:overflow-hidden md:shadow-sm md:border md:border-light-outline-variant/50">
        <div className="px-page-margin pt-gutter-md pb-12 flex flex-col gap-gutter-lg">
          <SiteHeader activeNav="products" variant="minimal" />

          <main className="flex flex-col gap-gutter-lg">
            <div className="flex items-baseline justify-between gap-4">
              <div className="flex items-baseline gap-3">
                <h1 className="font-headline text-headline-lg text-light-on-surface">
                  {activeCategory ? activeCategory.name : 'محصولات'}
                </h1>
                {activeCategory && (
                  <Link
                    href="/products"
                    className="font-label text-label-sm text-light-secondary hover:text-light-primary underline underline-offset-4 whitespace-nowrap"
                  >
                    مشاهده همه
                  </Link>
                )}
              </div>
              <span className="font-body text-body-md text-light-on-surface-variant tabular-nums">
                {toPersianDigits(filteredProducts.length)} محصول
              </span>
            </div>

            <section
              aria-label="فهرست محصولات"
              className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md"
            >
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </section>
          </main>
        </div>

        <SiteFooter />
      </div>

      <MobileNav activeNav="products" />
    </>
  );
}
