import type { Metadata } from 'next';
import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ChevronLeft, Leaf, Package, ShieldCheck, Truck } from 'lucide-react';
import { PageShell } from '@/components/layout/page-shell';
import { ProductGallery } from '@/components/product/product-gallery';
import { ProductPurchase } from '@/components/product/product-purchase';
import { getProductBySlug } from '@/lib/catalog/service';

export const dynamic = 'force-dynamic';

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) return { title: 'محصول پیدا نشد' };
  return {
    title: product.name,
    description: product.description,
    openGraph: {
      title: product.name,
      description: product.description,
      images: [{ url: product.image }],
    },
  };
}

const assurances = [
  { icon: Leaf, title: 'طبیعی و تازه', text: 'بدون افزودنی و مواد نگهدارنده' },
  { icon: ShieldCheck, title: 'تضمین کیفیت', text: 'کنترل کیفیت پیش از بسته‌بندی' },
  { icon: Truck, title: 'ارسال سراسری', text: 'پست پیشتاز به تمام شهرها' },
];

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  return (
    <PageShell>
      <div className="flex flex-col gap-5">
        <nav aria-label="مسیر صفحه" className="flex items-center gap-1 font-body text-label-sm text-light-on-surface-variant">
          <Link href="/" className="transition-colors hover:text-light-on-surface">
            خانه
          </Link>
          <ChevronLeft className="h-3 w-3" aria-hidden />
          <Link href="/products" className="transition-colors hover:text-light-on-surface">
            محصولات
          </Link>
          <ChevronLeft className="h-3 w-3" aria-hidden />
          <span className="text-light-on-surface">{product.name}</span>
        </nav>

        <div className="grid gap-6 md:grid-cols-2 md:items-start">
          <ProductGallery gallery={product.gallery} name={product.name} />

          <div className="flex flex-col gap-4">
            <div className="flex flex-col gap-1.5">
              <Link
                href={`/products?category=${product.category.slug}`}
                className="w-fit font-label text-label-sm text-light-secondary transition-colors hover:text-light-primary"
              >
                {product.category.name}
              </Link>
              <h1 className="font-headline text-headline-lg text-light-on-surface">{product.name}</h1>
              <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">
                {product.description}
              </p>
            </div>

            <div className="flex items-center gap-2 rounded-2xl border border-light-outline-variant/60 bg-light-surface-container-low px-3.5 py-2.5">
              <Package className="h-4 w-4 shrink-0 text-light-secondary" aria-hidden />
              <span className="font-body text-label-sm text-light-on-surface-variant">
                بسته‌بندی: <span className="text-light-on-surface">{product.packaging}</span>
              </span>
            </div>

            <ProductPurchase options={product.options} />

            <div className="grid gap-2 border-t border-light-outline-variant/60 pt-4 sm:grid-cols-3">
              {assurances.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.title} className="flex items-start gap-2">
                    <Icon className="mt-0.5 h-4 w-4 shrink-0 text-light-tertiary" aria-hidden />
                    <div className="flex flex-col">
                      <span className="font-label text-label-sm text-light-on-surface">{item.title}</span>
                      <span className="font-body text-label-sm text-light-on-surface-variant">{item.text}</span>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        <section className="mt-2 grid gap-3 rounded-[28px] border border-light-outline-variant/50 bg-light-surface-container-lowest p-5 md:grid-cols-[1.1fr_0.9fr] md:items-center">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-headline-md text-light-on-surface">درباره این محصول</h2>
            <p className="font-body text-body-md leading-relaxed text-light-on-surface-variant">
              {product.description} این محصول در بسته‌بندی {product.packaging} عرضه می‌شود تا
              تازگی و عطر آن تا زمان مصرف حفظ شود. پس از باز کردن بسته، در جای خشک و خنک نگهداری
              کنید.
            </p>
          </div>
          <div className="relative min-h-40 overflow-hidden rounded-2xl">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 360px"
              className="object-cover"
            />
          </div>
        </section>
      </div>
    </PageShell>
  );
}
