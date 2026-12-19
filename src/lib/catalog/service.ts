import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import type { Category, ProductDetail, ProductSummary } from './types';

const productInclude = {
  category: true,
  weightOptions: { orderBy: { sortOrder: 'asc' } },
} satisfies Prisma.ProductInclude;

type ProductRow = Prisma.ProductGetPayload<{ include: typeof productInclude }>;

export function toProductSummary(product: ProductRow): ProductSummary {
  return {
    id: product.id,
    slug: product.slug,
    name: product.name,
    description: product.description,
    packaging: product.packaging,
    storage: product.storage,
    image: product.image,
    gallery: product.gallery,
    category: { slug: product.category.slug, name: product.category.name },
    options: product.weightOptions.map((option) => ({
      id: option.id,
      grams: option.grams,
      label: option.label,
      shortLabel: option.shortLabel,
      price: option.price,
      stock: option.stock,
      isDefault: option.isDefault,
    })),
  };
}

export async function getCategories(): Promise<Category[]> {
  const categories = await prisma.category.findMany({
    orderBy: { sortOrder: 'asc' },
    include: { _count: { select: { products: { where: { isActive: true } } } } },
  });

  return categories.map((category) => ({
    id: category.id,
    slug: category.slug,
    name: category.name,
    description: category.description,
    image: category.image,
    productCount: category._count.products,
  }));
}

export async function getProducts(categorySlug?: string): Promise<ProductSummary[]> {
  const products = await prisma.product.findMany({
    where: {
      isActive: true,
      ...(categorySlug ? { category: { slug: categorySlug } } : {}),
    },
    orderBy: [{ category: { sortOrder: 'asc' } }, { createdAt: 'asc' }],
    include: productInclude,
  });

  return products.map(toProductSummary);
}

export async function getProductBySlug(slug: string): Promise<ProductDetail | null> {
  const product = await prisma.product.findFirst({
    where: { slug, isActive: true },
    include: productInclude,
  });

  return product ? toProductSummary(product) : null;
}
