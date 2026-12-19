import Link from 'next/link';
import { Logo } from './brand';

const quickLinks = [
  { href: '/', label: 'خانه' },
  { href: '/products', label: 'محصولات' },
  { href: '/categories', label: 'دسته‌بندی‌ها' },
  { href: '/about', label: 'درباره ما' },
  { href: '/cart', label: 'سبد خرید' },
  { href: '/tracking', label: 'پیگیری سفارش' },
];

const productLinks = [
  { href: '/products/asal-gavan', label: 'عسل گون انگبین' },
  { href: '/products/non-khansari', label: 'نان خوانساری' },
  { href: '/products/gerdo-sefid', label: 'مغز گردو سفید' },
  { href: '/products/badam', label: 'مغز بادام' },
  { href: '/products/keshmesh-aftabi', label: 'کشمش آفتابی' },
];

export function SiteFooter() {
  return (
    <footer
      aria-label="فوتر وب‌سایت"
      className="mt-auto flex flex-col gap-gutter-lg rounded-t-3xl bg-light-primary px-page-margin pt-gutter-xl pb-28 text-light-on-primary md:px-gutter-xl md:pb-gutter-xl"
    >
      <div className="grid grid-cols-2 gap-gutter-lg md:grid-cols-12">
        <div className="col-span-2 flex flex-col gap-2 md:col-span-5">
          <Logo size="lg" onDark />
          <p className="max-w-sm font-body text-body-md text-light-on-primary/75">
            فروشگاه اینترنتی مستقر در قم؛ عرضه مستقیم محصولات طبیعی خوانسار به قیمت تولیدی.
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

        <div className="col-span-2 flex flex-col gap-2 md:col-span-3">
          <h3 className="font-label text-label-lg text-honey-bright">ارتباط با ما</h3>
          <div className="flex flex-col gap-1.5 font-body text-body-md text-light-on-primary/80">
            <span>
              شماره تماس:{' '}
              <a href="tel:09124527089" dir="ltr" className="transition-colors hover:text-honey-bright">
                09124527089
              </a>
            </span>
            <span>
              ایمیل:{' '}
              <a
                href="mailto:mirshah85seyed@gmail.com"
                dir="ltr"
                className="transition-colors hover:text-honey-bright"
              >
                mirshah85seyed@gmail.com
              </a>
            </span>
            <span>
              پشتیبانی ایتا: <span dir="ltr">@Yasss1356</span>
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <a
              href="https://eitaa.com/hamakala"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full bg-honey px-3.5 py-1.5 font-label text-label-sm font-semibold text-light-primary transition-colors hover:bg-honey-bright"
            >
              <span>کانال ایتا</span>
              <span className="material-symbols-outlined text-[15px]" aria-hidden>
                open_in_new
              </span>
            </a>
            <Link
              href="/about"
              className="rounded-full border border-light-on-primary/15 bg-light-primary-container px-3 py-1.5 font-label text-label-sm text-light-on-primary transition-colors hover:border-honey-bright"
            >
              درباره هاما کالا
            </Link>
          </div>
        </div>
      </div>

      <div className="border-t border-light-on-primary/15 pt-gutter-md">
        <p className="font-label text-label-sm text-light-on-primary/65">
          © ۱۴۰۵ هاما کالا. تمامی حقوق محفوظ است.
        </p>
      </div>
    </footer>
  );
}
