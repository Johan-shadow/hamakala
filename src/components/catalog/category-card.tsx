import Image from 'next/image';
import Link from 'next/link';
import type { Category } from '@/lib/catalog/types';
import { formatNumber } from '@/lib/format';

export function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/products?category=${category.slug}`}
      className="card-sheet group relative flex min-w-36 flex-col overflow-hidden md:min-w-0"
    >
      <span className="relative block aspect-[4/3] w-full overflow-hidden bg-light-surface-container">
        <Image
          src={category.image}
          alt=""
          fill
          sizes="(max-width: 768px) 144px, 240px"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.05]"
        />
        <span className="absolute inset-0 bg-gradient-to-t from-light-primary/85 via-light-primary/25 to-transparent" aria-hidden />
        <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-2 p-3">
          <span className="font-title text-title-md text-white drop-shadow-sm">{category.name}</span>
        </span>
      </span>
      <span className="flex items-center justify-between gap-2 px-3 py-2.5">
        <span className="font-body text-label-sm text-light-on-surface-variant">
          {formatNumber(category.productCount)} محصول
        </span>
        <span className="font-label text-label-sm text-light-secondary">مشاهده</span>
      </span>
    </Link>
  );
}
