'use client';

import React, { useState } from 'react';
import Link from 'next/link';

export function SiteFooter() {
  const [socialNotice, setSocialNotice] = useState<string | null>(null);

  const handleSocialClick = (channel: string) => {
    setSocialNotice(`صفحه رسمی هاما کالا در ${channel}: @hamakala_store`);
    setTimeout(() => {
      setSocialNotice((prev) =>
        prev?.includes(channel) ? null : prev
      );
    }, 3500);
  };

  return (
    <footer
      aria-label="فوتر وب‌سایت"
      className="mt-gutter-md rounded-t-3xl bg-light-primary text-light-on-primary px-page-margin pt-gutter-xl pb-28 md:pb-gutter-xl flex flex-col gap-gutter-lg"
    >
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter-lg">
        <div className="md:col-span-5 flex flex-col gap-2">
          <Link href="/" className="inline-flex items-center gap-2 w-fit">
            <span className="font-headline text-headline-md text-light-on-primary">
              هاما کالا
            </span>
          </Link>
          <p className="font-body text-body-md text-light-on-primary/75 max-w-sm">
            فروشگاه اینترنتی محصولات خوراکی اصیل؛ عسل طبیعی، شیرینی خوانساری، کشمش و گردو.
          </p>
        </div>

        <div className="md:col-span-2 flex flex-col gap-2">
          <h3 className="font-label text-label-lg text-honey-bright">دسترسی سریع</h3>
          <nav aria-label="لینک‌های فوتر" className="flex flex-col gap-1.5">
            <Link
              href="/"
              className="font-body text-body-md text-light-on-primary/80 hover:text-honey-bright transition-colors"
            >
              خانه
            </Link>
            <Link
              href="/products"
              className="font-body text-body-md text-light-on-primary/80 hover:text-honey-bright transition-colors"
            >
              محصولات
            </Link>
            <Link
              href="/categories"
              className="font-body text-body-md text-light-on-primary/80 hover:text-honey-bright transition-colors"
            >
              دسته‌بندی‌ها
            </Link>
            <Link
              href="/cart"
              className="font-body text-body-md text-light-on-primary/80 hover:text-honey-bright transition-colors"
            >
              سبد خرید
            </Link>
            <Link
              href="/tracking"
              className="font-body text-body-md text-light-on-primary/80 hover:text-honey-bright transition-colors"
            >
              پیگیری سفارش
            </Link>
          </nav>
        </div>

        <div className="md:col-span-2 flex flex-col gap-2">
          <h3 className="font-label text-label-lg text-honey-bright">محصولات</h3>
          <ul className="flex flex-col gap-1.5">
            <li>
              <Link
                href="/products/honey"
                className="font-body text-body-md text-light-on-primary/80 hover:text-honey-bright transition-colors"
              >
                عسل طبیعی
              </Link>
            </li>
            <li>
              <Link
                href="/products/sweets"
                className="font-body text-body-md text-light-on-primary/80 hover:text-honey-bright transition-colors"
              >
                شیرینی خوانساری
              </Link>
            </li>
            <li>
              <Link
                href="/products/raisins"
                className="font-body text-body-md text-light-on-primary/80 hover:text-honey-bright transition-colors"
              >
                کشمش
              </Link>
            </li>
            <li>
              <Link
                href="/products/walnuts"
                className="font-body text-body-md text-light-on-primary/80 hover:text-honey-bright transition-colors"
              >
                گردو
              </Link>
            </li>
          </ul>
        </div>

        <div className="md:col-span-3 flex flex-col gap-2">
          <h3 className="font-label text-label-lg text-honey-bright">ارتباط با ما</h3>
          <div className="flex flex-col gap-1.5 font-body text-body-md text-light-on-primary/80">
            <span className="tabular-nums">تلفن تماس: ۰۲۱-۸۸۴۲۳۱۱۰</span>
            <span>ایمیل: info@hamakala.ir</span>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => handleSocialClick('اینستاگرام')}
              className="px-3 py-1 rounded-full bg-light-primary-container border border-light-on-primary/15 font-label text-label-sm text-light-on-primary hover:border-honey-bright transition-colors cursor-pointer"
            >
              اینستاگرام
            </button>
            <button
              type="button"
              onClick={() => handleSocialClick('تلگرام')}
              className="px-3 py-1 rounded-full bg-light-primary-container border border-light-on-primary/15 font-label text-label-sm text-light-on-primary hover:border-honey-bright transition-colors cursor-pointer"
            >
              تلگرام
            </button>
          </div>
          {socialNotice && (
            <p className="font-label text-label-sm text-honey-bright pt-1">
              {socialNotice}
            </p>
          )}
        </div>
      </div>

      <div className="border-t border-light-on-primary/15 pt-gutter-md">
        <p className="font-label text-label-sm text-light-on-primary/65">
          © ۱۴۰۴ هاما کالا. تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
