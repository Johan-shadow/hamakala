'use client';

import Link from 'next/link';
import { useState } from 'react';
import { Check, Minus, Plus, ShoppingBag } from 'lucide-react';
import type { WeightOption } from '@/lib/catalog/types';
import { formatNumber, formatToman } from '@/lib/format';
import { useAppDispatch } from '@/store/hooks';
import { addItem } from '@/store/cart-slice';

export function ProductPurchase({ options }: { options: WeightOption[] }) {
  const dispatch = useAppDispatch();
  const initial = options.find((option) => option.isDefault) ?? options[0];
  const [selectedId, setSelectedId] = useState(initial?.id ?? '');
  const [quantity, setQuantity] = useState(1);
  const [pending, setPending] = useState(false);
  const [added, setAdded] = useState(false);

  const selected = options.find((option) => option.id === selectedId) ?? initial;
  const maxQuantity = Math.min(20, selected?.stock ?? 0);
  const soldOut = !selected || selected.stock < 1;

  async function handleAdd() {
    if (!selected) return;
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
      const option = options.find((entry) => entry.id === id);
      return option ? Math.min(current, Math.max(1, option.stock)) : 1;
    });
  }

  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2">
        <span className="font-label text-label-lg text-light-on-surface">انتخاب وزن</span>
        <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="وزن محصول">
          {options.map((option) => {
            const isSelected = option.id === selected?.id;
            const disabled = option.stock < 1;
            return (
              <button
                key={option.id}
                type="button"
                role="radio"
                aria-checked={isSelected}
                disabled={disabled}
                onClick={() => chooseOption(option.id)}
                className={
                  isSelected
                    ? 'flex min-w-32 flex-col items-start gap-0.5 rounded-2xl border border-honey bg-light-secondary-container px-4 py-2.5 text-right transition-all'
                    : 'flex min-w-32 flex-col items-start gap-0.5 rounded-2xl border border-light-outline-variant/70 bg-light-surface-container-lowest px-4 py-2.5 text-right transition-all hover:border-honey/70 disabled:cursor-not-allowed disabled:opacity-40'
                }
              >
                <span className="font-label text-label-lg text-light-on-surface">{option.label}</span>
                <span className="font-body text-label-sm tabular-nums text-light-on-surface-variant">
                  {formatToman(option.price)}
                </span>
                {disabled ? (
                  <span className="font-label text-label-sm text-light-error">ناموجود</span>
                ) : null}
              </button>
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 rounded-2xl border border-light-outline-variant/60 bg-light-surface-container-low px-4 py-3">
        <div className="flex flex-col">
          <span className="font-label text-label-sm text-light-on-surface-variant">تعداد</span>
          <span className="font-body text-label-sm text-light-on-surface-variant">
            {selected ? `موجود: ${formatNumber(selected.stock)} عدد` : 'ناموجود'}
          </span>
        </div>
        <div className="flex items-center gap-1 rounded-full border border-light-outline-variant/70 bg-light-surface-container-lowest p-1">
          <button
            type="button"
            aria-label="کاهش تعداد"
            onClick={() => setQuantity((value) => Math.max(1, value - 1))}
            disabled={quantity <= 1 || soldOut}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-light-on-surface transition-colors hover:bg-light-surface-container disabled:opacity-35"
          >
            <Minus className="h-4 w-4" aria-hidden />
          </button>
          <span className="min-w-8 text-center font-title text-title-md tabular-nums text-light-on-surface">
            {formatNumber(quantity)}
          </span>
          <button
            type="button"
            aria-label="افزایش تعداد"
            onClick={() => setQuantity((value) => Math.min(maxQuantity, value + 1))}
            disabled={quantity >= maxQuantity || soldOut}
            className="inline-flex h-8 w-8 items-center justify-center rounded-full text-light-on-surface transition-colors hover:bg-light-surface-container disabled:opacity-35"
          >
            <Plus className="h-4 w-4" aria-hidden />
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <button
          type="button"
          onClick={handleAdd}
          disabled={soldOut || pending}
          className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-3 font-label text-label-lg text-light-on-primary transition-all hover:bg-light-primary-container active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-45"
        >
          {added ? <Check className="h-5 w-5" aria-hidden /> : <ShoppingBag className="h-5 w-5" aria-hidden />}
          {soldOut ? 'ناموجود' : added ? 'به سبد اضافه شد' : pending ? 'در حال افزودن…' : 'افزودن به سبد خرید'}
        </button>
        <div className="flex flex-col items-center rounded-2xl bg-light-surface-container-low px-5 py-2">
          <span className="font-label text-label-sm text-light-on-surface-variant">جمع</span>
          <span className="font-title text-title-md tabular-nums text-light-on-surface">
            {selected ? formatToman(selected.price * quantity) : '—'}
          </span>
        </div>
      </div>

      {added ? (
        <Link
          href="/cart"
          className="rounded-2xl border border-success/30 bg-success/10 px-4 py-3 text-center font-label text-label-lg text-success transition-colors hover:bg-success/15"
        >
          مشاهده سبد خرید و ادامه سفارش
        </Link>
      ) : null}
    </div>
  );
}
