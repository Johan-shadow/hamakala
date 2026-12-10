import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '@/lib/catalog';
import { HomeHeroSlider } from '@/components/HomeHeroSlider';
import { ProductCard } from '@/components/ProductCard';
import { SiteFooter } from '@/components/SiteFooter';
import { MobileNav } from '@/components/MobileNav';
import { SafeImage } from '@/components/SafeImage';

export default function HomePage() {
  return (
    <>
      <div className="w-full max-w-md md:max-w-3xl lg:max-w-5xl mx-auto min-h-screen flex flex-col pb-24 md:pb-0 bg-light-surface-container-lowest md:my-6 md:rounded-3xl md:overflow-hidden md:shadow-sm md:border md:border-light-outline-variant/50">
        <HomeHeroSlider />

        {/* Overlapping Clean White Sheet */}
        <main className="relative z-10 -mt-6 rounded-t-3xl bg-light-surface-container-lowest px-page-margin pt-gutter-lg pb-gutter-lg flex flex-col gap-gutter-xl">
          {/* Horizontal Image-Based Category Cards */}
          <section aria-label="دسته‌بندی‌ها" className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                دسته‌بندی‌ها
              </h2>
              <Link
                href="/categories"
                className="inline-flex items-center gap-1 font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"
              >
                <span>مشاهده همه</span>
                <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
              </Link>
            </div>

            <div className="flex md:grid md:grid-cols-4 gap-gutter-sm overflow-x-auto pb-1">
              {CATEGORIES.map((category) => (
                <Link
                  key={category.id}
                  href={`/products?category=${category.id}`}
                  className="shrink-0 w-28 md:w-auto group rounded-[22px] rounded-tl-[10px] overflow-hidden bg-light-surface-container-lowest ring-1 ring-light-outline-variant/55 shadow-xs hover:ring-honey/75 hover:shadow-md transition-all flex flex-col"
                >
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-light-surface-container-low">
                    <SafeImage
                      src={category.image}
                      alt={category.name}
                      sizes="(max-width: 768px) 120px, 240px"
                      className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      className="absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-light-on-surface/10 to-transparent pointer-events-none"
                      aria-hidden="true"
                    />
                  </div>
                  <div className="relative z-10 -mt-3 flex-1 rounded-t-[18px] bg-light-surface-container-lowest px-2 pt-2.5 pb-2.5 flex flex-col items-center justify-center gap-1 text-center">
                    <span
                      className="w-5 h-0.5 rounded-full bg-honey/45 group-hover:w-7 group-hover:bg-honey transition-all"
                      aria-hidden="true"
                    />
                    <span className="font-title text-label-lg text-light-on-surface group-hover:text-light-primary transition-colors whitespace-nowrap">
                      {category.name}
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </section>

          {/* Clean Featured Products Grid */}
          <section aria-label="محصولات منتخب" className="flex flex-col gap-gutter-md">
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                محصولات منتخب
              </h2>
              <Link
                href="/products"
                className="inline-flex items-center gap-1 font-label text-label-lg text-light-on-surface-variant hover:text-light-primary transition-colors whitespace-nowrap"
              >
                <span>همه محصولات</span>
                <ArrowLeft className="w-[18px] h-[18px]" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-gutter-md">
              {PRODUCTS.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>

      <MobileNav activeNav="home" />
    </>
  );
}
