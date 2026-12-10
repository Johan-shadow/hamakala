export type CategoryId = 'honey' | 'sweets' | 'raisins' | 'walnuts';

export interface ProductWeightOption {
  id: '500g' | '1000g';
  grams: number;
  shortLabel: string;
  fullLabel: string;
  specLabel: string;
  price: number;
}

export interface Product {
  id: string;
  slug: CategoryId;
  name: string;
  categoryId: CategoryId;
  categoryName: string;
  description: string;
  packaging: string;
  image: string;
  gallery: string[];
  weighted: boolean;
  weights?: ProductWeightOption[];
  fixedPackLabel?: string;
  fixedSpecWeight?: string;
  fixedPrice?: number;
}

export interface CategoryInfo {
  id: CategoryId;
  name: string;
  image: string;
}

export const IMAGES = {
  heroMain:
    'https://lh3.googleusercontent.com/aida/ALJJyrD1WpqJWplydp1d93TDdnNgi-ICk7URdVMIsGp8XnmLYWC-27TWiuysbdg_vElHNsOi9VsZFM6O1tMDKPG0quNvoUXVJWUolWMESfBgUUQd0fX-WMwR-EbfwJl7xFz_F_Y69OBpfuIOtbjHAiO3LRposvUTcYQYqLK24rgmR13cOElLec5u15lSVTxY22zlkFGF28vteY2sh-mtrgXwTfjYQdz9pYFGi-tGywh-J-wQhudYBkErjx1FZw',
  honeyPour:
    'https://lh3.googleusercontent.com/aida/ALJJyrBiDXGyhjZNsK31l9vDzm7mdR_ID_dp8DAYm96S-KP9ThketXqFI1VffFv_skhxtqBBsT3ldfXJBE5iVuSv4ptKFm2qYanOswHfkfwvm2RYwaV1OmaYhwoqBop1ZvwAV-w9wCmcd1rZQwwni0ZHSXIadV1nTg1HmeCzwku_A5cI3hThX-cQA8yXGlNvYlnnVQrxBEMkfKfxn2dj5J7e0WYAvpDSwGk93l454G-ToLYKhltEVnBRs8lyFaE5Qg',
  honey:
    'https://lh3.googleusercontent.com/aida/ALJJyrCWXDK0pgGtdHl5lxqykDOTCinFAiu7DzXTTyOazBc4jykxO4mdnPInDz5-EhNbC6RCzLwlKvsEiAetkDesApSQ7gMy6EuyqxbXk3Cv6qM9RsQScLLDir2XXDZByPkARD1PubruWvfkW-ShcQ7nI_qz8rO7-GbMp5aAipmgZbV9wLotbHjr9DIbVf0XqAZ_JwFoNt9Sx3Wfydw21kKetShaQxS5MmHYsJ404N9K3nLVS7vLnINOwn68',
  sweets:
    'https://lh3.googleusercontent.com/aida/ALJJyrBj53pTe__yzYAnb6ZaE3vpmLUZ02tdXm_YbqEormBXZakWB1TTE07qLJtAl7-gUoYzkIdxQMnrCn9dCxpbNNTSQY88OyEcPKszbGVbOUjo7hCPBXs8bKDXpi5j2kbyp176ltuMR5KahPmQr4p9OPu8QmX-zBpegwwhbyYC7nJeNBWrvLbbWODVhB2hSuUZW_4Zxv5vvx0a_LQxeGgUiwpbsgC53R0EVBThmm3-avXPBhEfddn0j_uY7sfE',
  raisins:
    'https://lh3.googleusercontent.com/aida/ALJJyrD84yRcKXNgPsnM285mMC-BzEodmRZ4kAFI94K6CTk1S5X0fDmYBBgGai2aI5QT3dkb15w-4CZ7Bnqj6-xG8Q6VBYV2fWvjtMx3JhlYqCJdkadPtLgYf9V5p36_9a7CXK3CH4kkE-gCSOugrBL5eRiUQmMBGoJJM_XLvq---bKpx1nVOuo1r1flQjqAVzWPzf3a6HM4P_SGP1qolw1RZ40Ie-a1LIaeJdJ5lrQYp3GCutmxjDVeUHwnS_o',
  walnuts:
    'https://lh3.googleusercontent.com/aida/ALJJyrCWTJqIyyq2MrBBnmx5-Vw_L1A8IOxLE9qaihNuKs1hBQjROdwGbFadl4nZpD8JbeDbp9Vp8KljI7LcCgcs35JRFXfkpCyW_rSiJFFUgf4sO0kRuHqn_4g3HZvsYSZeN1GauxDj810UVif7HVV5zPZNaa9GkrBuI4WyXSSdJtxi2DWa4dnc9I5DRgbaehRf2fis1_nxMOD72CwBr9bTqnKcVM-e5fJopH8M-uNpXlL1-B7V8PWJPkl4BQ',
} as const;

