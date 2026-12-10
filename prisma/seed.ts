import { PrismaClient, OrderStatus, PaymentProvider, PaymentStatus, Role } from '@prisma/client';

const prisma = new PrismaClient();

const categories = [
  {
    slug: 'honey',
    name: 'عسل',
    description: 'عسل طبیعی کوهستان با عطر گیاهان وحشی.',
    image: '/images/originals/stitch-asset-00-1024x1024.webp',
    sortOrder: 1,
  },
  {
    slug: 'sweets',
    name: 'شیرینی خوانساری',
    description: 'شیرینی سنتی خوانساری با دستور اصیل و پخت تازه.',
    image: '/images/originals/stitch-asset-01-1024x1024.webp',
    sortOrder: 2,
  },
  {
    slug: 'raisins',
    name: 'کشمش',
    description: 'کشمش آفتابی، دست‌چین و بدون مواد نگهدارنده.',
    image: '/images/originals/stitch-asset-02-1024x1024.webp',
    sortOrder: 3,
  },
  {
    slug: 'walnuts',
    name: 'گردو',
    description: 'گردوی تازه باغی با مغز پر و خوش‌طعم.',
    image: '/images/originals/stitch-asset-03-1024x1024.webp',
    sortOrder: 4,
  },
];

const products = [
  {
    slug: 'honey',
    name: 'عسل طبیعی',
    categorySlug: 'honey',
    description:
      'عسل خالص و طبیعی با طعم ملایم و عطر گیاهان کوهستانی، عرضه‌شده در بسته‌بندی شیشه‌ای بهداشتی.',
    packaging: 'ظرف شیشه‌ای',
    image: '/images/originals/stitch-asset-00-1024x1024.webp',
    gallery: ['/images/originals/stitch-asset-00-1024x1024.webp', '/images/originals/stitch-asset-05-1200x896.webp'],
    options: [
      { grams: 500, label: 'نیم کیلو (۵۰۰ گرم)', shortLabel: '۵۰۰ گرم', price: 480_000, isDefault: true },
      { grams: 1000, label: 'یک کیلو (۱ کیلوگرم)', shortLabel: '۱ کیلوگرم', price: 920_000, isDefault: false },
    ],
  },
  {
    slug: 'sweets',
    name: 'شیرینی خوانساری',
    categorySlug: 'sweets',
    description:
      'شیرینی سنتی و ترد خوانساری پخته‌شده با دستور اصیل، هل طبیعی و مغز تازه، در بسته‌بندی ویژه.',
    packaging: 'جعبه بهداشتی',
    image: '/images/originals/stitch-asset-01-1024x1024.webp',
    gallery: ['/images/originals/stitch-asset-01-1024x1024.webp'],
    options: [
      { grams: 400, label: 'بسته ۴۰۰ گرمی', shortLabel: '۴۰۰ گرم', price: 320_000, isDefault: true },
    ],
  },
  {
    slug: 'raisins',
    name: 'کشمش',
    categorySlug: 'raisins',
    description:
      'کشمش پلویی و آفتابی دست‌چین بدون تیزاب و مواد نگهدارنده، با طعمی شیرین و بافتی نرم و تازه.',
    packaging: 'بسته‌بندی زیپ‌کیپ',
    image: '/images/originals/stitch-asset-02-1024x1024.webp',
    gallery: ['/images/originals/stitch-asset-02-1024x1024.webp'],
    options: [
      { grams: 500, label: 'نیم کیلو (۵۰۰ گرم)', shortLabel: '۵۰۰ گرم', price: 240_000, isDefault: true },
      { grams: 1000, label: 'یک کیلو (۱ کیلوگرم)', shortLabel: '۱ کیلوگرم', price: 460_000, isDefault: false },
    ],
  },
  {
    slug: 'walnuts',
    name: 'گردو',
    categorySlug: 'walnuts',
    description:
      'گردوی تازه باغی با مغز پر، چرب و خوش‌طعم، دست‌چین‌شده از بهترین باغ‌های کوهستانی.',
    packaging: 'کیسه پارچه‌ای و بهداشتی',
    image: '/images/originals/stitch-asset-03-1024x1024.webp',
    gallery: ['/images/originals/stitch-asset-03-1024x1024.webp'],
    options: [
      { grams: 500, label: 'نیم کیلو (۵۰۰ گرم)', shortLabel: '۵۰۰ گرم', price: 590_000, isDefault: true },
      { grams: 1000, label: 'یک کیلو (۱ کیلوگرم)', shortLabel: '۱ کیلوگرم', price: 1_140_000, isDefault: false },
    ],
  },
];

