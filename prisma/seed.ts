import { PrismaClient, OrderStatus, PaymentProvider, PaymentStatus, Role } from '@prisma/client';

const prisma = new PrismaClient();

const categories = [
  {
    slug: 'honey',
    name: 'عسل',
    description: 'عسل طبیعی کوهستان خوانسار؛ حرارت‌ندیده و خالص.',
    image: '/images/categories/honey.webp',
    sortOrder: 1,
  },
  {
    slug: 'bread',
    name: 'نان خوانساری',
    description: 'نان سنتی خوانساری با پخت اصیل و بسته‌بندی بهداشتی.',
    image: '/images/categories/bread.webp',
    sortOrder: 2,
  },
  {
    slug: 'walnut',
    name: 'مغز گردو',
    description: 'مغز گردوی امساله خوانسار؛ سفید، معمولی و خورشتی.',
    image: '/images/categories/walnut.webp',
    sortOrder: 3,
  },
  {
    slug: 'almond',
    name: 'مغز بادام',
    description: 'مغز بادام سنگی خوانسار محصول ۱۴۰۵.',
    image: '/images/categories/almond.webp',
    sortOrder: 4,
  },
  {
    slug: 'raisins',
    name: 'کشمش',
    description: 'کشمش آفتابی و سایه‌خشک خوانسار، تمیز و بدون افزودنی.',
    image: '/images/categories/raisins.webp',
    sortOrder: 5,
  },
  {
    slug: 'plum',
    name: 'آلوی خوانسار',
    description: 'آلو خورشتی تازه، نرم و ارگانیک با طعم ملس اصیل.',
    image: '/images/categories/plum.webp',
    sortOrder: 6,
  },
  {
    slug: 'apricot',
    name: 'برگه زردآلو',
    description: 'برگه زردآلوی امساله، تازه و نرم درجه یک.',
    image: '/images/categories/apricot.webp',
    sortOrder: 7,
  },
  {
    slug: 'nuts',
    name: 'آجیل',
    description: 'آجیل و مغزیجات تازه خوانسار.',
    image: '/images/categories/nuts.webp',
    sortOrder: 8,
  },
];

