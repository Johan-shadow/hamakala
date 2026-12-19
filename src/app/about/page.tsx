import type { Metadata } from 'next';
import Image from 'next/image';
import { PageHeader } from '@/components/layout/page-header';
import { PageShell } from '@/components/layout/page-shell';
import { JsonLd } from '@/components/seo/json-ld';
import { Icon } from '@/components/ui/icon';
import { breadcrumbSchema, jsonLdGraph, pageMetadata } from '@/lib/seo';

export const metadata: Metadata = pageMetadata({
  title: 'درباره هاما کالا | عرضه مستقیم خوراکی‌های خوانسار',
  description:
    'هاما کالا؛ آنلاین شاپ مستقر در قم که عسل طبیعی، نان خوانساری، مغزیجات و خشکبار خوانسار را مستقیم از تولیدی‌ها با قیمت تولیدی و بسته‌بندی بهداشتی عرضه می‌کند.',
  path: '/about',
  keywords: [
    'درباره هاما کالا',
    'فروشگاه محصولات خوانسار',
    'خرید مستقیم از خوانسار',
    'عسل طبیعی خوانسار',
    'نان خوانساری',
    'خشکبار خوانسار',
    'قیمت تولیدی خوانسار',
  ],
  image: '/images/about/about-hero.webp',
  imageAlt: 'محصولات طبیعی هاما کالا از خوانسار',
});

const pillars = [
  {
    icon: 'verified',
    title: 'تامین مستقیم از تولیدی‌های خوانسار',
    text: 'خرید بی‌واسطه عسل، خشکبار، مغزیجات و نان سنتی از باغداران و تولیدکنندگان معتبر شهرستان خوانسار.',
  },
  {
    icon: 'sell',
    title: 'قیمت تولیدی و منصفانه',
    text: 'حذف واسطه‌ها برای ارائه کیفیت ممتاز با نرخ تولیدی به مشتریان در سراسر کشور.',
  },
  {
    icon: 'local_shipping',
    title: 'بسته‌بندی و ارسال از قم',
    text: 'ارسال منظم و ایمن سفارش‌ها از شهر قم به تمام شهرهای ایران.',
  },
];

export default function AboutPage() {
  return (
    <PageShell
      footer
      clip
      frameClassName="max-w-md md:min-h-[884px] md:max-w-3xl lg:max-w-5xl"
    >
      <JsonLd
        data={jsonLdGraph([
          breadcrumbSchema([
            { name: 'خانه', path: '/' },
            { name: 'درباره ما', path: '/about' },
          ]),
        ])}
      />
      <PageHeader className="px-page-margin pt-gutter-md pb-gutter-md" />

      <main className="flex flex-col gap-gutter-xl px-page-margin pb-gutter-xl pt-gutter-lg">
        <section aria-label="معرفی هاما کالا" className="flex flex-col gap-gutter-md">
          <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-light-outline-variant/50 bg-light-surface-container-low">
            <Image
              src="/images/about/about-hero.webp"
              alt="محصولات طبیعی هاما کالا از خوانسار"
              fill
              priority
              sizes="(max-width: 768px) 100vw, 1024px"
              className="object-cover"
            />
            <div
              className="absolute inset-0 bg-gradient-to-t from-light-primary/85 via-light-primary/35 to-transparent"
              aria-hidden
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-1.5 p-gutter-lg">
              <span className="inline-flex w-fit rounded-full bg-honey/90 px-2.5 py-0.5 font-label text-label-sm text-light-primary">
                قم · خوانسار
              </span>
              <h1 className="font-display text-display-lg-mobile leading-tight text-light-on-primary">
                درباره هاما کالا
              </h1>
            </div>
          </div>

          <div className="flex flex-col gap-gutter-sm rounded-3xl border border-light-outline-variant/50 bg-light-surface-container-low/70 p-gutter-lg">
            <h2 className="font-headline text-headline-md text-light-on-surface">
              اصالت خوانسار، قیمت مستقیم تولیدی
            </h2>
            <p className="text-pretty font-body text-body-lg leading-relaxed text-light-on-surface-variant">
              آنلاین شاپ هاما کالا، یک فروشگاه اینترنتی مستقر در شهر قم است که محصولات طبیعی و
              باکیفیت شهرستان خوانسار در استان اصفهان را به‌صورت مستقیم از تولیدی‌ها خریداری و عرضه
              می‌کند.
            </p>
            <p className="text-pretty font-body text-body-md leading-relaxed text-light-on-surface-variant">
              قیمت‌های عرضه‌شده در این آنلاین شاپ قیمت‌های تولیدی است و ما همواره در تلاشیم محصولی
              اصیل، تازه و باکیفیت را با قیمت مناسب تولیدی به دست مشتریان عزیزمان در شهرهای مختلف
              برسانیم.
            </p>
          </div>
        </section>

        <section aria-label="ارزش‌های هاما کالا" className="grid grid-cols-1 gap-gutter-sm">
          {pillars.map((pillar) => (
            <div
              key={pillar.title}
              className="flex items-start gap-gutter-md rounded-2xl border border-light-outline-variant/60 bg-light-surface-container-lowest p-gutter-md"
            >
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-light-secondary-container text-light-secondary">
                <Icon name={pillar.icon} className="text-[20px]" />
              </span>
              <div className="flex flex-col gap-0.5">
                <h3 className="font-title text-title-md text-light-on-surface">{pillar.title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{pillar.text}</p>
              </div>
            </div>
          ))}
        </section>

        <section
          aria-label="کانال و پشتیبانی ایتا"
          className="flex flex-col gap-gutter-md rounded-3xl bg-light-primary p-gutter-lg text-light-on-primary"
        >
          <div className="flex flex-col gap-1">
            <span className="font-label text-label-sm text-honey-bright">ارتباط سریع در ایتا</span>
            <h2 className="font-headline text-headline-md text-light-on-primary">
              کانال و پشتیبانی هاما کالا
            </h2>
            <p className="font-body text-body-md text-light-on-primary/80">
              برای مشاهده بارهای تازه، اطلاع از موجودی محصولات و ثبت سفارش یا پیگیری، در کانال ایتا
              همراه ما باشید.
            </p>
          </div>

          <div className="flex flex-col gap-gutter-sm">
            <a
              href="https://eitaa.com/hamakala"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-honey-bright px-gutter-lg py-2.5 font-label text-label-lg text-light-primary transition-colors hover:bg-honey"
            >
              <Icon name="campaign" className="text-[20px]" />
              <span className="font-label text-label-lg">عضویت در کانال ایتا</span>
            </a>

            <div className="flex items-center justify-between rounded-2xl border border-light-on-primary/15 bg-light-primary-container px-gutter-md py-3">
              <span className="font-label text-label-sm text-light-on-primary/75">
                آیدی پشتیبانی ایتا
              </span>
              <span dir="ltr" className="font-label text-label-lg text-honey-bright">
                @Yasss1356
              </span>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}
