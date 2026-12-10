'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Icon } from '@/components/ui/icon';
import type { ProductDetail } from '@/lib/catalog/types';
import { formatNumber, formatToman } from '@/lib/format';
import { useAppDispatch } from '@/store/hooks';
import { addItem } from '@/store/cart-slice';

export function ProductPurchase({ product }: { product: ProductDetail }) {
  const dispatch = useAppDispatch();
  const initial = product.options.find((option) => option.isDefault) ?? product.options[0];
  const [selectedId, setSelectedId] = useState(initial?.id ?? '');
  const [quantity, setQuantity] = useState(1);
  const [pending, setPending] = useState(false);
  const [added, setAdded] = useState(false);

  const selected = product.options.find((option) => option.id === selectedId) ?? initial;
  const maxQuantity = Math.min(20, selected?.stock ?? 0);
  const soldOut = !selected || selected.stock < 1;

  async function handleAdd() {
    if (!selected || soldOut) return;
    setPending(true);
    const result = await dispatch(addItem({ optionId: selected.id, quantity }));
    setPending(false);
    if (addItem.fulfilled.match(result)) {
      setAdded(true);
      window.setTimeout(() => setAdded(false), 4000);
    }
  }

  function chooseOption(id: string) {
    setSelectedId(id);
    setAdded(false);
    setQuantity((current) => {
      const option = product.options.find((entry) => entry.id === id);
      return option ? Math.min(current, Math.max(1, option.stock)) : 1;
    });
  }

  return (
    <div className="relative z-10 -mt-6 flex flex-col gap-gutter-lg rounded-t-3xl bg-light-surface-container-lowest px-page-margin pt-gutter-lg pb-10 md:mt-0 md:rounded-none md:p-gutter-xl">
      <div className="flex items-start justify-between gap-gutter-md">
        <div className="flex flex-col gap-1">
          <Link
            href={`/products?category=${product.category.slug}`}
            className="font-label text-label-sm text-light-secondary"
          >
            {product.category.name}
          </Link>
          <h1 className="font-headline text-headline-lg text-light-on-surface">{product.name}</h1>
        </div>
        <p className="shrink-0 font-headline text-headline-md tabular-nums text-light-primary">
          {selected ? formatToman(selected.price * quantity) : '—'}
        </p>
      </div>

      <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">
        {product.description}
      </p>

      {product.options.length > 1 ? (
        <div className="flex flex-col gap-2">
          <span className="font-label text-label-lg text-light-on-surface">انتخاب وزن</span>
          <div
            role="radiogroup"
            aria-label={`انتخاب وزن ${product.name}`}
            className="grid grid-cols-2 gap-2 rounded-full border border-light-outline-variant/60 bg-light-surface-container-low p-1"
          >
            {product.options.map((option) => {
              const isSelected = option.id === selected?.id;
              return (
                <button
                  key={option.id}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  disabled={option.stock < 1}
                  onClick={() => chooseOption(option.id)}
                  className={
                    isSelected
                      ? 'rounded-full bg-light-primary px-3 py-2.5 font-label text-label-lg text-light-on-primary transition-all'
                      : 'rounded-full px-3 py-2.5 font-label text-label-lg text-light-on-surface-variant transition-all hover:text-light-on-surface disabled:cursor-not-allowed disabled:opacity-40'
                  }
                >
                  {option.label}
                </button>
              );
            })}
          </div>
        </div>
      ) : null}

      <div className="grid grid-cols-2 gap-gutter-sm">
        <div className="flex flex-col gap-0.5 rounded-2xl border border-light-outline-variant/40 bg-light-surface-container-low/75 p-gutter-md">
          <span className="font-label text-label-sm text-light-on-surface-variant">وزن خالص</span>
          <span className="font-title text-title-md tabular-nums text-light-on-surface">
            {selected ? selected.shortLabel : '—'}
          </span>
        </div>
        <div className="flex flex-col gap-0.5 rounded-2xl border border-light-outline-variant/40 bg-light-surface-container-low/75 p-gutter-md">
          <span className="font-label text-label-sm text-light-on-surface-variant">نوع بسته‌بندی</span>
          <span className="font-title text-title-md text-light-on-surface">{product.packaging}</span>
        </div>
      </div>

      <div className="flex flex-col gap-gutter-md pt-gutter-xs">
        <div className="flex items-center justify-between">
          <span className="font-label text-label-lg text-light-on-surface">تعداد</span>
          <div
            role="group"
            aria-label="تعداد"
            className="inline-flex items-center gap-gutter-xs rounded-full border border-light-outline-variant/60 bg-light-surface-container-low p-1"
          >
            <button
              type="button"
              aria-label="کاهش تعداد"
              onClick={() => setQuantity((value) => Math.max(1, value - 1))}
              disabled={quantity <= 1 || soldOut}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-light-outline-variant/40 bg-light-surface-container-lowest text-light-on-surface transition-all hover:border-honey active:scale-95 disabled:opacity-35"
            >
              <Icon name="remove" className="text-[16px]" />
            </button>
            <span className="min-w-7 text-center font-label text-label-lg tabular-nums text-light-on-surface">
              {formatNumber(quantity)}
            </span>
            <button
              type="button"
              aria-label="افزایش تعداد"
              onClick={() => setQuantity((value) => Math.min(maxQuantity, value + 1))}
              disabled={quantity >= maxQuantity || soldOut}
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-light-outline-variant/40 bg-light-surface-container-lowest text-light-on-surface transition-all hover:border-honey active:scale-95 disabled:opacity-35"
            >
              <Icon name="add" className="text-[16px]" />
            </button>
          </div>
        </div>

        <button
          type="button"
          onClick={handleAdd}
          disabled={soldOut || pending}
          className="inline-flex min-h-14 w-full items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-xl py-gutter-sm font-label text-label-lg tabular-nums text-light-on-primary shadow-sm transition-all hover:bg-light-primary-container active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <Icon name="shopping_bag" className="text-[20px]" />
          <span>
            {soldOut
              ? 'ناموجود'
              : added
                ? 'به سبد خرید اضافه شد'
                : pending
                  ? 'در حال افزودن…'
                  : `افزودن به سبد خرید · ${selected ? formatToman(selected.price * quantity) : ''}`}
          </span>
        </button>

        {added ? (
          <Link
            href="/cart"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border border-success/30 bg-success/10 px-6 py-2.5 font-label text-label-lg text-success transition-colors hover:bg-success/15"
          >
            مشاهده سبد خرید و ادامه سفارش
          </Link>
        ) : null}
      </div>
    </div>
  );
}
