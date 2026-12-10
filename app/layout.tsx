import type { Metadata } from 'next';
import { Noto_Naskh_Arabic, Vazirmatn } from 'next/font/google';
import './globals.css';
import { StoreProvider } from '@/context/StoreContext';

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
  title: 'هاما کالا | فروشگاه خوراکی‌های اصیل',
  description:
    'فروشگاه اینترنتی هاما کالا؛ عرضه مستقیم عسل طبیعی کوهستان، شیرینی سنتی خوانساری، کشمش و گردوی تازه.',
  openGraph: {
    title: 'هاما کالا | فروشگاه خوراکی‌های اصیل',
    description:
      'فروشگاه اینترنتی هاما کالا؛ عرضه مستقیم عسل طبیعی کوهستان، شیرینی سنتی خوانساری، کشمش و گردوی تازه.',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'هاما کالا | فروشگاه خوراکی‌های اصیل',
    description:
      'فروشگاه اینترنتی هاما کالا؛ عرضه مستقیم عسل طبیعی کوهستان، شیرینی سنتی خوانساری، کشمش و گردوی تازه.',
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" className={`${notoNaskh.variable} ${vazirmatn.variable}`}>
      <body
        suppressHydrationWarning
        className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-honey/20"
      >
        <StoreProvider>{children}</StoreProvider>
      </body>
    </html>
  );
}
