import type { Metadata } from 'next';
import { CategoryExplorer } from '@/components/catalog/category-explorer';
import { PageHeader } from '@/components/layout/page-header';
import { PageShell } from '@/components/layout/page-shell';
import { JsonLd } from '@/components/seo/json-ld';
import { getCategories, getProducts } from '@/lib/catalog/service';
import { formatNumber } from '@/lib/format';
import {
  breadcrumbSchema,
  categoryListItems,
  itemListSchema,
  jsonLdGraph,
  pageMetadata,
} from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'دسته‌بندی محصولات خوانسار',
  description:
    'دسته‌بندی محصولات خوانسار در هاما کالا: عسل طبیعی، نان خوانساری، مغز گردو، مغز بادام، کشمش، آلو خورشتی، برگه زردآلو و آجیل با قیمت تولیدی و ارسال به سراسر ایران.',
  path: '/categories',
  keywords: [
    'دسته بندی محصولات خوانسار',
    'عسل طبیعی خوانسار',
    'نان خوانساری',
    'مغز گردو خوانسار',
    'مغز بادام خوانسار',
    'کشمش خوانسار',
    'آلو خورشتی خوانسار',
    'برگه زردآلو خوانسار',
    'آجیل خوانسار',
  ],
});

export const dynamic = 'force-dynamic';

export default async function CategoriesPage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const [{ category }, categories, products] = await Promise.all([
    searchParams,
    getCategories(),
    getProducts(),
  ]);

  return (
    <PageShell
      frameClassName="mx-auto min-h-[884px] max-w-md px-page-margin pb-28 pt-gutter-md gap-gutter-lg md:min-h-[1024px] md:max-w-3xl md:pb-gutter-xl md:px-gutter-lg lg:max-w-5xl lg:px-gutter-xl"
    >
      <JsonLd
        data={jsonLdGraph([
          breadcrumbSchema([
            { name: 'خانه', path: '/' },
            { name: 'دسته‌بندی‌ها', path: '/categories' },
          ]),
          itemListSchema({
            name: 'دسته‌بندی محصولات خوانسار',
            items: categoryListItems(categories),
          }),
        ])}
      />
      <PageHeader />

      <main className="flex flex-col gap-gutter-md">
        <div className="flex flex-col gap-1">
          <div className="flex items-baseline justify-between gap-3">
            <h1 className="font-headline text-headline-lg text-light-on-surface">دسته‌بندی‌ها</h1>
            <span className="font-body text-body-md tabular-nums text-light-on-surface-variant">
              {formatNumber(categories.length)} دسته‌بندی
            </span>
          </div>
          <p className="max-w-2xl font-body text-body-md leading-relaxed text-light-on-surface-variant">
            دسته مورد نظر خود را انتخاب کنید تا محصولات آن همان لحظه نمایش داده شود؛ از عسل طبیعی
            خوانسار تا نان خوانساری، مغزیجات و خشکبار.
          </p>
        </div>
        <CategoryExplorer
          categories={categories}
          products={products}
          initialCategory={category}
        />
      </main>
    </PageShell>
  );
}