export const CATEGORIES: CategoryInfo[] = [
  { id: 'honey', name: 'عسل', image: IMAGES.honey },
  { id: 'sweets', name: 'شیرینی خوانساری', image: IMAGES.sweets },
  { id: 'raisins', name: 'کشمش', image: IMAGES.raisins },
  { id: 'walnuts', name: 'گردو', image: IMAGES.walnuts },
];

export const PRODUCTS: Product[] = [
  {
    id: 'honey',
    slug: 'honey',
    name: 'عسل طبیعی',
    categoryId: 'honey',
    categoryName: 'عسل',
    description:
      'عسل خالص و طبیعی با طعم ملایم و عطر گیاهان کوهستانی، عرضه‌شده در بسته‌بندی شیشه‌ای بهداشتی.',
    packaging: 'ظرف شیشه‌ای',
    image: IMAGES.honey,
    gallery: [IMAGES.honey, IMAGES.honeyPour],
    weighted: true,
    weights: [
      {
        id: '500g',
        grams: 500,
        shortLabel: 'نیم کیلو',
        fullLabel: 'نیم کیلو (۵۰۰ گرم)',
        specLabel: '۵۰۰ گرم',
        price: 480000,
      },
      {
        id: '1000g',
        grams: 1000,
        shortLabel: 'یک کیلو',
        fullLabel: 'یک کیلو (۱ کیلوگرم)',
        specLabel: '۱ کیلوگرم',
        price: 920000,
      },
    ],
  },
  {
    id: 'sweets',
    slug: 'sweets',
    name: 'شیرینی خوانساری',
    categoryId: 'sweets',
    categoryName: 'شیرینی خوانساری',
    description:
      'شیرینی سنتی و ترد خوانساری پخته‌شده با دستور اصیل، هل طبیعی و مغز تازه، در بسته‌بندی ویژه.',
    packaging: 'جعبه بهداشتی',
    image: IMAGES.sweets,
    gallery: [IMAGES.sweets, IMAGES.heroMain],
    weighted: false,
    fixedPackLabel: 'بسته ۴۰۰ گرمی',
    fixedSpecWeight: '۴۰۰ گرم',
    fixedPrice: 320000,
  },
  {
    id: 'raisins',
    slug: 'raisins',
    name: 'کشمش',
    categoryId: 'raisins',
    categoryName: 'کشمش',
    description:
      'کشمش پلویی و آفتابی دست‌چین بدون تیزاب و مواد نگهدارنده، با طعمی شیرین و بافتی نرم و تازه.',
    packaging: 'بسته‌بندی زیپ‌کیپ',
    image: IMAGES.raisins,
    gallery: [IMAGES.raisins, IMAGES.heroMain],
    weighted: true,
    weights: [
      {
        id: '500g',
        grams: 500,
        shortLabel: 'نیم کیلو',
        fullLabel: 'نیم کیلو (۵۰۰ گرم)',
        specLabel: '۵۰۰ گرم',
        price: 240000,
      },
      {
        id: '1000g',
        grams: 1000,
        shortLabel: 'یک کیلو',
        fullLabel: 'یک کیلو (۱ کیلوگرم)',
        specLabel: '۱ کیلوگرم',
        price: 460000,
      },
    ],
  },
  {
    id: 'walnuts',
    slug: 'walnuts',
    name: 'گردو',
    categoryId: 'walnuts',
    categoryName: 'گردو',
    description:
      'گردوی تازه باغی با مغز پر، چرب و خوش‌طعم، دست‌چین‌شده از بهترین باغ‌های کوهستانی.',
    packaging: 'کیسه پارچه‌ای و بهداشتی',
    image: IMAGES.walnuts,
    gallery: [IMAGES.walnuts, IMAGES.heroMain],
    weighted: true,
    weights: [
      {
        id: '500g',
        grams: 500,
        shortLabel: 'نیم کیلو',
        fullLabel: 'نیم کیلو (۵۰۰ گرم)',
        specLabel: '۵۰۰ گرم',
        price: 590000,
      },
      {
        id: '1000g',
        grams: 1000,
        shortLabel: 'یک کیلو',
        fullLabel: 'یک کیلو (۱ کیلوگرم)',
        specLabel: '۱ کیلوگرم',
        price: 1140000,
      },
    ],
  },
];

