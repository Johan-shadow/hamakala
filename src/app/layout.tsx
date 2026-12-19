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
    default: 'هاما کالا | خوراکی‌های اصیل خوانسار',
    template: '%s | هاما کالا',
  },
  description:
    'آنلاین شاپ هاما کالا؛ عرضه مستقیم عسل طبیعی، نان خوانساری، مغز گردو، بادام، کشمش، آلو و برگه زردآلو از خوانسار به قیمت تولیدی.',
  openGraph: {
    title: 'هاما کالا | خوراکی‌های اصیل خوانسار',
    description:
      'عسل طبیعی، نان خوانساری، مغز گردو، بادام، کشمش و خشکبار خوانسار مستقیم از تولیدکنندگان به قیمت تولیدی.',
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
      <head>
        <link
          rel="preload"
          href="/fonts/material-symbols-outlined.woff2"
          as="font"
          type="font/woff2"
          crossOrigin="anonymous"
        />
      </head>
      <body
        className="bg-light-surface text-light-on-surface font-body antialiased selection:bg-honey/20"
        suppressHydrationWarning
      >
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
