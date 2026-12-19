import { MobileNav } from '@/components/layout/mobile-nav';
import { SiteFooter } from '@/components/layout/site-footer';

const baseFrame =
  'relative z-10 mx-auto flex w-full flex-col bg-light-surface-container-lowest md:my-6 md:rounded-3xl md:border md:border-light-outline-variant/50 md:shadow-sm';

export function PageShell({
  children,
  footer = false,
  mobileNav = true,
  clip = false,
  frameClassName = 'max-w-md min-h-[884px]',
}: {
  children: React.ReactNode;
  footer?: boolean;
  mobileNav?: boolean;
  clip?: boolean;
  frameClassName?: string;
}) {
  return (
    <div className="relative isolate min-h-screen bg-light-surface">
      <div aria-hidden className="page-backdrop pointer-events-none fixed inset-0 -z-10 hidden md:block" />
      <div className={`${baseFrame} ${clip ? 'overflow-hidden' : ''} ${frameClassName}`}>
        {children}
        {footer ? <SiteFooter /> : null}
      </div>
      {mobileNav ? <MobileNav /> : null}
    </div>
  );
}
