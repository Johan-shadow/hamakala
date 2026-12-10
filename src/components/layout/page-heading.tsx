import Link from 'next/link';
import { Icon } from '@/components/ui/icon';

export function SectionHeading({
  title,
  href,
  linkLabel,
}: {
  title: string;
  href?: string;
  linkLabel?: string;
}) {
  return (
    <div className="flex items-center justify-between gap-3">
      <h2 className="font-headline text-headline-md text-light-on-surface">{title}</h2>
      {href && linkLabel ? (
        <Link
          href={href}
          className="inline-flex items-center gap-1 font-label text-label-lg text-light-on-surface-variant transition-colors hover:text-light-primary"
        >
          <span>{linkLabel}</span>
          <Icon name="arrow_back" className="text-[18px]" />
        </Link>
      ) : null}
    </div>
  );
}

export function PageIntro({
  eyebrow,
  title,
  description,
  count,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  count?: string;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      {eyebrow ? (
        <span className="font-label text-label-sm text-light-secondary">{eyebrow}</span>
      ) : null}
      <div className="flex items-baseline justify-between gap-3">
        <h1 className="font-headline text-headline-lg text-light-on-surface">{title}</h1>
        {count ? (
          <span className="font-body text-body-md tabular-nums text-light-on-surface-variant">
            {count}
          </span>
        ) : null}
      </div>
      {description ? (
        <p className="max-w-xl font-body text-body-md leading-relaxed text-light-on-surface-variant">
          {description}
        </p>
      ) : null}
    </div>
  );
}
