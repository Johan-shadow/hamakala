'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/ui/icon';
import { Logo, mainLinks } from '@/components/layout/brand';
import { changeItemQuantity, clearCartError, removeItem } from '@/store/cart-slice';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import type { CartDTO } from '@/lib/cart/types';
import { formatNumber, formatToman } from '@/lib/format';
import { useHydrated } from '@/lib/use-hydrated';

function optionText(label: string) {
  return label.includes('گرم') ? `وزن: ${label}` : label;
}

function CartError({ message }: { message: string | null }) {
  const dispatch = useAppDispatch();
  if (!message) return null;
  return (
    <div
      role="alert"
      className="flex items-center justify-between gap-2 rounded-2xl border border-light-error/30 bg-light-error-container px-4 py-2.5 font-body text-label-sm text-light-on-error-container"
    >
      <span>{message}</span>
      <button
        type="button"
        aria-label="بستن پیام"
        onClick={() => dispatch(clearCartError())}
        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full hover:bg-light-error/10"
      >
        <Icon name="close" className="text-[15px]" />
      </button>
    </div>
  );
}

function QuantityStepper({
  item,
  busy,
  compact = false,
}: {
  item: { id: string; quantity: number; stock: number; productName: string };
  busy: boolean;
  compact?: boolean;
}) {
  const dispatch = useAppDispatch();
  return (
    <div
      role="group"
      aria-label={`تعداد ${item.productName}`}
      className="inline-flex items-center gap-1 rounded-full border border-light-outline-variant/60 bg-light-surface-container-low p-0.5"
    >
      <button
        type="button"
        aria-label="کاهش تعداد"
        disabled={busy || item.quantity <= 1}
        onClick={() =>
          void dispatch(changeItemQuantity({ itemId: item.id, quantity: item.quantity - 1 }))
        }
        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-light-surface-container-lowest text-light-on-surface transition-transform active:scale-95 disabled:opacity-35"
      >
        <Icon name="remove" className="text-[15px]" />
      </button>
      <span className="min-w-6 text-center font-label text-label-lg tabular-nums text-light-on-surface">
        {formatNumber(item.quantity)}
      </span>
      <button
        type="button"
        aria-label="افزایش تعداد"
        disabled={busy || item.quantity >= Math.min(20, item.stock)}
        onClick={() =>
          void dispatch(changeItemQuantity({ itemId: item.id, quantity: item.quantity + 1 }))
        }
        className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-light-surface-container-lowest text-light-on-surface transition-transform active:scale-95 disabled:opacity-35"
      >
        <Icon name="add" className="text-[15px]" />
      </button>
    </div>
  );
}

