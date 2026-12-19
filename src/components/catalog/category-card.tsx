import Image from 'next/image';
import Link from 'next/link';
import { Icon } from '@/components/ui/icon';
import type { Category } from '@/lib/catalog/types';

export function CategoryCard({
  category,
  compact = false,
}: {
  category: Category;
  compact?: boolean;
}) {
  return (
    <Link
      href={`/products?category=${category.slug}`}
      className="group flex flex-col overflow-hidden rounded-[22px] rounded-tl-[10px] bg-light-surface-container-lowest shadow-xs ring-1 ring-light-outline-variant/55 transition-all hover:shadow-md hover:ring-honey/75"
    >
      <span className="relative block aspect-square w-full overflow-hidden bg-light-surface-container-low">
        <Image
          src={category.image}
          alt={category.name}
          fill
          sizes={compact ? '112px' : '(max-width: 768px) 50vw, 240px'}
          className="object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
        />
        <span
          className="pointer-events-none absolute inset-x-0 bottom-0 h-5 bg-gradient-to-t from-light-on-surface/10 to-transparent"
          aria-hidden
        />
      </span>
      {compact ? (
        <span className="relative z-10 -mt-3 flex flex-1 flex-col items-center justify-center gap-1 rounded-t-[18px] bg-light-surface-container-lowest px-3 pb-3 pt-2.5 text-center">
          <span
            className="h-0.5 w-5 rounded-full bg-honey/45 transition-all group-hover:w-7 group-hover:bg-honey"
            aria-hidden
          />
          <span className="whitespace-nowrap font-title text-label-lg text-light-on-surface transition-colors group-hover:text-light-primary">
            {category.name}
          </span>
        </span>
      ) : (
        <span className="relative z-10 -mt-3 flex flex-1 flex-col gap-1.5 rounded-t-[18px] bg-light-surface-container-lowest px-3.5 pb-3 pt-2.5">
          <span
            className="h-0.5 w-5 rounded-full bg-honey/45 transition-all group-hover:w-7 group-hover:bg-honey"
            aria-hidden
          />
          <span className="flex items-center justify-between gap-1">
            <span className="font-title text-title-md text-light-on-surface transition-colors group-hover:text-light-primary">
              {category.name}
            </span>
            <Icon
              name="arrow_back"
              className="shrink-0 text-[18px] text-light-on-surface-variant transition-colors group-hover:text-light-primary"
            />
          </span>
        </span>
      )}
    </Link>
  );
}
