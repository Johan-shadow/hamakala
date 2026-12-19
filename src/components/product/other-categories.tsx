import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/ui/icon';
import type { Category } from '@/lib/catalog/types';
import { formatNumber } from '@/lib/format';

export function OtherCategories({ categories }: { categories: Category[] }) {
  if (categories.length === 0) return null;

  return (
    <section
      aria-label="سایر دسته‌بندی‌ها"
      className="relative overflow-hidden rounded-[26px] rounded-tl-[12px] border border-honey/25 bg-light-surface-container-low/80 p-gutter-md md:p-gutter-lg"
    >
      <div
        aria-hidden
        className="pointer-events-none absolute -left-10 -top-12 h-36 w-36 rounded-full bg-honey/10 blur-2xl"
      />
      <div className="relative flex flex-col gap-gutter-md">
        <div className="flex items-center justify-between gap-gutter-sm">
          <div className="flex items-center gap-2.5">
            <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-light-primary text-honey-bright">
              <Icon name="grid_view" className="text-[18px]" />
            </span>
            <div className="flex flex-col">
              <h2 className="font-headline text-headline-md text-light-on-surface">
                سایر دسته‌بندی‌ها
              </h2>
              <p className="font-body text-label-sm text-light-on-surface-variant">
                خوراکی‌های اصیل خوانسار را بر اساس دسته ببینید
              </p>
            </div>
          </div>
          <Link
            href="/categories"
            className="inline-flex shrink-0 items-center gap-1 font-label text-label-lg text-light-on-surface-variant transition-colors hover:text-light-primary"
          >
            <span>همه دسته‌ها</span>
            <Icon name="arrow_back" className="text-[18px]" />
          </Link>
        </div>

        <div className="no-scrollbar -mx-1 flex gap-2 overflow-x-auto px-1 pb-1">
          {categories.map((category) => (
            <Link
              key={category.id}
              href={`/categories?category=${category.slug}`}
              className="group flex min-w-[86px] flex-1 flex-col items-center gap-1.5 rounded-2xl border border-light-outline-variant/55 bg-light-surface-container-lowest px-2 pb-2.5 pt-2 text-center shadow-xs transition-all hover:border-honey hover:shadow-sm"
            >
              <span className="relative block h-12 w-12 overflow-hidden rounded-2xl bg-light-surface-container-low ring-1 ring-light-outline-variant/40">
                <Image
                  src={category.image}
                  alt={category.name}
                  fill
                  sizes="48px"
                  className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </span>
              <span className="whitespace-nowrap font-label text-label-sm text-light-on-surface transition-colors group-hover:text-light-primary">
                {category.name}
              </span>
              <span className="font-label text-label-sm leading-none text-light-on-surface-variant">
                {formatNumber(category.productCount)} محصول
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