const products = [
  {
    slug: 'asal-gavan',
    name: 'عسل گون انگبین',
    categorySlug: 'honey',
    description:
      'عسل گون انگبین طبیعی خوانسار، حرارت‌ندیده و خالص از کندوی کوهستان با قند پایین. عسل تک‌گیاه گون با عطر ملایم و طعم اصیل، مناسب مصرف روزانه و شیرینی طبیعی چای و صبحانه؛ در ظرف شیشه‌ای یک کیلوگرمی.',
    packaging: 'ظرف شیشه‌ای',
    storage: 'در داخل کابینت نگهداری شود؛ در جای خیلی خنک یا زیر نور آفتاب قرار نگیرد.',
    gallery: [
      '/images/products/asal-gavan/main.webp',
      '/images/products/asal-gavan/02.webp',
      '/images/products/asal-gavan/03.webp',
    ],
    options: [{ grams: 1000, label: '۱۰۰۰ گرم', shortLabel: '۱۰۰۰ گرم', price: 1_200_000, isDefault: true }],
  },
  {
    slug: 'asal-giyah',
    name: 'عسل چند گیاه',
    categorySlug: 'honey',
    description:
      'عسل چند گیاه کوهستانی خوانسار، شهد گل‌های وحشی دامنه‌های زاگرس؛ طبیعی و حرارت‌ندیده با عطر دل‌انگیز و طعمی گرم. انتخابی عالی برای چای، صبحانه و انرژی روزانه در فصل سرد؛ ظرف یک کیلوگرمی.',
    packaging: 'ظرف یک کیلویی',
    storage: 'در داخل کابینت نگهداری شود؛ دور از نور مستقیم خورشید و رطوبت.',
    gallery: [
      '/images/products/asal-giyah/main.webp',
      '/images/products/asal-giyah/02.webp',
      '/images/products/asal-giyah/03.webp',
    ],
    options: [{ grams: 1000, label: '۱۰۰۰ گرم', shortLabel: '۱۰۰۰ گرم', price: 700_000, isDefault: true }],
  },
  {
    slug: 'non-khansari',
    name: 'نان خوانساری',
    categorySlug: 'bread',
    description:
      'نان خوانساری اصیل با پخت سنتی از آرد گندم، روغن، زعفران، گلاب و شکر؛ بسته‌بندی بهداشتی تکی همراه نشان سیب سلامت. نانی تازه، معطر و خوش‌طعم برای صبحانه، عصرانه و پذیرایی؛ سوغات محبوب خوانسار در دو بسته ۱۴ و ۶۰ تایی.',
    packaging: 'تکی پلاستیک شفاف · سیب سلامت',
    storage: 'در جای خشک و خنک و در بسته دربسته نگهداری شود.',
    gallery: [
      '/images/products/non-khansari/main.webp',
      '/images/products/non-khansari/02.webp',
      '/images/products/non-khansari/03.webp',
      '/images/products/non-khansari/04.webp',
    ],
    options: [
      { grams: 14, label: 'بسته ۱۴ تایی', shortLabel: '۱۴ تایی', price: 370_000, isDefault: true },
      { grams: 60, label: 'بسته ۶۰ تایی', shortLabel: '۶۰ تایی', price: 1_380_000, isDefault: false },
    ],
  },
  {
    slug: 'gerdo-sefid',
    name: 'مغز گردو سفید',
    categorySlug: 'walnut',
    description:
      'مغز گردو سفید امساله خوانسار، چرب، خوش‌طعم و ترد با کیفیت ممتاز. مغز گردوی درجه یک خوانسار مناسب صبحانه، شیرینی‌پزی، خورش و پذیرایی؛ عرضه تازه در بسته ۵۰۰ گرمی با قیمت تولیدی.',
    packaging: 'نایلون شفاف',
    storage: 'برای حفظ تازگی و رنگ روشن، در جای خنک یا یخچال نگهداری شود.',
    gallery: [
      '/images/products/gerdo-sefid/main.webp',
      '/images/products/gerdo-sefid/02.webp',
      '/images/products/gerdo-sefid/03.webp',
    ],
    options: [{ grams: 500, label: '۵۰۰ گرم', shortLabel: '۵۰۰ گرم', price: 1_350_000, isDefault: true }],
  },
  {
    slug: 'gerdo-mamoli',
    name: 'مغز گردو معمولی',
    categorySlug: 'walnut',
    description:
      'مغز گردو معمولی (شکری) خوانسار از محصول امساله ۱۴۰۵؛ خوش‌عطر، پرمغز و خوش‌طعم برای مصرف روزانه. انتخابی اقتصادی برای صبحانه، مغزیجات و شیرینی‌پزی خانگی؛ موجود در بسته ۵۰۰ گرمی با قیمت تولیدی.',
    packaging: 'کیسه پلاستیکی براق',
    storage: 'در جای خنک و خشک یا داخل یخچال نگهداری شود.',
    gallery: [
      '/images/products/gerdo-mamoli/main.webp',
      '/images/products/gerdo-mamoli/02.webp',
      '/images/products/gerdo-mamoli/03.webp',
    ],
    options: [{ grams: 500, label: '۵۰۰ گرم', shortLabel: '۵۰۰ گرم', price: 1_040_000, isDefault: true }],
  },
  {
    slug: 'gerdo-khorshti',
    name: 'مغز گردو خورشتی',
    categorySlug: 'walnut',
    description:
      'مغز گردو خورشتی تازه خوانسار، از پوست جداشده با روغن طبیعی فراوان و طعم غنی. بهترین انتخاب برای فسنجان، خورش‌های اصیل ایرانی و کیک‌های خانگی؛ بسته ۵۰۰ گرمی با کیفیت تازه و قیمت مستقیم از خوانسار.',
    packaging: 'نایلون شفاف',
    storage: 'در جای خنک یا یخچال نگهداری شود.',
    gallery: [
      '/images/products/gerdo-khorshti/main.webp',
      '/images/products/gerdo-khorshti/02.webp',
      '/images/products/gerdo-khorshti/03.webp',
    ],
    options: [{ grams: 500, label: '۵۰۰ گرم', shortLabel: '۵۰۰ گرم', price: 700_000, isDefault: true }],
  },
  {
    slug: 'badam',
    name: 'مغز بادام',
    categorySlug: 'almond',
    description:
      'مغز بادام سنگی خوانسار، محصول امساله ۱۴۰۵؛ دانه‌های کامل، تازه و خوش‌طعم سرشار از پروتئین، فیبر و ویتامین E طبیعی. مناسب آجیل، صبحانه، شیرینی‌پزی و میان‌وعده سالم؛ عرضه در بسته ۵۰۰ گرمی با قیمت تولیدی.',
    packaging: 'نایلون شفاف',
    storage: 'در جای خشک و خنک یا یخچال نگهداری شود.',
    gallery: [
      '/images/products/badam/main.webp',
      '/images/products/badam/02.webp',
      '/images/products/badam/03.webp',
    ],
    options: [{ grams: 500, label: '۵۰۰ گرم', shortLabel: '۵۰۰ گرم', price: 1_750_000, isDefault: true }],
  },
  {
    slug: 'keshmesh-aftabi',
    name: 'کشمش آفتابی',
    categorySlug: 'raisins',
    description: 'کشمش آفتابی خوانسار، آفتاب‌خشک، تمیز و شیرین با دانه‌های درشت و بدون افزودنی. مناسب آجیل، شیرینی‌پزی، حلوا و میان‌وعده؛ عرضه تازه در بسته ۱۰۰۰ گرمی مستقیم از خوانسار.',
    packaging: 'کیسه پلاستیکی براق',
    storage: 'در جای خنک یا یخچال نگهداری شود.',
    gallery: [
      '/images/products/keshmesh-aftabi/main.webp',
      '/images/products/keshmesh-aftabi/02.webp',
      '/images/products/keshmesh-aftabi/03.webp',
    ],
    options: [{ grams: 1000, label: '۱۰۰۰ گرم', shortLabel: '۱۰۰۰ گرم', price: 680_000, isDefault: true }],
  },
  {
    slug: 'keshmesh-sayeh',
    name: 'کشمش سایه خشک',
    categorySlug: 'raisins',
    description: 'کشمش سایه‌خشک خوانسار، خوش‌رنگ، تمیز و شیرین با طعم لطیف و طبیعی. کشمش سایه خشک بدون افزودنی مناسب آجیل، شیرینی‌پزی و مصرف روزانه؛ در بسته ۵۰۰ گرمی با قیمت تولیدی و ارسال از قم.',
    packaging: 'کیسه پلاستیکی براق',
    storage: 'در جای خنک یا یخچال نگهداری شود.',
    gallery: [
      '/images/products/keshmesh-sayeh/main.webp',
      '/images/products/keshmesh-sayeh/02.webp',
      '/images/products/keshmesh-sayeh/03.webp',
    ],
    options: [{ grams: 500, label: '۵۰۰ گرم', shortLabel: '۵۰۰ گرم', price: 950_000, isDefault: true }],
  },
  {
    slug: 'alo-khorshti',
    name: 'آلو خورشتی',
    categorySlug: 'plum',
    description: 'آلو خورشتی امساله خوانسار، تازه، نرم و ارگانیک با طعم ملس اصیل. آلوی خورشتی مناسب خورش آلو، خوراک‌های سنتی، لواشک خانگی و میان‌وعده؛ عرضه در بسته ۱۰۰۰ گرمی مستقیم از باغ‌های خوانسار.',
    packaging: 'کیسه پلاستیکی',
    storage: 'در جای خنک یا یخچال نگهداری شود.',
    gallery: ['/images/products/alo-khorshti/main.webp'],
    options: [{ grams: 1000, label: '۱۰۰۰ گرم', shortLabel: '۱۰۰۰ گرم', price: 700_000, isDefault: true }],
  },
  {
    slug: 'barghe-zardalu',
    name: 'برگه زردآلو',
    categorySlug: 'apricot',
    description: 'برگه زردآلوی امساله خوانسار، تازه، نرم و درجه یک با رنگ طبیعی و طعم شیرین و ملس، بدون تیزاب و کاملاً ارگانیک. مناسب میان‌وعده، شیرینی‌پزی، خورش و پذیرایی؛ عرضه در بسته ۵۰۰ گرمی مستقیم از خوانسار.',
    packaging: 'کیسه پلاستیکی',
    storage: 'در جای خشک و خنک و ترجیحاً در یخچال نگهداری شود.',
    gallery: [
      '/images/products/barghe-zardalu/main.webp',
      '/images/products/barghe-zardalu/02.webp',
      '/images/products/barghe-zardalu/03.webp',
    ],
    options: [{ grams: 500, label: '۵۰۰ گرم', shortLabel: '۵۰۰ گرم', price: 850_000, isDefault: true }],
  },
];

