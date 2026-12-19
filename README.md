# هاما کالا

فروشگاه اینترنتی فارسی و راست‌به‌چپ خوراکی‌های اصیل ایرانی. رابط کاربری بر پایه طراحی‌های Stitch پروژه هاما کالا و معماری الهام‌گرفته از ITSMfy/Portfolio ساخته شده است.

## پشته فنی

- Next.js 16.5 (App Router) و React 19
- TypeScript strict، Tailwind CSS 4، MUI 9 (فقط دیالوگ و Snackbar)، Redux Toolkit
- Motion برای اسلایدر، Lucide برای آیکون‌ها
- PostgreSQL 16 و Prisma 6.19
- Zod برای اعتبارسنجی ورودی‌ها

## راه‌اندازی

پیش‌نیاز: Node.js 20+، npm، Docker.

```bash
# ۱. نصب وابستگی‌ها
npm install

# ۲. فایل محیط
cp .env.example .env

# ۳. ساخت کلیدهای امن (دو مقدار جدا)
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"

# ۴. پایگاه داده
docker compose up -d
npx prisma migrate deploy
npx prisma db seed

# ۵. اجرا
npm run dev
```

تطبیق: <http://localhost:3000>

> پورت پایگاه داده در docker-compose روی `5433` تنظیم شده است تا با پروژه‌های دیگر روی `5432` تداخل نکند. `DATABASE_URL` نمونه با همین پورت هماهنگ است.

### اسکریپت‌ها

| دستور | کار |
|---|---|
| `npm run dev` | اجرای توسعه |
| `npm run build` | تولید کلاینت Prisma و بیلد تولیدی |
| `npm start` | اجرای بیلد تولیدی |
| `npm run lint` | ESLint |
| `npm run typecheck` | بررسی TypeScript |
| `npm run db:migrate` | ساخت و اجرای migration جدید |
| `npm run db:seed` | داده اولیه |
| `npm run db:studio` | Prisma Studio |

## داده‌های نمونه

- سفارش قابل پیگیری با کد `HK-140382` در وضعیت ارسال‌شده.
- شماره موبایل مشتری نمونه برای ورود: هر شماره معتبر `09xxxxxxxxx`. در محیط توسعه کد OTP در ترمینال سرور چاپ می‌شود و با `AUTH_EXPOSE_OTP=true` در پاسخ API و صفحه ورود هم نمایش داده می‌شود.
- شماره مدیر از `ADMIN_PHONE` خوانده می‌شود (پیش‌فرض `09120000000`). مسیر تغییر وضعیت سفارش فقط برای نقش `ADMIN` باز است.

## معماری

```
prisma/
  schema.prisma       مدل داده: کاربر، OTP، نشست، محصول، وزن، سبد، سفارش، پرداخت، رویداد
  seed.ts             کاتالوگ، کاربر نمونه، مدیر، سفارش نمونه

src/
  app/
    api/              auth، cart، orders، payments، tracking، admin، health
    products/         فهرست و جزئیات محصول
    categories/       دسته‌بندی‌ها
    cart/             سبد خرید
    auth/             ورود با OTP
    checkout/         تکمیل سفارش و تایید/نتیجه پرداخت
    tracking/         پیگیری سفارش
  components/         کارت محصول، سبد، فرم‌ها، مودال نتیجه پرداخت، تایم‌لاین
  lib/
    auth/             OTP هش‌شده، نشست، اعتبارسنجی
    cart/             سبد مهمان و کاربر، ادغام امن، کوکی httpOnly
    catalog/          کوئری محصولات و دسته‌ها
    orders/           ثبت اتمیک سفارش، رزرو موجودی، تغییر وضعیت
    payments/         قرارداد درگاه، درگاه sandbox، اسکلت زرین‌پال/آیدی‌پی
    sms/              قرارداد پیامک، پیاده‌سازی console، اسکلت sms.ir
    db.ts             تراکنش Serializable با تلاش مجدد
  store/              Redux Toolkit برای سبد سمت کلاینت
```

### رفتارهای کلیدی

