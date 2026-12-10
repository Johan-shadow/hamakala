import Link from 'next/link';

const productLinks = [
  { href: '/products/honey', label: 'عسل طبیعی' },
  { href: '/products/sweets', label: 'شیرینی خوانساری' },
  { href: '/products/raisins', label: 'کشمش' },
  { href: '/products/walnuts', label: 'گردو' },
];

const quickLinks = [
  { href: '/', label: 'خانه' },
  { href: '/products', label: 'محصولات' },
  { href: '/categories', label: 'دسته‌بندی‌ها' },
  { href: '/cart', label: 'سبد خرید' },
  { href: '/tracking', label: 'پیگیری سفارش' },
];

export function SiteFooter() {
  const year = new Intl.DateTimeFormat('fa-IR', { year: 'numeric' }).format(new Date());

  return (
    <footer
      aria-label="فوتر وب‌سایت"
      className="mt-10 bg-light-primary px-5 pb-24 pt-8 text-light-on-primary md:pb-10 md:px-8"
    >
      <div className="mx-auto grid max-w-5xl gap-8 md:grid-cols-12">
        <div className="flex flex-col gap-2 md:col-span-5">
          <Link href="/" className="inline-flex w-fit items-center gap-2">
            <span className="inline-block h-2.5 w-2.5 rounded-full bg-honey-bright" aria-hidden />
            <span className="font-headline text-headline-md text-light-on-primary">هاما کالا</span>
          </Link>
          <p className="max-w-sm font-body text-body-md leading-relaxed text-light-on-primary/75">
            فروشگاه خوراکی‌های اصیل ایرانی؛ عسل طبیعی کوهستان، شیرینی خوانساری، کشمش و گردوی
            تازه، با بسته‌بندی بهداشتی و ارسال سراسری.
          </p>
        </div>

        <div className="flex flex-col gap-2 md:col-span-3">
          <h2 className="font-label text-label-lg text-honey-bright">دسترسی سریع</h2>
          <nav aria-label="لینک‌های فوتر" className="flex flex-col gap-1.5">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="w-fit font-body text-body-md text-light-on-primary/80 transition-colors hover:text-honey-bright"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-2 md:col-span-4">
          <h2 className="font-label text-label-lg text-honey-bright">محصولات</h2>
          <ul className="flex flex-wrap gap-x-5 gap-y-1.5">
            {productLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="font-body text-body-md text-light-on-primary/80 transition-colors hover:text-honey-bright"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-3 font-body text-label-sm leading-relaxed text-light-on-primary/55">
            سفارش‌ها پس از تایید پرداخت آماده و با پست پیشتاز ارسال می‌شوند. برای پیگیری، شماره
            سفارش خود را در صفحه پیگیری وارد کنید.
          </p>
        </div>
      </div>

      <div className="mx-auto mt-8 max-w-5xl border-t border-light-on-primary/15 pt-4">
        <p className="font-label text-label-sm text-light-on-primary/65">
          © {year} هاما کالا. تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