export const SHIPPING_FEE = 45000;

export const HERO_SLIDES = [
  {
    id: 'main',
    title: 'طعم اصیل طبیعت',
    subtitle: 'عسل طبیعی، شیرینی خوانساری، کشمش و گردوی تازه',
    ctaLabel: 'ورود به فروشگاه',
    href: '/products',
    image: IMAGES.heroMain,
    alt: 'عسل طبیعی و خوراکی‌های اصیل هاما کالا',
  },
  {
    id: 'honey',
    title: 'عسل طبیعی کوهستان',
    subtitle: 'عسل خالص با عطر گیاهان کوهستانی در ظرف شیشه‌ای',
    ctaLabel: 'مشاهده عسل',
    href: '/products/honey',
    image: IMAGES.honeyPour,
    alt: 'عسل طبیعی کوهستان هاما کالا',
  },
  {
    id: 'sweets',
    title: 'شیرینی سنتی خوانساری',
    subtitle: 'پخت تازه با دستور اصیل و بسته‌بندی ویژه',
    ctaLabel: 'مشاهده محصولات',
    href: '/products/sweets',
    image: IMAGES.sweets,
    alt: 'شیرینی سنتی خوانساری',
  },
];

export function toPersianDigits(value: number | string): string {
  const digits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(value).replace(/\d/g, (d) => digits[Number(d)]);
}

export function formatToman(amount: number): string {
  return `${amount.toLocaleString('fa-IR')} تومان`;
}

export function getProductBySlug(slug: string): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug || p.id === slug);
}

export function getProductVariantDetails(
  product: Product,
  weightId?: '500g' | '1000g'
): {
  variantKey: string;
  weightLabel: string;
  shortWeightLabel: string;
  unitPrice: number;
} {
  if (product.weighted && product.weights && product.weights.length > 0) {
    const selected =
      product.weights.find((w) => w.id === weightId) ?? product.weights[0];
    return {
      variantKey: `${product.id}:${selected.id}`,
      weightLabel: `وزن: ${selected.fullLabel}`,
      shortWeightLabel: selected.specLabel,
      unitPrice: selected.price,
    };
  }
  return {
    variantKey: `${product.id}:pack`,
    weightLabel: product.fixedPackLabel ?? '۱ بسته',
    shortWeightLabel: product.fixedSpecWeight ?? '۴۰۰ گرم',
    unitPrice: product.fixedPrice ?? 0,
  };
}
