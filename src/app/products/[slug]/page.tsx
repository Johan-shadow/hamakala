import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ProductCard } from '@/components/catalog/product-card';
import { PageHeader } from '@/components/layout/page-header';
import { PageShell } from '@/components/layout/page-shell';
import { OtherCategories } from '@/components/product/other-categories';
import { ProductGallery } from '@/components/product/product-gallery';
import { ProductPurchase } from '@/components/product/product-purchase';
import { JsonLd } from '@/components/seo/json-ld';
import { getCategories, getProductBySlug, getProducts } from '@/lib/catalog/service';
import { breadcrumbSchema, jsonLdGraph, pageMetadata, productSchema } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const fallbackRelated = ['asal-gavan', 'gerdo-sefid', 'badam', 'non-khansari'];

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) {
    return {
      title: 'محصول پیدا نشد',
      robots: { index: false, follow: true },
    };
  }

  const originName = product.name.includes('خوانسار')
    ? product.name
    : `${product.name} خوانسار`;
  const title = `خرید ${originName}`;

  return pageMetadata({
    title,
    description: product.description,
    path: `/products/${product.slug}`,
    keywords: [
      ...new Set([
        product.name,
        title,
        originName,
        `قیمت ${product.name}`,
        product.category.name,
        `خرید ${product.category.name}`,
        'محصولات خوانسار',
        'خرید از خوانسار',
        'هاما کالا',
      ]),
    ],
    image: product.image,
    imageAlt: `${product.name} اصل خوانسار`,
  });
}

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [product, products, categories] = await Promise.all([
    getProductBySlug(slug),
    getProducts(),
    getCategories(),
  ]);
  if (!product) notFound();

  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];
  const switcher = products.map((entry) => ({ slug: entry.slug, name: entry.name }));
  const otherCategories = categories.filter((category) => category.slug !== product.category.slug);

  const sameCategory = products.filter(
    (entry) => entry.slug !== product.slug && entry.category.slug === product.category.slug
  );
  const fallback = fallbackRelated
    .filter((entry) => entry !== product.slug)
    .map((entry) => products.find((candidate) => candidate.slug === entry))
    .filter(
      (entry): entry is NonNullable<typeof entry> =>
        Boolean(entry) && !sameCategory.some((item) => item.id === entry?.id)
    );
  const related = [...sameCategory, ...fallback].slice(0, 4);
  const relatedSubtitle =
    sameCategory.length > 0
      ? sameCategory.length >= related.length
        ? `محصولات هم‌دسته · ${product.category.name}`
        : 'محصولات هم‌دسته و پیشنهادی'
      : 'پیشنهادهای مکمل هاما کالا';

  const breadcrumbs = [
    { name: 'خانه', path: '/' },
    { name: 'محصولات', path: '/products' },
    { name: product.category.name, path: `/products?category=${product.category.slug}` },
    { name: product.name, path: `/products/${product.slug}` },
  ];

  return (
    <PageShell
      mobileNav={false}
      clip
      frameClassName="max-w-md md:my-6 md:min-h-[1024px] md:max-w-6xl md:gap-gutter-xl md:rounded-3xl md:border md:border-light-outline-variant/50 md:px-gutter-xl md:pb-gutter-xl md:pt-gutter-lg md:shadow-sm"
    >
      <JsonLd
        data={jsonLdGraph([breadcrumbSchema(breadcrumbs), productSchema(product)])}
      />
      <div className="hidden md:block">
        <PageHeader backHref="/products" className="py-gutter-xs" />
      </div>

      <div className="grid flex-1 grid-cols-1 items-start gap-gutter-xl md:grid-cols-12">
        <div className="md:col-span-7">
          <ProductGallery key={product.id} gallery={gallery} name={product.name} />
        </div>
        <div className="relative z-10 -mt-6 rounded-t-3xl bg-light-surface-container-lowest px-page-margin pb-4 md:col-span-5 md:mt-0 md:rounded-none md:p-0">
          <ProductPurchase key={product.id} product={product} switcher={switcher} />
        </div>
      </div>

      {related.length > 0 ? (
        <section
          aria-label="محصولات مرتبط"
          className="flex flex-col gap-gutter-md border-t border-light-outline-variant/50 px-page-margin pb-gutter-xl pt-gutter-xl md:px-0 md:pb-gutter-lg"
        >
          <div className="flex items-center justify-between gap-gutter-sm">
            <h2 className="font-headline text-headline-md text-light-on-surface">محصولات مرتبط</h2>
            <span className="font-label text-label-sm text-light-on-surface-variant">
              {relatedSubtitle}
            </span>
          </div>
          <div className="grid grid-cols-2 gap-gutter-md md:grid-cols-4 md:gap-gutter-lg">
            {related.slice(0, 4).map((entry) => (
              <ProductCard key={entry.id} product={entry} />
            ))}
          </div>
          <Link
            href="/products"
            className="mt-1 inline-flex min-h-11 items-center justify-center gap-2 rounded-full border border-light-outline-variant/70 bg-light-surface-container-lowest px-5 py-2 font-label text-label-lg text-light-on-surface transition-colors hover:border-honey md:hidden"
          >
            مشاهده همه محصولات
          </Link>
        </section>
      ) : null}

      <div className="px-page-margin pb-8 md:px-0 md:pb-0">
        <OtherCategories categories={otherCategories} />
      </div>
    </PageShell>
  );
}