- سبد مهمان با کوکی httpOnly شناسایی می‌شود؛ بعد از ورود، سبد مهمان با سبد کاربر ادغام می‌شود.
- سفارش در تراکنش Serializable ثبت می‌شود و موجودی با `UPDATE ... WHERE stock >= quantity` رزرو می‌شود. پرداخت موفق سبد را خالی می‌کند.
- کد OTP با HMAC ذخیره می‌شود، انقضا و محدودیت نرخ و تعداد تلاش دارد.
- callback پرداخت با امضای HMAC اعتبارسنجی و به‌صورت idempotent پردازش می‌شود؛ مبلغ از رکورد پرداخت خوانده می‌شود، نه از query.
- شماره سفارش تصادفی و غیرقابل حدس است؛ صفحه پیگیری فقط وضعیت، اقلام و مبالغ را نشان می‌دهد.

## متغیرهای محیط

| متغیر | توضیح |
|---|---|
| `DATABASE_URL` | اتصال PostgreSQL |
| `SESSION_SECRET` / `OTP_SECRET` | کلیدهای تصادفی حداقل ۳۲ بایت |
| `SMS_PROVIDER` | `console` برای توسعه؛ `smsir` اسکلت است و تا تکمیل پیاده‌سازی خطا می‌دهد |
| `AUTH_EXPOSE_OTP` | فقط توسعه؛ کد OTP را در پاسخ برمی‌گرداند |
| `PAYMENT_PROVIDER` | فعلاً `sandbox` |
| `PAYMENT_SANDBOX_RESULT` | `success` یا `failed` برای شبیه‌سازی نتیجه |
| `ALLOW_SANDBOX_PAYMENTS` | در production به‌صورت پیش‌فرض غیرفعال است |
| `NEXT_PUBLIC_APP_URL` | نشانی کامل سایت؛ برای اعتبارسنجی same-origin و متادیتا |
| `GOOGLE_SITE_VERIFICATION` | کد تأیید Google Search Console؛ تگ تأیید را در head اضافه می‌کند |
| `ADMIN_PHONE` | شماره موبایل مدیر برای seed |

## موارد باقی‌مانده برای اتصال واقعی

1. **پیامک:** کلاس `SmsIrService` در `src/lib/sms/service.ts` را با کلید و شناسه قالب sms.ir تکمیل کنید. تا آن زمان `SMS_PROVIDER=console` فقط در توسعه کار می‌کند.
2. **پرداخت:** پیاده‌سازی `ZarinpalGateway` یا `IdPayGateway` در `src/lib/payments/gateway.ts` و تنظیم `PAYMENT_PROVIDER`. درگاه sandbox در production مسدود است.
3. متغیرهای واقعی درگاه و پیامک را در محیط production تنظیم کنید؛ هیچ کلید یا شماره‌ای در کد hardcode نشده است.

## تصاویر

تصاویر اصلی Stitch با URLهای منقضی `lh3.googleusercontent.com` در دسترس نبودند. شش تصویر واقعی از پیش‌نمایش طراحی در `Planer/Preview of Project` برش داده و در `public/images/` قرار گرفته‌اند: `honey.jpg`، `honey-pour.jpg`، `hero-honey.jpg`، `sweets.jpg`، `raisins.jpg`، `walnuts.jpg`.

## وضعیت بررسی

`npm run lint`، `npx tsc --noEmit` و `npm run build` بدون خطا اجرا شده‌اند. مسیر کامل خرید مهمان، ورود OTP، ثبت سفارش، پرداخت sandbox، مشاهده مودال نتیجه و پیگیری سفارش به‌صورت واقعی آزمایش شده است.

`npm audit` چهار هشدار `high` در زنجیره ابزار توسعه Prisma 6 گزارش می‌کند (`deepmerge-ts` و `effect`). این بسته‌ها فقط در CLI توسعه استفاده می‌شوند و در زمان اجرای برنامه بارگذاری نمی‌شوند. رفع کامل نیازمند مهاجرت به Prisma 7 است که به‌دلیل تغییرات شکننده کلاینت و پیکربندی، در این نسخه انجام نشده است.
