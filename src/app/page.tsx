import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, Leaf, ShieldCheck, Truck } from 'lucide-react';
import { HeroSlider } from '@/components/home/hero-slider';
import { CategoryCard } from '@/components/catalog/category-card';
import { ProductCard } from '@/components/catalog/product-card';
import { SectionHeading } from '@/components/layout/page-heading';
import { SiteHeader } from '@/components/layout/site-header';
import { SiteFooter } from '@/components/layout/site-footer';
import { MobileNav } from '@/components/layout/mobile-nav';
import { getCategories, getProducts } from '@/lib/catalog/service';

export const dynamic = 'force-dynamic';

const values = [
  {
    icon: Leaf,
    title: 'طبیعی و بدون واسطه',
    text: 'محصولات مستقیم از باغ و کارگاه محلی تهیه می‌شوند.',
  },
  {
    icon: ShieldCheck,
    title: 'تضمین کیفیت',
    text: 'بسته‌بندی بهداشتی و کنترل کیفیت پیش از ارسال.',
  },
  {
    icon: Truck,
    title: 'ارسال سراسری',
    text: 'ارسال سریع به تمام شهرها با پست پیشتاز.',
  },
];

export default async function HomePage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  return (
    <>
      <SiteHeader overlay />
      <main>
        <HeroSlider />

        <div className="mx-auto flex w-full max-w-5xl flex-col gap-10 px-4 py-8 md:gap-12 md:px-8 md:py-10">
          <section className="flex flex-col gap-4" aria-labelledby="home-categories">
            <SectionHeading title="دسته‌بندی‌ها" href="/categories" linkLabel="همه دسته‌ها" />
            <div className="no-scrollbar -mx-4 flex gap-3 overflow-x-auto px-4 md:mx-0 md:grid md:grid-cols-4 md:overflow-visible md:px-0">
              {categories.map((category) => (
                <CategoryCard key={category.id} category={category} />
              ))}
            </div>
          </section>

          <section className="flex flex-col gap-4" aria-labelledby="home-products">
            <SectionHeading title="محصولات پرفروش" href="/products" linkLabel="همه محصولات" />
            <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>

          <section
            className="grid gap-3 rounded-[28px] bg-light-surface-container-low p-4 md:grid-cols-3 md:p-5"
            aria-label="مزیت‌های هاما کالا"
          >
            {values.map((value) => {
              const Icon = value.icon;
              return (
                <div key={value.title} className="flex items-start gap-3 rounded-2xl bg-light-surface-container-lowest p-3.5">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light-secondary-container text-light-secondary">
                    <Icon className="h-5 w-5" aria-hidden />
                  </span>
                  <div className="flex flex-col gap-0.5">
                    <h2 className="font-label text-label-lg text-light-on-surface">{value.title}</h2>
                    <p className="font-body text-label-sm leading-relaxed text-light-on-surface-variant">
                      {value.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </section>

          <section className="grid overflow-hidden rounded-[28px] border border-light-outline-variant/50 bg-light-primary-container text-light-on-primary md:grid-cols-2">
            <div className="relative min-h-56 md:min-h-full">
              <Image
                src="/images/honey-pour.jpg"
                alt="ریختن عسل طبیعی هاما کالا"
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-col items-start justify-center gap-3 p-6 md:p-8">
              <span className="font-label text-label-sm text-honey-bright">داستان هاما</span>
              <h2 className="font-headline text-headline-lg leading-snug">از کوهستان خوانسار تا سفره شما</h2>
              <p className="font-body text-body-md leading-relaxed text-light-on-primary/80">
                هاما کالا با همکاری زنبورداران و شیرینی‌پزان محلی، خوراکی‌های اصیل ایرانی را بدون
                واسطه و با بسته‌بندی بهداشتی به دست شما می‌رساند. هر محصول با نام سازنده و تاریخ
                تازه‌بودن عرضه می‌شود.
              </p>
              <Link
                href="/products/honey"
                className="mt-1 inline-flex min-h-11 items-center gap-2 rounded-full bg-light-surface-container-lowest px-5 py-2.5 font-label text-label-lg text-light-primary transition-all hover:bg-honey-bright active:scale-[0.98]"
              >
                خرید عسل طبیعی
                <ArrowLeft className="h-4 w-4" aria-hidden />
              </Link>
            </div>
          </section>
        </div>
      </main>
      <SiteFooter />
      <MobileNav />
    </>
  );
}
