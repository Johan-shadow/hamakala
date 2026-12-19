import type { Metadata } from 'next';
import Link from 'next/link';
import { ProductCard, UnavailableProductCard } from '@/components/catalog/product-card';
import { PageHeader } from '@/components/layout/page-header';
import { PageShell } from '@/components/layout/page-shell';
import { JsonLd } from '@/components/seo/json-ld';
import { getCategories, getProducts } from '@/lib/catalog/service';
import { formatNumber } from '@/lib/format';
import { breadcrumbSchema, itemListSchema, jsonLdGraph, pageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}): Promise<Metadata> {
  const { category } = await searchParams;
  const categories = await getCategories();
  const activeCategory = categories.find((entry) => entry.slug === category);

  if (activeCategory) {
    const categoryTitle = activeCategory.name.includes('خوانسار')
      ? `محصولات ${activeCategory.name}`
      : `محصولات ${activeCategory.name} خوانسار`;

    return pageMetadata({
      title: categoryTitle,
      description: `${activeCategory.description ?? ''} خرید آنلاین ${activeCategory.name} از هاما کالا با قیمت تولیدی، بسته‌بندی بهداشتی و ارسال به سراسر ایران.`.trim(),
      path: `/products?category=${activeCategory.slug}`,
      keywords: [
        `خرید ${activeCategory.name}`,
        `${activeCategory.name} خوانسار`,
        `قیمت ${activeCategory.name}`,
        'محصولات خوانسار',
        'هاما کالا',
      ],
      image: activeCategory.image,
      imageAlt: activeCategory.name,
    });
  }

  return pageMetadata({
    title: 'همه محصولات خوانسار | عسل، نان خوانساری و خشکبار',
    description:
      'فهرست کامل محصولات هاما کالا: عسل طبیعی خوانسار، نان خوانساری، مغز گردو، مغز بادام، کشمش آفتابی و سایه‌خشک، آلو خورشتی، برگه زردآلو و آجیل با قیمت تولیدی.',
    path: '/products',
    keywords: [
      'همه محصولات خوانسار',
      'خرید خوراکی خوانسار',
      'عسل طبیعی خوانسار',
      'نان خوانساری',
      'مغز گردو خوانسار',
      'مغز بادام خوانسار',
      'کشمش خوانسار',
      'آلو خورشتی خوانسار',
      'برگه زردآلو خوانسار',
      'خشکبار خوانسار',
    ],
    imageAlt: 'محصولات طبیعی و اصیل خوانسار',
  });
}

export default async function ProductsPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const { category } = await searchParams;
  const [categories, products] = await Promise.all([getCategories(), getProducts(category)]);
  const activeCategory = categories.find((entry) => entry.slug === category);

  const breadcrumbs = [
    { name: 'خانه', path: '/' },
    { name: 'محصولات', path: '/products' },
    ...(activeCategory
      ? [{ name: activeCategory.name, path: `/products?category=${activeCategory.slug}` }]
      : []),
  ];

  return (
    <PageShell
      frameClassName="mx-auto min-h-[884px] max-w-md px-page-margin pb-28 pt-gutter-md gap-gutter-lg md:min-h-[1024px] md:max-w-3xl md:pb-gutter-xl md:px-gutter-lg lg:max-w-5xl lg:px-gutter-xl"
    >
      <JsonLd
        data={jsonLdGraph([
          breadcrumbSchema(breadcrumbs),
          itemListSchema({
            name: activeCategory ? `محصولات ${activeCategory.name}` : 'همه محصولات خوانسار',
            items: products.map((product) => ({
              name: product.name,
              path: `/products/${product.slug}`,
            })),
          }),
        ])}
      />
      <PageHeader />

      <main className="flex flex-col gap-gutter-lg">
        <div className="flex flex-col gap-1">
          <div className="flex items-baseline justify-between gap-3">
            <h1 className="font-headline text-headline-lg text-light-on-surface">
              {activeCategory ? activeCategory.name : 'محصولات'}
            </h1>
            <span className="font-body text-body-md tabular-nums text-light-on-surface-variant">
              {formatNumber(products.length)} محصول موجود
            </span>
          </div>
          <p className="max-w-2xl font-body text-body-md leading-relaxed text-light-on-surface-variant">
            {activeCategory?.description ??
              'خرید آنلاین عسل طبیعی، نان خوانساری، مغزیجات و خشکبار اصیل خوانسار مستقیم از تولیدکنندگان با قیمت تولیدی.'}
          </p>
        </div>

        {activeCategory ? (
          <div className="-mt-2 flex flex-wrap items-center gap-2">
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
          <section aria-label="فهرست محصولات" className="grid grid-cols-2 gap-gutter-md md:grid-cols-3 lg:grid-cols-4">
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
            {!category ? (
              <>
                <UnavailableProductCard name="مویز" icon="spa" />
                <UnavailableProductCard name="سبزیجات خشک" icon="eco" />
              </>
            ) : null}
          </section>
        )}
      </main>
    </PageShell>
  );
}