async function main() {
  const categorySlugs = categories.map((category) => category.slug);
  const productSlugs = products.map((product) => product.slug);

  // Remove catalog rows that are no longer part of the storefront.
  const staleProducts = await prisma.product.findMany({
    where: { slug: { notIn: productSlugs } },
    select: { id: true },
  });
  const staleIds = staleProducts.map((product) => product.id);
  if (staleIds.length > 0) {
    await prisma.cartItem.deleteMany({ where: { productId: { in: staleIds } } });
    await prisma.cartItem.deleteMany({ where: { weightOption: { productId: { in: staleIds } } } });
    await prisma.product.deleteMany({ where: { id: { in: staleIds } } });
  }
  await prisma.category.deleteMany({ where: { slug: { notIn: categorySlugs } } });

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

    const data = {
      name: product.name,
      description: product.description,
      packaging: product.packaging,
      storage: product.storage,
      image: product.gallery[0],
      gallery: product.gallery,
      categoryId: category.id,
      isActive: true,
    };

    const saved = await prisma.product.upsert({
      where: { slug: product.slug },
      update: data,
      create: { slug: product.slug, ...data },
    });

    const optionGrams = product.options.map((option) => option.grams);
    await prisma.weightOption.deleteMany({
      where: { productId: saved.id, grams: { notIn: optionGrams } },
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
    console.log(`Seed completed: ${categories.length} categories, ${products.length} products`);
    return;
  }

  const demoUser = await prisma.user.upsert({
    where: { phone: '09123456789' },
    update: { name: 'مشتری نمونه' },
    create: { phone: '09123456789', name: 'مشتری نمونه' },
  });

  const honey = await prisma.product.findUniqueOrThrow({ where: { slug: 'asal-gavan' } });
  const honeyOption = await prisma.weightOption.findFirstOrThrow({
    where: { productId: honey.id, grams: 1000 },
  });
  const bread = await prisma.product.findUniqueOrThrow({ where: { slug: 'non-khansari' } });
  const breadOption = await prisma.weightOption.findFirstOrThrow({
    where: { productId: bread.id, grams: 14 },
  });

  const demoOrder = await prisma.order.upsert({
    where: { code: 'HK-140382' },
    update: {},
    create: {
      code: 'HK-140382',
      clientRequestId: 'seed-demo-order',
      userId: demoUser.id,
      status: OrderStatus.SHIPPED,
      subtotal: 1_570_000,
      shippingFee: 45_000,
      total: 1_615_000,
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
          productId: bread.id,
          weightOptionId: breadOption.id,
          productName: bread.name,
          optionLabel: breadOption.label,
          unitPrice: breadOption.price,
          quantity: 1,
          lineTotal: breadOption.price,
          image: bread.image,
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
        amount: demoOrder.total,
        referenceId: 'DEMO-140382',
        verifiedAt: new Date(base),
      },
    });
  }

  console.log(
    `Seed completed: ${categories.length} categories, ${products.length} products, demo order HK-140382`
  );
}

main()
  .catch((error) => {
    console.error(error);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
