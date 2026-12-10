import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { PageIntro } from '@/components/layout/page-heading';
import { PageShell } from '@/components/layout/page-shell';
import { getCategories } from '@/lib/catalog/service';
import { formatNumber } from '@/lib/format';

export const metadata: Metadata = {
  title: 'دسته‌بندی‌ها',
  description: 'دسته‌بندی محصولات هاما کالا؛ عسل، شیرینی خوانساری، کشمش و گردو.',
};

export const dynamic = 'force-dynamic';

export default async function CategoriesPage() {
  const categories = await getCategories();

  return (
    <PageShell>
      <div className="flex flex-col gap-5">
        <PageIntro
          eyebrow="خرید بر اساس دسته"
          title="دسته‌بندی‌ها"
          description="هر دسته یک طعم اصیل از طبیعت ایران؛ دسته مورد نظر خود را انتخاب کنید."
          count={`${formatNumber(categories.length)} دسته`}
        />

        <div className="grid gap-3 md:grid-cols-2 md:gap-4">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/products?category=${category.slug}`}
              className="card-sheet group grid grid-cols-[120px_1fr] items-stretch overflow-hidden md:grid-cols-[180px_1fr]"
            >
              <span className="relative block min-h-28 overflow-hidden bg-light-surface-container">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="(max-width: 768px) 120px, 180px"
                  className="object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </span>
              <span className="flex flex-col justify-center gap-1.5 p-4">
                <span className="flex items-center gap-2">
                  <span className="font-headline text-headline-md text-light-on-surface">{category.name}</span>
                  <span className="rounded-full bg-light-secondary-container px-2 py-0.5 font-label text-label-sm tabular-nums text-light-on-secondary-container">
                    {formatNumber(category.productCount)}
                  </span>
                </span>
                <span className="font-body text-label-sm leading-relaxed text-light-on-surface-variant">
                  {category.description ?? 'محصولات تازه و طبیعی این دسته را ببینید.'}
                </span>
                <span className="mt-1 inline-flex items-center gap-1 font-label text-label-sm text-light-secondary">
                  مشاهده محصولات
                  <ArrowLeft className="h-3.5 w-3.5 transition-transform group-hover:-translate-x-0.5" aria-hidden />
                </span>
              </span>
            </Link>
          ))}
        </div>
      </div>
    </PageShell>
  );
}
