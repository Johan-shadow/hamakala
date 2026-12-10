import type { Metadata } from 'next';
import { CategoryPills } from '@/components/catalog/category-pills';
import { ProductCard } from '@/components/catalog/product-card';
import { PageIntro } from '@/components/layout/page-heading';
import { PageShell } from '@/components/layout/page-shell';
import { getCategories, getProducts } from '@/lib/catalog/service';
import { formatNumber } from '@/lib/format';

export const metadata: Metadata = {
  title: 'محصولات',
  description: 'همه محصولات هاما کالا: عسل طبیعی، شیرینی خوانساری، کشمش و گردو.',
};

export const dynamic = 'force-dynamic';

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const [categories, products] = await Promise.all([getCategories(), getProducts(category)]);
  const activeCategory = categories.find((entry) => entry.slug === category);

  return (
    <PageShell>
      <div className="flex flex-col gap-5">
        <PageIntro
          eyebrow="فروشگاه هاما"
          title={activeCategory ? activeCategory.name : 'همه محصولات'}
          description={
            activeCategory?.description ??
            'خوراکی‌های اصیل ایرانی با بسته‌بندی بهداشتی؛ عسل کوهستان، شیرینی خوانساری، کشمش آفتابی و گردوی تازه.'
          }
          count={`${formatNumber(products.length)} محصول`}
        />

        <CategoryPills categories={categories} active={category} />

        {products.length === 0 ? (
          <div className="rounded-[28px] border border-dashed border-light-outline-variant bg-light-surface-container-lowest px-6 py-16 text-center">
            <p className="font-headline text-headline-md text-light-on-surface">محصولی در این دسته پیدا نشد</p>
            <p className="mt-1.5 font-body text-body-md text-light-on-surface-variant">
              دسته دیگری را انتخاب کنید یا همه محصولات را ببینید.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </PageShell>
  );
}
