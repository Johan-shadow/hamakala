import type { Metadata } from 'next';
import { Noto_Naskh_Arabic, Vazirmatn } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';

const notoNaskh = Noto_Naskh_Arabic({
  subsets: ['arabic'],
  weight: ['600', '700'],
  variable: '--font-noto-naskh',
  display: 'swap',
});

const vazirmatn = Vazirmatn({
  subsets: ['arabic'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-vazirmatn',
  display: 'swap',
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000'),
  title: {
    default: 'هاما کالا | خوراکی‌های اصیل ایرانی',
    template: '%s | هاما کالا',
  },
  description:
    'فروشگاه اینترنتی هاما کالا؛ عسل طبیعی کوهستان، شیرینی سنتی خوانساری، کشمش آفتابی و گردوی تازه.',
  openGraph: {
    title: 'هاما کالا | خوراکی‌های اصیل ایرانی',
    description:
      'عسل طبیعی، شیرینی خوانساری، کشمش و گردوی تازه؛ عرضه مستقیم از باغ و کارگاه.',
    type: 'website',
    locale: 'fa_IR',
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html
      lang="fa"
      dir="rtl"
      className={`${notoNaskh.variable} ${vazirmatn.variable}`}
      suppressHydrationWarning
    >
      <body
        className="bg-light-surface text-light-on-surface font-body antialiased"
        suppressHydrationWarning
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
