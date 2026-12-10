import Link from 'next/link';
import { Logo } from './brand';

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
      className="mt-gutter-md flex flex-col gap-gutter-lg rounded-t-3xl bg-light-primary px-page-margin pt-gutter-xl pb-28 text-light-on-primary md:px-gutter-xl md:pb-gutter-xl"
    >
      <div className="grid grid-cols-1 gap-gutter-lg md:grid-cols-12">
        <div className="flex flex-col gap-2 md:col-span-5">
          <Logo size="lg" onDark />
          <p className="max-w-sm font-body text-body-md text-light-on-primary/75">
            فروشگاه اینترنتی محصولات خوراکی اصیل؛ عسل طبیعی، شیرینی خوانساری، کشمش و گردو.
          </p>
        </div>

        <div className="flex flex-col gap-2 md:col-span-2">
          <h3 className="font-label text-label-lg text-honey-bright">دسترسی سریع</h3>
          <nav aria-label="لینک‌های فوتر" className="flex flex-col gap-1.5">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="font-body text-body-md text-light-on-primary/80 transition-colors hover:text-honey-bright"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>

        <div className="flex flex-col gap-2 md:col-span-2">
          <h3 className="font-label text-label-lg text-honey-bright">محصولات</h3>
          <ul className="flex flex-col gap-1.5">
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
        </div>

        <div className="flex flex-col gap-2 md:col-span-3">
          <h3 className="font-label text-label-lg text-honey-bright">ارتباط با ما</h3>
          <div className="flex flex-col gap-1.5 font-body text-body-md text-light-on-primary/80">
            <span>تلفن تماس: —</span>
            <span>ایمیل: —</span>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <span className="rounded-full border border-light-on-primary/15 bg-light-primary-container px-3 py-1 font-label text-label-sm text-light-on-primary">
              اینستاگرام
            </span>
            <span className="rounded-full border border-light-on-primary/15 bg-light-primary-container px-3 py-1 font-label text-label-sm text-light-on-primary">
              تلگرام
            </span>
          </div>
        </div>
      </div>

      <div className="border-t border-light-on-primary/15 pt-gutter-md">
        <p className="font-label text-label-sm text-light-on-primary/65">
          © {year} هاما کالا. تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
