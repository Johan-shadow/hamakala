import type { Metadata } from "next"
import Image from "next/image"
import Link from "next/link"
import { CategoryCard } from "@/components/catalog/category-card"
import { ProductCard } from "@/components/catalog/product-card"
import { HeroSlider } from "@/components/home/hero-slider"
import { PageShell } from "@/components/layout/page-shell"
import { JsonLd } from "@/components/seo/json-ld"
import { Icon } from "@/components/ui/icon"
import { getCategories, getProducts } from "@/lib/catalog/service"
import { itemListSchema, jsonLdGraph, pageMetadata } from "@/lib/seo"

export const dynamic = "force-dynamic"

export const metadata: Metadata = {
   ...pageMetadata({
      title: "هاما کالا | خرید عسل طبیعی و نان خوانساری از خوانسار",
      description: "خرید آنلاین عسل طبیعی، نان خوانساری، مغز گردو، مغز بادام، کشمش، آلو خورشتی و برگه زردآلو مستقیم از خوانسار با قیمت تولیدی و ارسال به سراسر ایران از هاما کالا.",
      path: "/",
      absoluteTitle: true,
      keywords: [
         "خرید عسل طبیعی خوانسار",
         "نان خوانساری",
         "خرید نان خوانساری",
         "محصولات خوانسار",
         "خشکبار خوانسار",
         "مغز گردو خوانسار",
         "مغز بادام خوانسار",
         "کشمش خوانسار",
         "آلو خورشتی خوانسار",
         "برگه زردآلو خوانسار",
         "Khansar products",
         "هاما کالا",
      ],
      imageAlt: "خوراکی‌های اصیل خوانسار؛ عسل، نان خوانساری و مغزیجات",
   }),
   other: { enamad: "359261860" },
}

const featuredSlugs = ["asal-gavan", "non-khansari", "gerdo-sefid", "badam"]

const values = [
   {
      icon: "verified",
      title: "تامین مستقیم از خوانسار",
      text: "خرید بی‌واسطه از تولیدکنندگان و زنبورداران بومی خوانسار",
   },
   {
      icon: "sell",
      title: "قیمت تولیدی واقعی",
      text: "حذف واسطه‌ها برای عرضه محصولات طبیعی با منصفانه‌ترین قیمت",
   },
   {
      icon: "local_shipping",
      title: "ارسال مطمئن از قم",
      text: "بسته‌بندی بهداشتی و ارسال منظم به سراسر کشور از انبار قم",
   },
]

