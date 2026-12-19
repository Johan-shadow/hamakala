import type { Metadata } from 'next';
import { Noto_Naskh_Arabic, Vazirmatn } from 'next/font/google';
import './globals.css';
import { Providers } from '@/components/providers';
import { JsonLd } from '@/components/seo/json-ld';
import {
  DEFAULT_OG_IMAGE,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  SITE_URL,
  jsonLdGraph,
  organizationSchema,
  siteNavigationSchema,
  websiteSchema,
} from '@/lib/seo';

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
  metadataBase: new URL(SITE_URL),
  applicationName: SITE_NAME,
  title: {
    default: SITE_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  keywords: [
    'هاما کالا',
    'Hama Kala',
    'Khansar products',
    'خرید از خوانسار',
    'محصولات خوانسار',
    'عسل طبیعی خوانسار',
    'نان خوانساری',
    'مغز گردو خوانسار',
    'مغز بادام خوانسار',
    'کشمش خوانسار',
    'آلو خورشتی خوانسار',
    'برگه زردآلو خوانسار',
    'خشکبار خوانسار',
    'خرید آنلاین خوراکی خوانسار',
  ],
  authors: [{ name: SITE_NAME, url: SITE_URL }],
  creator: SITE_NAME,
  publisher: SITE_NAME,
  category: 'خرید آنلاین خوراکی و خشکبار',
  ...(process.env.GOOGLE_SITE_VERIFICATION
    ? { verification: { google: process.env.GOOGLE_SITE_VERIFICATION } }
    : {}),
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-image-preview': 'large',
      'max-snippet': -1,
      'max-video-preview': -1,
    },
  },
  openGraph: {
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME,
    locale: 'fa_IR',
    type: 'website',
    images: [{ url: DEFAULT_OG_IMAGE, alt: 'خوراکی‌های اصیل خوانسار در هاما کالا' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: SITE_TITLE,
    description: SITE_DESCRIPTION,
    images: [DEFAULT_OG_IMAGE],
  },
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
        <JsonLd data={jsonLdGraph([organizationSchema(), websiteSchema(), siteNavigationSchema()])} />
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}
