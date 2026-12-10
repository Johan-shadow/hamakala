import type { Metadata } from 'next';
import Link from 'next/link';
import { ProductCard } from '@/components/catalog/product-card';
import { PageHeader } from '@/components/layout/page-header';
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
    <PageShell
      mobileNav
      frameClassName="mx-auto min-h-[884px] max-w-md px-page-margin pt-gutter-md pb-28 gap-gutter-lg md:max-w-3xl md:px-gutter-xl md:pt-gutter-lg md:pb-gutter-xl lg:max-w-6xl"
    >
      <PageHeader />

      <main className="flex flex-col gap-gutter-lg">
        <div className="flex items-baseline justify-between">
          <h1 className="font-headline text-headline-lg text-light-on-surface">محصولات</h1>
          <span className="font-body text-body-md tabular-nums text-light-on-surface-variant">
            {formatNumber(products.length)} محصول
          </span>
        </div>

        {activeCategory ? (
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full border border-honey/40 bg-honey/15 px-3 py-1 font-label text-label-sm text-light-primary">
              دسته: {activeCategory.name}
              <Link href="/products" aria-label="نمایش همه محصولات" className="ms-1">
                <span className="material-symbols-outlined text-[14px]">close</span>
              </Link>
            </span>
          </div>
        ) : null}

        {products.length === 0 ? (
          <div className="rounded-[28px] border border-dashed border-light-outline-variant bg-light-surface-container-lowest px-6 py-16 text-center">
            <p className="font-headline text-headline-md text-light-on-surface">
              محصولی در این دسته پیدا نشد
            </p>
            <p className="mt-1.5 font-body text-body-md text-light-on-surface-variant">
              دسته دیگری را انتخاب کنید یا همه محصولات را ببینید.
            </p>
            <Link
              href="/products"
              className="mt-4 inline-flex min-h-11 items-center justify-center rounded-full bg-light-primary px-6 py-2.5 font-label text-label-lg text-light-on-primary"
            >
              همه محصولات
            </Link>
          </div>
        ) : (
          <section aria-label="فهرست محصولات" className="grid grid-cols-2 gap-gutter-md md:grid-cols-4 md:gap-gutter-lg">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>
        )}
      </main>
    </PageShell>
  );
}
