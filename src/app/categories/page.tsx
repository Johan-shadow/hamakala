import type { Metadata } from 'next';
import { CategoryGrid } from '@/components/catalog/category-grid';
import { PageHeader } from '@/components/layout/page-header';
import { PageShell } from '@/components/layout/page-shell';
import { getCategories } from '@/lib/catalog/service';

export const metadata: Metadata = {
  title: 'دسته‌بندی‌ها',
  description: 'دسته‌بندی محصولات هاما کالا؛ عسل، شیرینی خوانساری، کشمش و گردو.',
};

export const dynamic = 'force-dynamic';

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <PageShell
      mobileNav
      frameClassName="mx-auto min-h-[884px] max-w-md px-page-margin pt-gutter-md pb-28 gap-gutter-lg md:max-w-3xl md:px-gutter-xl md:pt-gutter-lg md:pb-gutter-xl lg:max-w-6xl"
    >
      <PageHeader />

      <main className="flex flex-col gap-gutter-md">
        <h1 className="font-headline text-headline-lg text-light-on-surface">دسته‌بندی‌ها</h1>
        <CategoryGrid categories={categories} />
      </main>
    </PageShell>
  );
}
