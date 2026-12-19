import type { Metadata } from 'next';
import type { Category, ProductSummary } from '@/lib/catalog/types';
import { mainLinks } from '@/lib/navigation';

export const SITE_NAME = 'هاما کالا';
export const SITE_TITLE = 'هاما کالا | خوراکی‌های اصیل خوانسار';
export const SITE_DESCRIPTION =
  'هاما کالا؛ فروشگاه آنلاین خوراکی‌های اصیل خوانسار شامل عسل طبیعی، نان خوانساری، مغز گردو، مغز بادام، کشمش، آلو، برگه زردآلو و آجیل با ارسال مستقیم از خوانسار و قم به سراسر ایران.';
export const DEFAULT_OG_IMAGE = '/images/home/editorial-nuts.webp';
export const ORGANIZATION_ID = '#organization';

const PRODUCTION_URL = 'https://hamashop.vercel.app';

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_APP_URL?.trim();
  const isLocal = explicit ? /^https?:\/\/(localhost|127\.0\.0\.1)/.test(explicit) : false;
  if (explicit && (process.env.NODE_ENV !== 'production' || !isLocal)) {
    return explicit.replace(/\/+$/, '');
  }
  return PRODUCTION_URL;
}

export const SITE_URL = resolveSiteUrl();

export function absoluteUrl(path = '/') {
  if (/^https?:\/\//.test(path)) return path;
  return `${SITE_URL}${path.startsWith('/') ? path : `/${path}`}`;
}

const INDEX_ROBOTS: Metadata['robots'] = {
  index: true,
  follow: true,
  googleBot: {
    index: true,
    follow: true,
    'max-image-preview': 'large',
    'max-snippet': -1,
    'max-video-preview': -1,
  },
};

const NOINDEX_ROBOTS: Metadata['robots'] = {
  index: false,
  follow: true,
};

export function pageMetadata({
  title,
  description,
  path,
  keywords,
  image = DEFAULT_OG_IMAGE,
  imageAlt,
  noIndex = false,
  absoluteTitle = false,
}: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  image?: string;
  imageAlt?: string;
  noIndex?: boolean;
  absoluteTitle?: boolean;
}): Metadata {
  const url = absoluteUrl(path);
  const socialTitle = absoluteTitle ? title : `${title} | ${SITE_NAME}`;
  const imageUrl = absoluteUrl(image);

  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    ...(keywords && keywords.length > 0 ? { keywords } : {}),
    alternates: { canonical: url },
    robots: noIndex ? NOINDEX_ROBOTS : INDEX_ROBOTS,
    openGraph: {
      title: socialTitle,
      description,
      url,
      siteName: SITE_NAME,
      locale: 'fa_IR',
      type: 'website',
      images: [{ url: imageUrl, alt: imageAlt ?? title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: socialTitle,
      description,
      images: [imageUrl],
    },
  };
}

type JsonLdNode = Record<string, unknown>;

export function organizationSchema(): JsonLdNode {
  return {
    '@type': 'Organization',
    '@id': `${SITE_URL}/${ORGANIZATION_ID}`,
    name: SITE_NAME,
    alternateName: 'Hamakala',
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    logo: {
      '@type': 'ImageObject',
      url: absoluteUrl('/images/brand/logo.png'),
      width: 512,
      height: 512,
    },
    email: 'mirshah85seyed@gmail.com',
    telephone: '+989124527089',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'قم',
      addressRegion: 'قم',
      addressCountry: 'IR',
    },
    areaServed: { '@type': 'Country', name: 'ایران' },
    sameAs: ['https://eitaa.com/hamakala'],
  };
}

export function websiteSchema(): JsonLdNode {
  return {
    '@type': 'WebSite',
    '@id': `${SITE_URL}/#website`,
    name: SITE_NAME,
    alternateName: ['Hamakala', 'Hama Kala', 'هاماکالا'],
    url: SITE_URL,
    description: SITE_DESCRIPTION,
    inLanguage: 'fa-IR',
    publisher: { '@id': `${SITE_URL}/${ORGANIZATION_ID}` },
  };
}

export function siteNavigationSchema(): JsonLdNode {
  return {
    '@type': 'ItemList',
    '@id': `${SITE_URL}/#navigation`,
    name: 'ناوبری اصلی هاما کالا',
    itemListElement: mainLinks.map((link, index) => ({
      '@type': 'SiteNavigationElement',
      position: index + 1,
      name: link.label,
      url: absoluteUrl(link.href),
    })),
  };
}

export function breadcrumbSchema(items: { name: string; path: string }[]): JsonLdNode {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function itemListSchema({
  name,
  items,
}: {
  name: string;
  items: { name: string; path: string }[];
}): JsonLdNode {
  return {
    '@type': 'ItemList',
    name,
    numberOfItems: items.length,
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      url: absoluteUrl(item.path),
      name: item.name,
    })),
  };
}

export function productSchema(product: ProductSummary): JsonLdNode {
  const url = absoluteUrl(`/products/${product.slug}`);
  const images = (product.gallery.length > 0 ? product.gallery : [product.image]).map((image) =>
    absoluteUrl(image)
  );

  return {
    '@type': 'Product',
    '@id': `${url}#product`,
    name: product.name,
    description: product.description,
    image: images,
    url,
    category: product.category.name,
    brand: { '@type': 'Brand', name: SITE_NAME },
    offers: product.options.map((option) => ({
      '@type': 'Offer',
      name: option.label,
      price: option.price * 10,
      priceCurrency: 'IRR',
      availability:
        option.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
      itemCondition: 'https://schema.org/NewCondition',
      url,
      seller: { '@id': `${SITE_URL}/${ORGANIZATION_ID}` },
    })),
  };
}

export function categoryListItems(categories: Category[]) {
  return categories.map((category) => ({
    name: category.name,
    path: `/categories?category=${category.slug}`,
  }));
}

export function jsonLdGraph(nodes: JsonLdNode[]) {
  return { '@context': 'https://schema.org', '@graph': nodes };
}
