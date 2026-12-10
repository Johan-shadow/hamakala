import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import { AuthForm } from '@/components/auth/auth-form';
import { PageShell } from '@/components/layout/page-shell';
import { safeNextPath } from '@/lib/auth/redirect';
import { getCurrentUser } from '@/lib/auth/session';

export const metadata: Metadata = {
  title: 'ورود و ثبت‌نام',
  description: 'ورود یا ثبت‌نام با شماره موبایل و کد تایید در هاما کالا.',
};

export const dynamic = 'force-dynamic';

export default async function AuthPage({
  searchParams,
}: {
  searchParams: Promise<{ next?: string }>;
}) {
  const { next } = await searchParams;
  const nextPath = safeNextPath(next, '/');
  const user = await getCurrentUser();

  if (user) {
    redirect(nextPath);
  }

  return (
    <PageShell>
      <div className="mx-auto flex max-w-3xl flex-col gap-4 py-2 md:py-6">
        <div className="text-center">
          <span className="font-label text-label-sm text-light-secondary">هاما کالا</span>
          <h2 className="mt-1 font-headline text-headline-md text-light-on-surface">
            برای تکمیل سفارش وارد شوید
          </h2>
          <p className="mx-auto mt-1 max-w-md font-body text-body-md leading-relaxed text-light-on-surface-variant">
            شماره موبایل شما شناسه حساب و شماره پیگیری سفارش است. سبد خرید فعلی شما پس از ورود
            حفظ می‌شود.
          </p>
        </div>
        <AuthForm nextPath={nextPath} />
      </div>
    </PageShell>
  );
}