export default async function HomePage() {
   const [categories, products] = await Promise.all([getCategories(), getProducts()])
   const bySlug = new Map(products.map((product) => [product.slug, product]))
   const featured = featuredSlugs.map((slug) => bySlug.get(slug)).filter((product): product is NonNullable<typeof product> => Boolean(product))

   return (
      <PageShell footer clip frameClassName="max-w-md md:max-w-3xl lg:max-w-6xl">
         <JsonLd
            data={jsonLdGraph([
               itemListSchema({
                  name: "محصولات منتخب خوانسار",
                  items: featured.map((product) => ({
                     name: product.name,
                     path: `/products/${product.slug}`,
                  })),
               }),
            ])}
         />
         <HeroSlider />

         <main className="relative z-10 -mt-6 flex flex-col gap-gutter-xl rounded-t-3xl bg-light-surface-container-lowest px-page-margin pb-gutter-lg pt-gutter-lg md:px-gutter-xl md:pb-gutter-xl md:pt-gutter-xl">
            <section aria-label="دسته‌بندی‌ها" className="flex flex-col gap-gutter-md">
               <div className="flex items-center justify-between">
                  <h2 className="font-headline text-headline-md text-light-on-surface">دسته‌بندی‌ها</h2>
                  <Link href="/categories" className="inline-flex items-center gap-1 font-label text-label-lg text-light-on-surface-variant transition-colors hover:text-light-primary">
                     <span>مشاهده همه</span>
                     <Icon name="arrow_back" className="text-[18px]" />
                  </Link>
               </div>

               <div className="no-scrollbar flex gap-gutter-sm overflow-x-auto pb-1">
                  {categories.map((category) => (
                     <div key={category.id} className="w-28 shrink-0">
                        <CategoryCard category={category} compact />
                     </div>
                  ))}
               </div>
            </section>

            <section aria-label="محصولات منتخب" className="flex flex-col gap-gutter-md">
               <div className="flex items-center justify-between">
                  <h2 className="font-headline text-headline-md text-light-on-surface">محصولات منتخب</h2>
                  <Link href="/products" className="inline-flex items-center gap-1 font-label text-label-lg text-light-on-surface-variant transition-colors hover:text-light-primary">
                     <span>همه محصولات</span>
                     <Icon name="arrow_back" className="text-[18px]" />
                  </Link>
               </div>
               <div className="grid grid-cols-2 gap-gutter-md md:grid-cols-4">
                  {featured.map((product) => (
                     <ProductCard key={product.id} product={product} />
                  ))}
               </div>
            </section>

            <section
               aria-label="پوستر مغزیجات و خشکبار خوانسار"
               className="relative h-64 overflow-hidden rounded-3xl bg-light-surface-container-low shadow-xs ring-1 ring-light-outline-variant/40 md:h-72"
            >
               <Image src="/images/home/editorial-nuts.webp" alt="مغز گردو سفید و بادام سنگی خوانسار" fill sizes="(max-width: 1200px) 100vw, 1152px" className="object-cover object-center" />
               <div className="absolute inset-0 bg-gradient-to-l from-light-primary/95 via-light-primary/80 to-light-primary/30" aria-hidden />
               <div className="absolute inset-0 flex flex-col items-start justify-end gap-2 p-gutter-lg text-right md:gap-2.5 md:p-gutter-xl">
                  <span className="rounded-full bg-honey px-3 py-0.5 font-label text-label-sm font-semibold text-light-primary">برداشت امساله ۱۴۰۵</span>
                  <h2 className="font-headline text-headline-lg text-light-on-primary">مغزیجات و خشکبار امساله خوانسار</h2>
                  <p className="max-w-md font-body text-body-md text-light-on-primary/90">مغز گردو سفید، شکری، خورشتی و بادام سنگی تازه بدون واسطه</p>
                  <Link
                     href="/products?category=walnut"
                     className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-lowest px-5 py-2.5 font-label text-label-lg font-semibold text-light-primary shadow-sm transition-colors hover:bg-honey-bright"
                  >
                     <span>مشاهده مغزیجات</span>
                     <Icon name="arrow_back" className="text-[18px]" />
                  </Link>
               </div>
            </section>

            <section aria-label="چرا هاما کالا" className="flex flex-col gap-gutter-md">
               <div className="flex items-center justify-between">
                  <h2 className="font-headline text-headline-md text-light-on-surface">چرا هاما کالا؟</h2>
                  <Link href="/about" className="inline-flex items-center gap-1 font-label text-label-lg text-light-on-surface-variant transition-colors hover:text-light-primary">
                     <span>درباره ما</span>
                     <Icon name="arrow_back" className="text-[18px]" />
                  </Link>
               </div>

               <div className="grid grid-cols-1 gap-gutter-md md:grid-cols-3 md:gap-gutter-lg">
                  {values.map((value) => (
                     <div
                        key={value.title}
                        className="flex items-start gap-3 rounded-2xl border border-light-outline-variant/50 bg-light-surface-container-low/75 p-gutter-md md:gap-3.5 md:p-gutter-lg"
                     >
                        <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-honey/40 bg-light-surface-container-lowest text-light-primary md:h-11 md:w-11">
                           <Icon name={value.icon} className="text-[20px] md:text-[22px]" />
                        </span>
                        <div className="flex flex-col gap-1">
                           <h3 className="font-title text-title-md text-light-on-surface">{value.title}</h3>
                           <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">{value.text}</p>
                        </div>
                     </div>
                  ))}
               </div>
            </section>

            <section
               aria-label="پوستر میوه‌های خشک ارگانیک"
               className="relative h-64 overflow-hidden rounded-3xl bg-light-surface-container-low shadow-xs ring-1 ring-light-outline-variant/40 md:h-72"
            >
               <Image
                  src="/images/home/editorial-dried-fruit.webp"
                  alt="برگه زردآلو، آلو خورشتی و کشمش ارگانیک خوانسار"
                  fill
                  sizes="(max-width: 1200px) 100vw, 1152px"
                  className="object-cover object-center"
               />
               <div className="absolute inset-0 bg-gradient-to-l from-light-primary/95 via-light-primary/80 to-light-primary/30" aria-hidden />
               <div className="absolute inset-0 flex flex-col items-start justify-end gap-2 p-gutter-lg text-right md:gap-2.5 md:p-gutter-xl">
                  <span className="rounded-full bg-honey px-3 py-0.5 font-label text-label-sm font-semibold text-light-primary">کاملاً طبیعی و ارگانیک</span>
                  <h2 className="font-headline text-headline-lg text-light-on-primary">میوه‌های خشک ارگانیک و بدون تیزاب</h2>
                  <p className="max-w-md font-body text-body-md text-light-on-primary/90">برگه زردآلوی نرم، آلو خورشتی ملس و کشمش آفتابی و سایه‌خشک</p>
                  <Link
                     href="/products?category=raisins"
                     className="mt-1 inline-flex items-center gap-1.5 rounded-full bg-light-surface-container-lowest px-5 py-2.5 font-label text-label-lg font-semibold text-light-primary shadow-sm transition-colors hover:bg-honey-bright"
                  >
                     <span>مشاهده خشکبار</span>
                     <Icon name="arrow_back" className="text-[18px]" />
                  </Link>
               </div>
            </section>

            <section
               aria-label="کانال ایتا و پشتیبانی"
               className="flex flex-col gap-gutter-md rounded-2xl border border-honey/35 bg-light-surface-container-low px-gutter-lg py-gutter-lg md:flex-row md:items-center md:justify-between md:gap-gutter-lg md:px-gutter-xl"
            >
               <div className="flex items-start gap-3.5">
                  <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-light-primary text-honey-bright">
                     <Icon name="campaign" className="text-[22px]" />
                  </span>
                  <div className="flex flex-col gap-0.5">
                     <h2 className="font-title text-title-md text-light-on-surface">همراهی در کانال ایتا هاما کالا</h2>
                     <p className="font-body text-body-md text-light-on-surface-variant">
                        اطلاع از بارهای تازه خوانسار، قیمت‌های روز تولیدی و پشتیبانی مستقیم (<span dir="ltr">@Yasss1356</span>)
                     </p>
                  </div>
               </div>
               <a
                  href="https://eitaa.com/hamakala"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-light-primary px-6 py-2.5 font-label text-label-lg text-light-on-primary transition-colors hover:bg-light-primary-container"
               >
                  <span>عضویت در کانال ایتا</span>
                  <Icon name="open_in_new" className="text-[18px]" />
               </a>
            </section>
         </main>
      </PageShell>
   )
}