export function CartView() {
  const dispatch = useAppDispatch();
  const hydrated = useHydrated();
  const cart = useAppSelector((state) => state.cart.data);
  const cartHydrated = useAppSelector((state) => state.cart.hydrated);
  const mutatingItemId = useAppSelector((state) => state.cart.mutatingItemId);
  const cartError = useAppSelector((state) => state.cart.error);

  if (!hydrated || !cartHydrated) {
    return (
      <div className="min-h-screen bg-light-surface">
        <div className="mx-auto flex min-h-[884px] w-full max-w-md flex-col gap-gutter-md bg-light-surface-container-lowest px-page-margin pt-gutter-md md:my-6 md:max-w-6xl md:rounded-3xl md:border md:border-light-outline-variant/50 md:p-gutter-xl">
          <div className="h-12 w-48 animate-pulse rounded-full bg-light-surface-container-low" />
          {[0, 1].map((index) => (
            <div key={index} className="h-28 animate-pulse rounded-2xl bg-light-surface-container-low" />
          ))}
        </div>
      </div>
    );
  }

  const empty = cart.items.length === 0;

  return (
    <div className="min-h-screen bg-light-surface">
      {/* Mobile frame */}
      <div className="mx-auto flex min-h-[884px] w-full max-w-md flex-col justify-between gap-gutter-lg bg-light-surface-container-lowest px-page-margin pt-gutter-md pb-gutter-xl md:hidden">
        <div className="flex flex-col gap-gutter-md">
          <header className="flex items-center justify-between border-b border-light-outline-variant/50 py-gutter-xs pb-gutter-md">
            <div className="flex items-baseline gap-2">
              <h1 className="font-headline text-headline-lg text-light-on-surface">سبد خرید</h1>
              <span className="font-body text-body-md tabular-nums text-light-on-surface-variant">
                ({formatNumber(cart.itemCount)} کالا)
              </span>
            </div>
            <Link
              href="/products"
              aria-label="بستن سبد خرید"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-light-outline-variant/60 bg-light-surface-container-low text-light-on-surface transition-all hover:border-honey active:scale-95"
            >
              <Icon name="close" className="text-[20px]" />
            </Link>
          </header>

          <CartError message={cartError} />

          {empty ? (
            <EmptyCart />
          ) : (
            <main className="flex flex-col divide-y divide-light-outline-variant/50">
              {cart.items.map((item) => {
                const busy = mutatingItemId === item.id;
                return (
                  <article key={item.id} className="flex items-center gap-gutter-md py-gutter-md">
                    <Link
                      href={`/products/${item.productSlug}`}
                      className="relative h-20 w-20 shrink-0 overflow-hidden rounded-2xl border border-light-outline-variant/40 bg-light-surface-container-low"
                    >
                      <Image src={item.image} alt={item.productName} fill sizes="80px" className="object-cover" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col gap-2">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/products/${item.productSlug}`}
                            className="font-title text-title-md text-light-on-surface"
                          >
                            {item.productName}
                          </Link>
                          <p className="font-body text-body-md tabular-nums text-light-on-surface-variant">
                            {optionText(item.optionLabel)}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`حذف ${item.productName}`}
                          disabled={busy}
                          onClick={() => void dispatch(removeItem({ itemId: item.id }))}
                          className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-light-on-surface-variant transition-colors hover:bg-light-surface-container-low hover:text-light-error disabled:opacity-40"
                        >
                          <Icon name="delete_outline" className="text-[18px]" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <QuantityStepper item={item} busy={busy} />
                        <span className="font-title text-title-md tabular-nums text-light-on-surface">
                          {formatToman(item.lineTotal)}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </main>
          )}
        </div>

        {empty ? null : (
          <footer className="flex flex-col gap-gutter-md border-t border-light-outline-variant/60 pt-gutter-md">
            <CartTotals cart={cart} />
            <Link
              href="/checkout"
              className="inline-flex min-h-14 w-full items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-xl py-gutter-sm font-label text-label-lg text-light-on-primary shadow-sm transition-all hover:bg-light-primary-container active:scale-[0.99]"
            >
              <span>ادامه و تایید شماره موبایل</span>
              <Icon name="arrow_back" className="text-[18px]" />
            </Link>
          </footer>
        )}
      </div>

      {/* Desktop frame */}
      <div className="mx-auto my-6 hidden w-full max-w-6xl flex-col gap-gutter-xl rounded-3xl border border-light-outline-variant/50 bg-light-surface-container-lowest px-gutter-xl pt-gutter-lg pb-gutter-xl shadow-sm md:flex">
        <header className="flex items-center justify-between border-b border-light-outline-variant/50 py-gutter-xs pb-gutter-md">
          <Logo />
          <nav aria-label="ناوبری دسکتاپ" className="flex items-center gap-gutter-xl">
            {mainLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-label text-label-lg text-light-on-surface-variant transition-colors hover:text-light-on-surface"
              >
                {link.label}
              </Link>
            ))}
          </nav>
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 rounded-full border border-light-outline-variant/60 bg-light-surface-container-low px-4 py-2 font-label text-label-lg text-light-on-surface transition-colors hover:border-honey"
          >
            <span>بازگشت به فروشگاه</span>
            <Icon name="arrow_back" className="text-[18px]" />
          </Link>
        </header>

        <div className="flex items-baseline gap-3">
          <h1 className="font-headline text-headline-lg text-light-on-surface">سبد خرید</h1>
          <span className="font-body text-body-md tabular-nums text-light-on-surface-variant">
            ({formatNumber(cart.itemCount)} کالا)
          </span>
        </div>

        <CartError message={cartError} />

        {empty ? (
          <EmptyCart />
        ) : (
          <div className="grid flex-1 grid-cols-12 items-start gap-gutter-xl">
            <main className="col-span-7 flex flex-col divide-y divide-light-outline-variant/50 rounded-3xl border border-light-outline-variant/40 bg-light-surface-container-low/40 px-gutter-lg">
              {cart.items.map((item) => {
                const busy = mutatingItemId === item.id;
                return (
                  <article key={item.id} className="flex items-center gap-gutter-md py-gutter-lg">
                    <Link
                      href={`/products/${item.productSlug}`}
                      className="relative h-24 w-24 shrink-0 overflow-hidden rounded-2xl border border-light-outline-variant/40 bg-light-surface-container-low"
                    >
                      <Image src={item.image} alt={item.productName} fill sizes="96px" className="object-cover" />
                    </Link>
                    <div className="flex min-w-0 flex-1 flex-col gap-3">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <Link
                            href={`/products/${item.productSlug}`}
                            className="font-title text-title-md text-light-on-surface"
                          >
                            {item.productName}
                          </Link>
                          <p className="font-body text-body-md tabular-nums text-light-on-surface-variant">
                            {optionText(item.optionLabel)}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`حذف ${item.productName}`}
                          disabled={busy}
                          onClick={() => void dispatch(removeItem({ itemId: item.id }))}
                          className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-light-on-surface-variant transition-colors hover:bg-light-surface-container-low hover:text-light-error disabled:opacity-40"
                        >
                          <Icon name="delete_outline" className="text-[18px]" />
                        </button>
                      </div>
                      <div className="flex items-center justify-between gap-2">
                        <QuantityStepper item={item} busy={busy} />
                        <span className="font-title text-title-md tabular-nums text-light-on-surface">
                          {formatToman(item.lineTotal)}
                        </span>
                      </div>
                    </div>
                  </article>
                );
              })}
            </main>

            <aside className="sticky top-8 col-span-5 flex flex-col gap-gutter-lg rounded-3xl border border-light-outline-variant/50 bg-light-surface-container-low/75 p-gutter-xl">
              <h2 className="border-b border-light-outline-variant/50 pb-gutter-sm font-title text-title-md text-light-on-surface">
                خلاصه سفارش
              </h2>
              <CartTotals cart={cart} />
              <Link
                href="/checkout"
                className="inline-flex min-h-14 w-full items-center justify-center gap-gutter-sm rounded-full bg-light-primary px-gutter-xl py-gutter-sm font-label text-label-lg text-light-on-primary shadow-sm transition-all hover:bg-light-primary-container active:scale-[0.99]"
              >
                <span>ادامه و تایید شماره موبایل</span>
                <Icon name="arrow_back" className="text-[18px]" />
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}

function CartTotals({ cart }: { cart: CartDTO }) {
  return (
    <div className="flex flex-col gap-2">
      <div className="flex items-center justify-between">
        <span className="font-body text-body-md text-light-on-surface-variant">جمع کل</span>
        <span className="font-body text-body-md tabular-nums text-light-on-surface">
          {formatToman(cart.subtotal)}
        </span>
      </div>
      <div className="flex items-center justify-between">
        <span className="font-body text-body-md text-light-on-surface-variant">هزینه ارسال</span>
        <span className="font-body text-body-md tabular-nums text-light-on-surface">
          {formatToman(cart.shippingFee)}
        </span>
      </div>
      <div className="flex items-center justify-between pt-1">
        <span className="font-title text-title-md text-light-on-surface">مبلغ قابل پرداخت</span>
        <span className="font-headline text-headline-md tabular-nums text-light-primary">
          {formatToman(cart.total)}
        </span>
      </div>
    </div>
  );
}

function EmptyCart() {
  return (
    <div className="flex flex-col items-center justify-center gap-3 rounded-3xl border border-dashed border-light-outline-variant bg-light-surface-container-lowest px-6 py-16 text-center">
      <span className="flex h-16 w-16 items-center justify-center rounded-full bg-light-secondary-container text-light-secondary">
        <Icon name="shopping_bag" className="text-[28px]" />
      </span>
      <h2 className="font-headline text-headline-md text-light-on-surface">سبد خرید شما خالی است</h2>
      <p className="max-w-xs font-body text-body-md leading-relaxed text-light-on-surface-variant">
        از میان عسل طبیعی، شیرینی خوانساری، کشمش و گردو انتخاب کنید و طعم اصیل را به خانه بیاورید.
      </p>
      <Link
        href="/products"
        className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full bg-light-primary px-6 py-2.5 font-label text-label-lg text-light-on-primary transition-all hover:bg-light-primary-container active:scale-[0.98]"
      >
        مشاهده محصولات
        <Icon name="arrow_back" className="text-[18px]" />
      </Link>
    </div>
  );
}
