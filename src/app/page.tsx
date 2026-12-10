import { CategoryCard } from '@/components/catalog/category-card';
import { ProductCard } from '@/components/catalog/product-card';
import { HeroSlider } from '@/components/home/hero-slider';
import { PageShell } from '@/components/layout/page-shell';
import { SectionHeading } from '@/components/layout/page-heading';
import { getCategories, getProducts } from '@/lib/catalog/service';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  const [categories, products] = await Promise.all([getCategories(), getProducts()]);

  return (
    <PageShell footer mobileNav clip frameClassName="max-w-md md:max-w-3xl lg:max-w-6xl">
      <HeroSlider />

      <main className="relative z-10 -mt-6 flex flex-col gap-gutter-xl rounded-t-3xl bg-light-surface-container-lowest px-page-margin pt-gutter-lg pb-gutter-lg md:px-gutter-xl">
        <section aria-label="دسته‌بندی‌ها" className="flex flex-col gap-gutter-md">
          <SectionHeading title="دسته‌بندی‌ها" href="/categories" linkLabel="مشاهده همه" />
          <div className="no-scrollbar flex gap-gutter-sm overflow-x-auto pb-1 md:grid md:grid-cols-4 md:overflow-visible">
            {categories.map((category) => (
              <div key={category.id} className="w-28 shrink-0 md:w-auto">
                <CategoryCard category={category} compact />
              </div>
            ))}
          </div>
        </section>

        <section aria-label="محصولات منتخب" className="flex flex-col gap-gutter-md">
          <SectionHeading title="محصولات منتخب" href="/products" linkLabel="همه محصولات" />
          <div className="grid grid-cols-2 gap-gutter-md md:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      </main>
    </PageShell>
  );
}
