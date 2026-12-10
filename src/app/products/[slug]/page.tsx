import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { PageHeader } from '@/components/layout/page-header';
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

export default async function ProductDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = await getProductBySlug(slug);
  if (!product) notFound();

  const gallery = product.gallery.length > 0 ? product.gallery : [product.image];

  return (
    <PageShell
      mobileNav={false}
      clip
      frameClassName="mx-auto min-h-[884px] max-w-md md:max-w-4xl md:px-gutter-xl md:pt-gutter-lg md:pb-gutter-xl lg:max-w-5xl"
    >
      <div className="hidden md:block">
        <PageHeader />
      </div>

      <div className="grid flex-1 grid-cols-1 items-start md:grid-cols-12 md:gap-gutter-xl">
        <div className="md:col-span-7">
          <ProductGallery gallery={gallery} name={product.name} />
        </div>
        <div className="md:col-span-5">
          <ProductPurchase product={product} />
        </div>
      </div>
    </PageShell>
  );
}
