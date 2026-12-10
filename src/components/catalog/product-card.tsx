'use client';

import Image from 'next/image';
import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/ui/icon';
import type { ProductSummary } from '@/lib/catalog/types';
import { formatNumber, formatToman } from '@/lib/format';
import { useAppDispatch } from '@/store/hooks';
import { addItem } from '@/store/cart-slice';

function weightLabel(grams: number) {
  return grams <= 500 ? 'نیم کیلو' : 'یک کیلو';
}

export function ProductCard({ product }: { product: ProductSummary }) {
  const dispatch = useAppDispatch();
  const initial = product.options.find((option) => option.isDefault) ?? product.options[0];
  const [selectedId, setSelectedId] = useState(initial?.id ?? '');
  const [added, setAdded] = useState(false);
  const [pending, setPending] = useState(false);
  const selected = product.options.find((option) => option.id === selectedId) ?? initial;
  const inStock = product.options.some((option) => option.stock > 0);

  async function handleAdd() {
    if (!selected || selected.stock < 1 || pending) return;
    setPending(true);
    const result = await dispatch(addItem({ optionId: selected.id, quantity: 1 }));
    setPending(false);
    if (addItem.fulfilled.match(result)) {
      setAdded(true);
      window.setTimeout(() => setAdded(false), 1600);
    }
  }

  return (
    <article className="group flex flex-col overflow-hidden rounded-[24px] rounded-tl-[10px] bg-light-surface-container-lowest shadow-xs ring-1 ring-light-outline-variant/55 transition-all hover:shadow-md hover:ring-honey/75">
      <Link
        href={`/products/${product.slug}`}
        className="relative block aspect-[4/3.2] w-full overflow-hidden bg-light-surface-container-low"
        aria-label={product.name}
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 280px"
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span
          className="pointer-events-none absolute inset-x-0 bottom-0 h-6 bg-gradient-to-t from-light-on-surface/10 to-transparent"
          aria-hidden
        />
        {!inStock ? (
          <span className="absolute right-3 top-3 rounded-full bg-light-primary/90 px-2.5 py-1 font-label text-label-sm text-light-on-primary">
            ناموجود
          </span>
        ) : null}
      </Link>

      <div className="relative z-10 -mt-3.5 flex flex-1 flex-col justify-between gap-2 rounded-t-[20px] bg-light-surface-container-lowest px-3 pt-3 pb-3 md:px-3.5 md:pb-3.5">
        <div className="flex flex-col gap-1.5">
          <Link
            href={`/products/${product.slug}`}
            className="font-title text-title-md leading-snug text-light-on-surface transition-colors hover:text-light-primary"
          >
            {product.name}
          </Link>

          {product.options.length > 1 ? (
            <div
              className="grid grid-cols-2 gap-1 rounded-full bg-light-surface-container-low/80 p-0.5 ring-1 ring-light-outline-variant/45"
              role="group"
              aria-label={`انتخاب وزن ${product.name}`}
            >
              {product.options.map((option) => {
                const isSelected = option.id === selected?.id;
                return (
                  <button
                    key={option.id}
                    type="button"
                    onClick={() => setSelectedId(option.id)}
                    disabled={option.stock < 1}
                    aria-pressed={isSelected}
                    className={
                      isSelected
                        ? 'rounded-full bg-light-primary py-1 font-label text-label-sm text-light-on-primary transition-colors'
                        : 'rounded-full py-1 font-label text-label-sm text-light-on-surface-variant transition-colors hover:text-light-on-surface disabled:cursor-not-allowed disabled:opacity-40'
                    }
                  >
                    {weightLabel(option.grams)}
                  </button>
                );
              })}
            </div>
          ) : (
            <span className="inline-flex w-fit rounded-full bg-light-surface-container-low/80 px-2.5 py-0.5 font-label text-label-sm text-light-on-surface-variant ring-1 ring-light-outline-variant/40">
              {selected?.label ?? product.packaging}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-1 border-t border-light-outline-variant/30 pt-1.5">
          <span className="font-body text-body-md tabular-nums text-light-on-surface">
            {selected ? formatToman(selected.price) : '—'}
          </span>
          <button
            type="button"
            onClick={handleAdd}
            disabled={!selected || selected.stock < 1 || pending}
            aria-label={`افزودن ${product.name} به سبد خرید`}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-light-surface-container-low text-light-on-surface ring-1 ring-light-outline-variant/60 transition-colors hover:bg-light-primary hover:text-light-on-primary hover:ring-light-primary disabled:cursor-not-allowed disabled:opacity-40"
          >
            <Icon name={added ? 'check' : 'add'} className="text-[16px]" />
          </button>
        </div>

        {selected && selected.stock > 0 && selected.stock <= 5 ? (
          <span className="font-label text-label-sm text-light-error">
            تنها {formatNumber(selected.stock)} عدد باقی مانده
          </span>
        ) : null}
      </div>
    </article>
  );
}
