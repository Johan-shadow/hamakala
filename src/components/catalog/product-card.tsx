'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Check, Plus } from 'lucide-react';
import type { ProductSummary } from '@/lib/catalog/types';
import { formatNumber, formatToman } from '@/lib/format';
import { useAppDispatch } from '@/store/hooks';
import { addItem } from '@/store/cart-slice';

export function ProductCard({ product }: { product: ProductSummary }) {
  const dispatch = useAppDispatch();
  const [added, setAdded] = useState(false);
  const defaultOption = product.options.find((option) => option.isDefault) ?? product.options[0];
  const sorted = [...product.options].sort((a, b) => a.price - b.price);
  const lowest = sorted[0];
  const inStock = product.options.some((option) => option.stock > 0);

  async function handleAdd() {
    if (!defaultOption || defaultOption.stock < 1) return;
    const result = await dispatch(addItem({ optionId: defaultOption.id, quantity: 1 }));
    if (addItem.fulfilled.match(result)) {
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1600);
    }
  }

  return (
    <article className="card-sheet group flex flex-col">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3.2] w-full overflow-hidden bg-light-surface-container"
        aria-label={product.name}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, 280px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
        />
        {!inStock ? (
          <span className="absolute right-3 top-3 rounded-full bg-light-primary/90 px-2.5 py-1 font-label text-label-sm text-light-on-primary">
            ناموجود
          </span>
        ) : null}
      </Link>

      <div className="flex flex-1 flex-col gap-1.5 p-3.5">
        <span className="font-label text-label-sm text-light-secondary">{product.category.name}</span>
        <Link
          href={`/products/${product.slug}`}
          className="font-title text-title-md leading-snug text-light-on-surface transition-colors hover:text-light-secondary"
        >
          {product.name}
        </Link>
        <span className="font-body text-label-sm text-light-on-surface-variant">
          {defaultOption ? defaultOption.shortLabel : '—'}
        </span>

        <div className="mt-auto flex items-end justify-between gap-2 pt-2">
          <div className="flex flex-col">
            {sorted.length > 1 ? (
              <span className="font-label text-label-sm text-light-on-surface-variant">از</span>
            ) : null}
            <span className="font-title text-title-md tabular-nums text-light-on-surface">
              {lowest ? formatToman(lowest.price) : '—'}
            </span>
          </div>

          <button
            type="button"
            onClick={handleAdd}
            disabled={!inStock}
            aria-label={`افزودن ${product.name} به سبد خرید`}
            className={
              added
                ? 'inline-flex h-10 w-10 items-center justify-center rounded-full bg-success text-white transition-all'
                : 'inline-flex h-10 w-10 items-center justify-center rounded-full bg-light-primary text-light-on-primary transition-all hover:bg-light-primary-container active:scale-95 disabled:cursor-not-allowed disabled:opacity-40'
            }
          >
            {added ? <Check className="h-4.5 w-4.5" aria-hidden /> : <Plus className="h-4.5 w-4.5" aria-hidden />}
          </button>
        </div>
        {defaultOption && defaultOption.stock > 0 && defaultOption.stock <= 5 ? (
          <span className="font-label text-label-sm text-light-error">
            تنها {formatNumber(defaultOption.stock)} عدد باقی مانده
          </span>
        ) : null}
      </div>
    </article>
  );
}
