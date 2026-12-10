'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Plus, Check } from 'lucide-react';
import { Product, formatToman, getProductVariantDetails } from '@/lib/catalog';
import { useStore } from '@/context/StoreContext';
import { SafeImage } from '@/components/SafeImage';

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  const { addToCart } = useStore();
  const [selectedWeight, setSelectedWeight] = useState<'500g' | '1000g'>('500g');
  const [justAdded, setJustAdded] = useState(false);

  const details = getProductVariantDetails(product, selectedWeight);

  const handleQuickAdd = () => {
    addToCart(product.id, product.weighted ? selectedWeight : undefined, 1);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1400);
  };

  return (
    <article className="group rounded-[24px] rounded-tl-[10px] overflow-hidden bg-light-surface-container-lowest ring-1 ring-light-outline-variant/55 shadow-xs hover:ring-honey/75 hover:shadow-md transition-all flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="relative w-full aspect-[4/3.2] overflow-hidden bg-light-surface-container-low block"
      >
        <SafeImage
          src={product.image}
          alt={product.name}
          sizes="(max-width: 768px) 50vw, 25vw"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <div
          className="absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-light-on-surface/10 to-transparent pointer-events-none"
          aria-hidden="true"
        />
      </Link>

      <div className="relative z-10 -mt-3.5 flex-1 rounded-t-[20px] bg-light-surface-container-lowest px-3 pt-3 pb-3 flex flex-col justify-between gap-2">
        <div className="flex flex-col gap-1.5">
          <Link
            href={`/products/${product.slug}`}
            className="font-title text-title-md text-light-on-surface hover:text-light-primary leading-snug"
          >
            {product.name}
          </Link>

          {product.weighted && product.weights ? (
            <div
              className="grid grid-cols-2 gap-1 rounded-full bg-light-surface-container-low/80 ring-1 ring-light-outline-variant/45 p-0.5"
              role="group"
              aria-label={`انتخاب وزن ${product.name}`}
            >
              {product.weights.map((option) => {
                const isSelected = selectedWeight === option.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedWeight(option.id)}
                    className={`py-1 rounded-full font-label text-label-sm transition-colors cursor-pointer whitespace-nowrap ${
                      isSelected
                        ? 'bg-light-primary text-light-on-primary'
                        : 'text-light-on-surface-variant hover:text-light-on-surface'
                    }`}
                  >
                    {option.shortLabel}
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="inline-flex w-fit py-0.5 font-label text-label-sm text-light-on-surface-variant">
              {product.fixedPackLabel}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-1 pt-1.5 border-t border-light-outline-variant/30">
          <span className="font-body text-body-md text-light-on-surface tabular-nums">
            {formatToman(details.unitPrice)}
          </span>
          <button
            type="button"
            onClick={handleQuickAdd}
            aria-label={`افزودن ${product.name} به سبد خرید`}
            className={`w-8 h-8 shrink-0 rounded-full inline-flex items-center justify-center transition-colors cursor-pointer ${
              justAdded
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-surface-container-low ring-1 ring-light-outline-variant/60 text-light-on-surface hover:bg-light-primary hover:text-light-on-primary hover:ring-light-primary'
            }`}
          >
            {justAdded ? (
              <Check className="w-4 h-4" aria-hidden="true" />
            ) : (
              <Plus className="w-4 h-4" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
