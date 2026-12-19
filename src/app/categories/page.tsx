import type { Metadata } from 'next';
import { CategoryGrid } from '@/components/catalog/category-grid';
import { PageHeader } from '@/components/layout/page-header';
import { PageShell } from '@/components/layout/page-shell';
import { getCategories } from '@/lib/catalog/service';
import { formatNumber } from '@/lib/format';

export const metadata: Metadata = {
  title: 'دسته‌بندی‌ها',
  description: 'دسته‌بندی محصولات هاما کالا؛ عسل، نان خوانساری، مغز گردو، بادام، کشمش، آلو، برگه زردآلو و آجیل.',
};

export const dynamic = 'force-dynamic';

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <PageShell
      frameClassName="mx-auto min-h-[884px] max-w-md px-page-margin pb-28 pt-gutter-md gap-gutter-lg md:min-h-[1024px] md:max-w-3xl md:pb-gutter-xl md:px-gutter-lg lg:max-w-5xl lg:px-gutter-xl"
    >
      <PageHeader />

      <main className="flex flex-col gap-gutter-md">
        <div className="flex items-baseline justify-between gap-3">
          <h1 className="font-headline text-headline-lg text-light-on-surface">دسته‌بندی‌ها</h1>
          <span className="font-body text-body-md tabular-nums text-light-on-surface-variant">
            {formatNumber(categories.length + 2)} دسته‌بندی
          </span>
        </div>
        <CategoryGrid categories={categories} />
      </main>
    </PageShell>
  );
}