async function main() {
  for (const category of categories) {
    await prisma.category.upsert({
      where: { slug: category.slug },
      update: category,
      create: category,
    });
  }

  for (const product of products) {
    const category = await prisma.category.findUniqueOrThrow({
      where: { slug: product.categorySlug },
    });

    const saved = await prisma.product.upsert({
      where: { slug: product.slug },
      update: {
        name: product.name,
        description: product.description,
        packaging: product.packaging,
        image: product.image,
        gallery: product.gallery,
        categoryId: category.id,
        isActive: true,
      },
      create: {
        slug: product.slug,
        name: product.name,
        description: product.description,
        packaging: product.packaging,
        image: product.image,
        gallery: product.gallery,
        categoryId: category.id,
      },
    });

    for (const [index, option] of product.options.entries()) {
      await prisma.weightOption.upsert({
        where: { productId_grams: { productId: saved.id, grams: option.grams } },
        update: {
          label: option.label,
          shortLabel: option.shortLabel,
          price: option.price,
          sortOrder: index,
          isDefault: option.isDefault,
        },
        create: {
          productId: saved.id,
          grams: option.grams,
          label: option.label,
          shortLabel: option.shortLabel,
          price: option.price,
          stock: 40,
          sortOrder: index,
          isDefault: option.isDefault,
        },
      });
    }
  }

  const adminPhone = process.env.ADMIN_PHONE ?? '09120000000';
  await prisma.user.upsert({
    where: { phone: adminPhone },
    update: { role: Role.ADMIN },
    create: { phone: adminPhone, name: 'مدیر هاما کالا', role: Role.ADMIN },
  });

  if (process.env.NODE_ENV === 'production' && process.env.SEED_DEMO !== 'true') {
    console.log('Seed completed: 4 categories, 4 products');
    return;
  }

  const demoUser = await prisma.user.upsert({
    where: { phone: '09123456789' },
    update: { name: 'مشتری نمونه' },
    create: { phone: '09123456789', name: 'مشتری نمونه' },
  });

  const honey = await prisma.product.findUniqueOrThrow({ where: { slug: 'honey' } });
  const honeyOption = await prisma.weightOption.findFirstOrThrow({
    where: { productId: honey.id, grams: 500 },
  });
  const sweets = await prisma.product.findUniqueOrThrow({ where: { slug: 'sweets' } });
  const sweetsOption = await prisma.weightOption.findFirstOrThrow({
    where: { productId: sweets.id },
  });

  const demoOrder = await prisma.order.upsert({
    where: { code: 'HK-140382' },
    update: {},
    create: {
      code: 'HK-140382',
      clientRequestId: 'seed-demo-order',
      userId: demoUser.id,
      status: OrderStatus.SHIPPED,
      subtotal: 800_000,
      shippingFee: 45_000,
      total: 845_000,
      recipientName: 'مشتری نمونه',
      phone: '09123456789',
      province: 'اصفهان',
      city: 'خوانسار',
      address: 'خیابان امام خمینی، پلاک ۱۲، واحد ۳',
      postalCode: '3341756789',
      paidAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
    },
  });

  const existingItems = await prisma.orderItem.count({ where: { orderId: demoOrder.id } });
  if (existingItems === 0) {
    await prisma.orderItem.createMany({
      data: [
        {
          orderId: demoOrder.id,
          productId: honey.id,
          weightOptionId: honeyOption.id,
          productName: honey.name,
          optionLabel: honeyOption.label,
          unitPrice: honeyOption.price,
          quantity: 1,
          lineTotal: honeyOption.price,
          image: honey.image,
        },
        {
          orderId: demoOrder.id,
          productId: sweets.id,
          weightOptionId: sweetsOption.id,
          productName: sweets.name,
          optionLabel: sweetsOption.label,
          unitPrice: sweetsOption.price,
          quantity: 1,
          lineTotal: sweetsOption.price,
          image: sweets.image,
        },
      ],
    });

    const base = Date.now() - 3 * 24 * 60 * 60 * 1000;
    await prisma.orderEvent.createMany({
      data: [
        { orderId: demoOrder.id, status: OrderStatus.PAID, message: 'سفارش ثبت و پرداخت شد.', createdAt: new Date(base) },
        {
          orderId: demoOrder.id,
          status: OrderStatus.PROCESSING,
          message: 'سفارش در حال آماده‌سازی است.',
          createdAt: new Date(base + 24 * 60 * 60 * 1000),
        },
        {
          orderId: demoOrder.id,
          status: OrderStatus.SHIPPED,
          message: 'سفارش تحویل شرکت حمل شد.',
          createdAt: new Date(base + 2 * 24 * 60 * 60 * 1000),
        },
      ],
    });

    await prisma.payment.upsert({
      where: { orderId: demoOrder.id },
      update: {},
      create: {
        orderId: demoOrder.id,
        provider: PaymentProvider.SANDBOX,
        status: PaymentStatus.SUCCEEDED,
        amount: 845_000,
        referenceId: 'DEMO-140382',
        verifiedAt: new Date(base),
      },
    });
  }

  console.log('Seed completed: 4 categories, 4 products, demo order HK-140382');
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
