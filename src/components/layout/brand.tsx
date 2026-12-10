import Link from 'next/link';

export const mainLinks = [
  { href: '/', label: 'خانه' },
  { href: '/products', label: 'محصولات' },
  { href: '/categories', label: 'دسته‌بندی‌ها' },
  { href: '/tracking', label: 'پیگیری سفارش' },
];

export function Logo({
  size = 'md',
  onDark = false,
}: {
  size?: 'sm' | 'md' | 'lg';
  onDark?: boolean;
}) {
  const dot = size === 'lg' ? 'h-2.5 w-2.5' : size === 'sm' ? 'h-2 w-2' : 'h-2 w-2 md:h-2.5 md:w-2.5';
  const text =
    size === 'lg'
      ? 'text-headline-md'
      : size === 'sm'
        ? 'text-title-md'
        : 'text-headline-md';

  return (
    <Link href="/" className="flex items-center gap-2 md:gap-2.5" aria-label="هاما کالا، خانه">
      <span
        className={`inline-block rounded-full ${dot} ${onDark ? 'bg-honey-bright' : 'bg-honey'}`}
        aria-hidden
      />
      <span
        className={`font-headline ${text} ${onDark ? 'text-light-on-primary' : 'text-light-on-surface'}`}
      >
        هاما کالا
      </span>
    </Link>
  );
}
