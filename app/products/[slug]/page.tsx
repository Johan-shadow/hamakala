'use client';

import React, { use, useState } from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import {
  ArrowRight,
  ShoppingBag,
  Minus,
  Plus,
  Check,
  ArrowLeft,
} from 'lucide-react';
import {
  getProductBySlug,
  getProductVariantDetails,
  formatToman,
  toPersianDigits,
} from '@/lib/catalog';
import { useStore } from '@/context/StoreContext';
import { SafeImage } from '@/components/SafeImage';

export default function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = use(params);
  const product = getProductBySlug(slug);

  if (!product) {
    notFound();
  }

  return <ProductDetailContent productId={product.id} slug={product.slug} />;
}

function ProductDetailContent({
  productId,
  slug,
}: {
  productId: string;
  slug: string;
}) {
  const product = getProductBySlug(slug)!;
  const { totalItems, addToCart } = useStore();

  const [thumbIdx, setThumbIdx] = useState(0);
  const [selectedWeight, setSelectedWeight] = useState<'500g' | '1000g'>('500g');
  const [qty, setQty] = useState(1);
  const [addedFeedback, setAddedFeedback] = useState(false);

  const variant = getProductVariantDetails(product, selectedWeight);
  const lineTotal = variant.unitPrice * qty;

  const handleAdd = () => {
    addToCart(productId, product.weighted ? selectedWeight : undefined, qty);
    setAddedFeedback(true);
    setTimeout(() => setAddedFeedback(false), 2000);
  };

  return (
    <div className="w-full max-w-md md:max-w-4xl lg:max-w-5xl mx-auto min-h-screen flex flex-col bg-light-surface-container-lowest md:my-6 md:rounded-3xl md:overflow-hidden md:shadow-sm md:border md:border-light-outline-variant/50">
      <div className="grid grid-cols-1 md:grid-cols-12 items-stretch flex-1">
        {/* Clean Large Image Stage */}
        <div className="md:col-span-6 relative bg-light-surface-container-low min-h-[360px] md:min-h-[540px]">
          <header className="absolute top-0 inset-x-0 z-10 flex items-center justify-between px-page-margin pt-gutter-md">
            <Link
              href="/products"
              aria-label="بازگشت به محصولات"
              className="inline-flex items-center justify-center w-10 h-10 rounded-full bg-light-surface-container-lowest/90 backdrop-blur-sm border border-light-outline-variant/50 text-light-on-surface hover:border-honey shadow-sm transition-all active:scale-95"
            >
              <ArrowRight className="w-5 h-5" aria-hidden="true" />
            </Link>

            <Link
              href="/cart"
              aria-label={`سبد خرید، ${toPersianDigits(totalItems)} کالا`}
              className="relative inline-flex items-center justify-center gap-1.5 min-w-10 h-10 px-3 rounded-full bg-light-surface-container-lowest/85 backdrop-blur-sm border border-light-outline-variant/50 text-light-on-surface hover:border-honey shadow-sm transition-all active:scale-95"
            >
              <ShoppingBag className="w-[18px] h-[18px]" aria-hidden="true" />
              <span className="min-w-4 h-4 px-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm flex items-center justify-center tabular-nums">
                {toPersianDigits(totalItems)}
              </span>
            </Link>
          </header>

          <div className="relative w-full h-full aspect-square md:aspect-auto overflow-hidden">
            <SafeImage
              src={product.gallery[thumbIdx] ?? product.image}
              alt={product.name}
              priority
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover transition-opacity duration-300"
            />
          </div>

          {/* Floating Thumbnail Switcher */}
          {product.gallery.length > 1 && (
            <div className="absolute bottom-10 md:bottom-4 right-page-margin flex items-center gap-2 z-10">
              {product.gallery.map((imgSrc, idx) => {
                const isSelected = idx === thumbIdx;
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setThumbIdx(idx)}
                    aria-label={`نمای ${toPersianDigits(idx + 1)}`}
                    className={`relative w-12 h-12 rounded-xl overflow-hidden bg-light-surface-container-lowest shadow-sm transition-all cursor-pointer ${
                      isSelected
                        ? 'border-2 border-light-primary opacity-100'
                        : 'border border-light-outline-variant opacity-80 hover:opacity-100'
                    }`}
                  >
                    <SafeImage
                      src={imgSrc}
                      alt={`${product.name} نمای ${toPersianDigits(idx + 1)}`}
                      sizes="48px"
                      className="object-cover"
                    />
                  </button>
                );
              })}
            </div>
          )}
        </div>

        {/* Overlapping Clean White Detail Sheet */}
        <main className="md:col-span-6 relative z-10 -mt-6 md:mt-0 rounded-t-3xl md:rounded-none bg-light-surface-container-lowest px-page-margin pt-gutter-lg pb-10 md:p-gutter-xl flex flex-col justify-between gap-gutter-lg">
          <div className="flex flex-col gap-gutter-lg">
            <div className="flex items-start justify-between gap-gutter-md">
              <div className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-light-secondary">
                  {product.categoryName}
                </span>
                <h1 className="font-headline text-headline-lg text-light-on-surface">
                  {product.name}
                </h1>
              </div>
              <p className="font-headline text-headline-md text-light-primary tabular-nums whitespace-nowrap">
                {formatToman(variant.unitPrice)}
              </p>
            </div>

            <p className="font-body text-body-md text-light-on-surface-variant leading-relaxed">
              {product.description}
            </p>

            {/* Weight Selector (500g / 1kg) */}
            {product.weighted && product.weights && (
              <div className="flex flex-col gap-2">
                <span className="font-label text-label-lg text-light-on-surface">
                  انتخاب وزن
                </span>
                <div
                  role="radiogroup"
                  aria-label={`انتخاب وزن ${product.name}`}
                  className="grid grid-cols-2 gap-2 rounded-full bg-light-surface-container-low border border-light-outline-variant/60 p-1"
                >
                  {product.weights.map((option) => {
                    const isSelected = selectedWeight === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => setSelectedWeight(option.id)}
                        className={`py-2.5 px-3 rounded-full font-label text-label-lg transition-all cursor-pointer whitespace-nowrap ${
                          isSelected
                            ? 'bg-light-primary text-light-on-primary'
                            : 'text-light-on-surface-variant hover:text-light-on-surface'
                        }`}
                      >
                        {option.fullLabel}
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Clean 2-Column Spec Boxes */}
            <div className="grid grid-cols-2 gap-gutter-sm">
              <div className="rounded-2xl bg-light-surface-container-low/75 border border-light-outline-variant/40 p-gutter-md flex flex-col gap-0.5">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  وزن خالص
                </span>
                <span className="font-title text-title-md text-light-on-surface tabular-nums">
                  {variant.shortWeightLabel}
                </span>
              </div>
              <div className="rounded-2xl bg-light-surface-container-low/75 border border-light-outline-variant/40 p-gutter-md flex flex-col gap-0.5">
                <span className="font-label text-label-sm text-light-on-surface-variant">
                  نوع بسته‌بندی
                </span>
                <span className="font-title text-title-md text-light-on-surface">
                  {product.packaging}
                </span>
              </div>
            </div>
          </div>

          {/* Quantity & Primary CTA */}
          <div className="flex flex-col gap-gutter-md pt-gutter-xs">
            <div className="flex items-center justify-between">
              <span className="font-label text-label-lg text-light-on-surface">
                تعداد
              </span>
              <div
                role="group"
                aria-label="تعداد"
                className="inline-flex items-center gap-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant/60 p-1"
              >
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="کاهش تعداد"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/40 text-light-on-surface hover:border-honey transition-all active:scale-95 cursor-pointer"
                >
                  <Minus className="w-4 h-4" aria-hidden="true" />
                </button>
                <span className="font-label text-label-lg text-light-on-surface min-w-7 text-center tabular-nums">
                  {toPersianDigits(qty)}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="افزایش تعداد"
                  className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest border border-light-outline-variant/40 text-light-on-surface hover:border-honey transition-all active:scale-95 cursor-pointer"
                >
                  <Plus className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="w-full inline-flex items-center justify-center gap-gutter-sm min-h-14 px-gutter-xl py-gutter-sm rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-all active:scale-[0.99] shadow-sm cursor-pointer"
            >
              {addedFeedback ? (
                <>
                  <Check className="w-5 h-5" aria-hidden="true" />
                  <span className="font-label text-label-lg">
                    به سبد خرید اضافه شد
                  </span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-5 h-5" aria-hidden="true" />
                  <span className="font-label text-label-lg tabular-nums">
                    افزودن به سبد خرید · {formatToman(lineTotal)}
                  </span>
                </>
              )}
            </button>

            {addedFeedback && (
              <Link
                href="/cart"
                className="inline-flex items-center justify-center gap-1.5 font-label text-label-lg text-light-secondary hover:text-light-primary transition-colors"
              >
                <span>مشاهده سبد خرید و تکمیل سفارش</span>
                <ArrowLeft className="w-4 h-4" aria-hidden="true" />
              </Link>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}
