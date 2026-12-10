import Link from 'next/link';
import type { Category } from '@/lib/catalog/types';

export function CategoryPills({
  categories,
  active,
}: {
  categories: Category[];
  active?: string;
}) {
  return (
    <div className="no-scrollbar -mx-4 flex gap-2 overflow-x-auto px-4 md:mx-0 md:flex-wrap md:px-0">
      <Link
        href="/products"
        aria-current={!active ? 'page' : undefined}
        className={
          !active
            ? 'shrink-0 rounded-full bg-light-primary px-4 py-2 font-label text-label-lg text-light-on-primary'
            : 'shrink-0 rounded-full border border-light-outline-variant/70 bg-light-surface-container-low px-4 py-2 font-label text-label-lg text-light-on-surface-variant transition-colors hover:border-honey hover:text-light-on-surface'
        }
      >
        همه محصولات
      </Link>
      {categories.map((category) => {
        const isActive = active === category.slug;
        return (
          <Link
            key={category.id}
            href={`/products?category=${category.slug}`}
            aria-current={isActive ? 'page' : undefined}
            className={
              isActive
                ? 'shrink-0 rounded-full bg-light-primary px-4 py-2 font-label text-label-lg text-light-on-primary'
                : 'shrink-0 rounded-full border border-light-outline-variant/70 bg-light-surface-container-low px-4 py-2 font-label text-label-lg text-light-on-surface-variant transition-colors hover:border-honey hover:text-light-on-surface'
            }
          >
            {category.name}
          </Link>
        );
      })}
    </div>
  );
}
