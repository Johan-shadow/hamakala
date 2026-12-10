import { randomBytes } from 'node:crypto';
import {
  OrderStatus,
  PaymentProvider,
  PaymentStatus,
  type Prisma,
} from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { withSerializableTransaction } from '@/lib/db';
import { AppError } from '@/lib/http';
import { PENDING_ORDER_TTL_MINUTES, SHIPPING_FEE } from '@/lib/constants';
import { formatDate } from '@/lib/format';
import { clearUserCart } from '@/lib/cart/service';
import { getPaymentGateway } from '@/lib/payments/gateway';
import type { CheckoutAddress, OrderView, TrackingView } from './types';

const orderInclude = {
  items: {
    orderBy: { id: 'asc' },
    include: { product: { select: { slug: true } } },
  },
  payment: true,
  events: { orderBy: { createdAt: 'asc' } },
} satisfies Prisma.OrderInclude;

type OrderRow = Prisma.OrderGetPayload<{ include: typeof orderInclude }>;

const ORDER_CODE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';

function generateOrderCode() {
  let suffix = '';
  for (const byte of randomBytes(6)) {
    suffix += ORDER_CODE_ALPHABET[byte % ORDER_CODE_ALPHABET.length];
  }
  return `HK-${suffix}`;
}

function resolveProvider(): PaymentProvider {
  const provider = (process.env.PAYMENT_PROVIDER ?? 'sandbox').toUpperCase();
  if (provider !== 'SANDBOX') {
    throw new AppError(
      'درگاه پرداخت واقعی هنوز فعال نشده است. PAYMENT_PROVIDER را روی sandbox بگذارید.',
      503,
      'PAYMENT_NOT_CONFIGURED'
    );
  }
  return PaymentProvider.SANDBOX;
}

async function releaseStaleOrders(tx: Prisma.TransactionClient, userId: string) {
  const cutoff = new Date(Date.now() - PENDING_ORDER_TTL_MINUTES * 60 * 1000);
  const staleOrders = await tx.order.findMany({
    where: {
      userId,
      status: OrderStatus.PENDING_PAYMENT,
      createdAt: { lt: cutoff },
    },
    include: { items: true, payment: true },
  });

  for (const order of staleOrders) {
    for (const item of order.items) {
      if (item.weightOptionId) {
        await tx.weightOption.update({
          where: { id: item.weightOptionId },
          data: { stock: { increment: item.quantity } },
        });
      }
    }

    await tx.order.update({
      where: { id: order.id },
      data: { status: OrderStatus.CANCELLED },
    });

    if (order.payment && order.payment.status === PaymentStatus.PENDING) {
      await tx.payment.update({
        where: { id: order.payment.id },
        data: {
          status: PaymentStatus.CANCELED,
          failureReason: 'مهلت پرداخت سفارش به پایان رسید.',
        },
      });
    }

    await tx.orderEvent.create({
      data: {
        orderId: order.id,
        status: OrderStatus.CANCELLED,
        message: 'مهلت پرداخت سفارش به پایان رسید و موجودی آزاد شد.',
      },
    });
  }
}

export async function createOrder({
  userId,
  cartToken,
  address,
  clientRequestId,
}: {
  userId: string;
  cartToken?: string | null;
  address: CheckoutAddress;
  clientRequestId: string;
}) {
  const provider = resolveProvider();

  const prepared = await withSerializableTransaction(async (tx) => {
    await releaseStaleOrders(tx, userId);

    const byKey = await tx.order.findUnique({
      where: { clientRequestId },
      include: { payment: true },
    });
    if (byKey) {
      if (byKey.userId !== userId) {
        throw new AppError('شناسه درخواست تکراری است.', 409, 'IDEMPOTENCY_CONFLICT');
      }
      return { order: byKey, created: false };
    }

    const pending = await tx.order.findFirst({
      where: { userId, status: OrderStatus.PENDING_PAYMENT },
      orderBy: { createdAt: 'desc' },
      include: { payment: true },
    });
    if (pending) return { order: pending, created: false };

    let cart = await tx.cart.findUnique({
      where: { userId },
      include: {
        items: {
          include: { product: true, weightOption: true },
          orderBy: { createdAt: 'asc' },
        },
      },
    });

    if (!cart && cartToken) {
      const guestCart = await tx.cart.findUnique({
        where: { token: cartToken },
        include: {
          items: {
            include: { product: true, weightOption: true },
            orderBy: { createdAt: 'asc' },
          },
        },
      });
      if (guestCart && !guestCart.userId) {
        await tx.cart.update({ where: { id: guestCart.id }, data: { userId } });
        cart = { ...guestCart, userId };
      }
    }

    if (!cart || cart.items.length === 0) {
      throw new AppError('سبد خرید خالی است.', 400, 'EMPTY_CART');
    }

    for (const item of cart.items) {
      if (!item.product.isActive) {
        throw new AppError(
          `محصول «${item.product.name}» در دسترس نیست.`,
          409,
          'PRODUCT_UNAVAILABLE'
        );
      }
      if (item.quantity < 1) {
        throw new AppError('تعداد یکی از اقلام معتبر نیست.', 422, 'INVALID_QUANTITY');
      }

      const reserved = await tx.weightOption.updateMany({
        where: { id: item.weightOptionId, stock: { gte: item.quantity } },
        data: { stock: { decrement: item.quantity } },
      });

      if (reserved.count === 0) {
        throw new AppError(
          `موجودی «${item.product.name}» کافی نیست. سبد خرید را به‌روز کنید.`,
          409,
          'OUT_OF_STOCK'
        );
      }
    }

    const subtotal = cart.items.reduce(
      (sum, item) => sum + item.weightOption.price * item.quantity,
      0
    );
    const total = subtotal + SHIPPING_FEE;
    const authority = randomBytes(18).toString('hex');

    const order = await tx.order.create({
      data: {
        code: generateOrderCode(),
        clientRequestId,
        userId,
        status: OrderStatus.PENDING_PAYMENT,
        subtotal,
        shippingFee: SHIPPING_FEE,
        total,
        recipientName: address.recipientName,
        phone: address.phone,
        province: address.province,
        city: address.city,
        address: address.address,
        postalCode: address.postalCode,
        note: address.note,
        items: {
          create: cart.items.map((item) => ({
            productId: item.productId,
            weightOptionId: item.weightOptionId,
            productName: item.product.name,
            optionLabel: item.weightOption.label,
            unitPrice: item.weightOption.price,
            quantity: item.quantity,
            lineTotal: item.weightOption.price * item.quantity,
            image: item.product.image,
          })),
        },
        events: {
          create: {
            status: OrderStatus.PENDING_PAYMENT,
            message: 'سفارش ثبت شد و در انتظار پرداخت است.',
          },
        },
        payment: {
          create: {
            provider,
            status: PaymentStatus.PENDING,
            amount: total,
            authority,
          },
        },
      },
      include: { payment: true },
    });

    return { order, created: true };
  });

  const payment = prepared.order.payment;
  if (!payment) {
    throw new AppError('رکورد پرداخت ایجاد نشد.', 500, 'PAYMENT_NOT_FOUND');
  }

  if (prepared.order.status === OrderStatus.PAID || payment.status === PaymentStatus.SUCCEEDED) {
    return { code: prepared.order.code, redirectUrl: null, alreadyProcessed: true };
  }

  if (payment.status !== PaymentStatus.PENDING) {
    await prisma.payment.update({
      where: { id: payment.id },
      data: { status: PaymentStatus.PENDING, failureReason: null },
    });
  }

  const gateway = getPaymentGateway(payment.provider);
  const { redirectUrl } = await gateway.createPayment({
    orderCode: prepared.order.code,
    amount: payment.amount,
    authority: payment.authority ?? randomBytes(18).toString('hex'),
  });

  return {
    code: prepared.order.code,
    redirectUrl,
    alreadyProcessed: !prepared.created,
  };
}

export async function retryOrderPayment(code: string, userId: string) {
  const order = await prisma.order.findFirst({
    where: { code, userId },
    include: { payment: true },
  });

  if (!order) throw new AppError('سفارش پیدا نشد.', 404, 'ORDER_NOT_FOUND');
  if (order.status === OrderStatus.PAID) {
    return { code: order.code, redirectUrl: null, alreadyProcessed: true };
  }
  if (order.status === OrderStatus.CANCELLED) {
    throw new AppError('این سفارش لغو شده است. سفارش جدید ثبت کنید.', 409, 'ORDER_CANCELLED');
  }
  if (!order.payment) {
    throw new AppError('رکورد پرداخت پیدا نشد.', 404, 'PAYMENT_NOT_FOUND');
  }

  const authority = randomBytes(18).toString('hex');
  const payment = await prisma.payment.update({
    where: { id: order.payment.id },
    data: {
      status: PaymentStatus.PENDING,
      authority,
      failureReason: null,
      verifiedAt: null,
    },
  });

  const gateway = getPaymentGateway(payment.provider);
  const { redirectUrl } = await gateway.createPayment({
    orderCode: order.code,
    amount: payment.amount,
    authority,
  });

  return { code: order.code, redirectUrl, alreadyProcessed: false };
}

export async function confirmPayment({
  provider,
  authority,
  status,
  signature,
}: {
  provider: string;
  authority: string;
  status: string | null;
  signature: string | null;
}) {
  const payment = await prisma.payment.findUnique({
    where: { authority },
    include: { order: true },
  });

  if (!payment) {
    throw new AppError('تراکنش پیدا نشد.', 404, 'PAYMENT_NOT_FOUND');
  }
  if (payment.provider.toLowerCase() !== provider.toLowerCase()) {
    throw new AppError('درگاه پرداخت با تراکنش هم‌خوان نیست.', 400, 'PAYMENT_PROVIDER_MISMATCH');
  }

  const gateway = getPaymentGateway(payment.provider);
  const result = await gateway.verifyCallback({
    authority,
    amount: payment.amount,
    status,
    signature,
  });

  if (result.ok) {
    const code = await withSerializableTransaction(async (tx) => {
      const fresh = await tx.payment.findUnique({
        where: { id: payment.id },
        include: { order: true },
      });
      if (!fresh) throw new AppError('تراکنش پیدا نشد.', 404, 'PAYMENT_NOT_FOUND');

      if (fresh.order.status === OrderStatus.CANCELLED) {
        throw new AppError(
          'این سفارش پیش از تایید پرداخت لغو شده است. برای بازگشت وجه با پشتیبانی تماس بگیرید.',
          409,
          'ORDER_CANCELLED'
        );
      }

      if (fresh.status !== PaymentStatus.SUCCEEDED) {
        await tx.payment.update({
          where: { id: fresh.id },
          data: {
            status: PaymentStatus.SUCCEEDED,
            referenceId: result.referenceId,
            failureReason: null,
            verifiedAt: new Date(),
          },
        });

        await tx.order.update({
          where: { id: fresh.orderId },
          data: { status: OrderStatus.PAID, paidAt: new Date() },
        });

        await tx.orderEvent.create({
          data: {
            orderId: fresh.orderId,
            status: OrderStatus.PAID,
            message: 'پرداخت با موفقیت تایید شد.',
          },
        });

        await clearUserCart(tx, fresh.order.userId);
      }

      return fresh.order.code;
    });

    return { code, ok: true };
  }

  await withSerializableTransaction(async (tx) => {
    const fresh = await tx.payment.findUnique({ where: { id: payment.id } });
    if (!fresh || fresh.status === PaymentStatus.SUCCEEDED) return;

    await tx.payment.update({
      where: { id: fresh.id },
      data: {
        status: result.canceled ? PaymentStatus.CANCELED : PaymentStatus.FAILED,
        failureReason: result.failureReason ?? 'پرداخت تایید نشد.',
      },
    });

    await tx.orderEvent.create({
      data: {
        orderId: fresh.orderId,
        status: OrderStatus.PENDING_PAYMENT,
        message: 'پرداخت ناموفق بود. سبد خرید و سفارش برای پرداخت مجدد حفظ شد.',
      },
    });
  });

  return {
    code: payment.order.code,
    ok: false,
    failureReason: result.failureReason ?? 'پرداخت تایید نشد.',
  };
}

function statusLabel(status: OrderStatus): string {
  const labels: Record<OrderStatus, string> = {
    PENDING_PAYMENT: 'در انتظار پرداخت',
    PAID: 'پرداخت شده',
    PROCESSING: 'در حال آماده‌سازی',
    SHIPPED: 'ارسال شده',
    DELIVERED: 'تحویل شده',
    CANCELLED: 'لغو شده',
  };
  return labels[status];
}

function activeStepFor(status: OrderStatus): number {
  switch (status) {
    case OrderStatus.SHIPPED:
      return 3;
    case OrderStatus.DELIVERED:
      return 4;
    case OrderStatus.PAID:
    case OrderStatus.PROCESSING:
      return 2;
    default:
      return 1;
  }
}

function buildSteps(order: OrderRow) {
  const activeStep = activeStepFor(order.status);
  const eventAt = (status: OrderStatus) =>
    order.events.find((event) => event.status === status)?.createdAt ?? null;

  const dates = [
    order.createdAt,
    eventAt(OrderStatus.PROCESSING) ?? eventAt(OrderStatus.PAID),
    eventAt(OrderStatus.SHIPPED),
    eventAt(OrderStatus.DELIVERED),
  ];
  const labels = ['ثبت سفارش', 'آماده‌سازی', 'ارسال شده', 'تحویل نهایی'];

  return labels.map((label, index) => {
    const step = index + 1;
    const delivered = order.status === OrderStatus.DELIVERED;
    return {
      label,
      date: dates[index] ? formatDate(dates[index]!) : null,
      done: delivered ? step <= 4 : step < activeStep,
      active: !delivered && order.status !== OrderStatus.CANCELLED && step === activeStep,
    };
  });
}

function mapItems(order: OrderRow) {
  return order.items.map((item) => ({
    id: item.id,
    productSlug: item.product?.slug ?? null,
    productName: item.productName,
    optionLabel: item.optionLabel,
    unitPrice: item.unitPrice,
    quantity: item.quantity,
    lineTotal: item.lineTotal,
    image: item.image,
  }));
}

function mapOrder(order: OrderRow): OrderView {
  return {
    code: order.code,
    status: order.status,
    statusLabel: statusLabel(order.status),
    activeStep: activeStepFor(order.status),
    steps: buildSteps(order),
    items: mapItems(order),
    subtotal: order.subtotal,
    shippingFee: order.shippingFee,
    total: order.total,
    createdAt: order.createdAt.toISOString(),
    paidAt: order.paidAt?.toISOString() ?? null,
    paymentStatus: order.payment?.status ?? null,
    recipientName: order.recipientName,
    phone: order.phone,
  };
}

export async function getOrderForConfirmation(code: string, userId: string) {
  const order = await prisma.order.findFirst({
    where: { code, userId },
    include: orderInclude,
  });
  return order ? mapOrder(order) : null;
}

export async function getOrderTracking(code: string): Promise<TrackingView | null> {
  const order = await prisma.order.findFirst({
    where: { code: code.trim().toUpperCase() },
    include: orderInclude,
  });

  if (!order) return null;

  return {
    code: order.code,
    status: order.status,
    statusLabel: statusLabel(order.status),
    activeStep: activeStepFor(order.status),
    steps: buildSteps(order),
    items: mapItems(order),
    subtotal: order.subtotal,
    shippingFee: order.shippingFee,
    total: order.total,
    createdAt: order.createdAt.toISOString(),
  };
}

export async function updateOrderStatus(code: string, nextStatus: OrderStatus) {
  const order = await prisma.order.findUnique({
    where: { code },
    include: { items: true, events: true, payment: true },
  });
  if (!order) throw new AppError('سفارش پیدا نشد.', 404, 'ORDER_NOT_FOUND');
  if (order.status === nextStatus) {
    const current = await prisma.order.findUniqueOrThrow({
      where: { id: order.id },
      include: orderInclude,
    });
    return mapOrder(current);
  }

  await withSerializableTransaction(async (tx) => {
    if (nextStatus === OrderStatus.CANCELLED && order.status !== OrderStatus.CANCELLED) {
      for (const item of order.items) {
        if (item.weightOptionId) {
          await tx.weightOption.update({
            where: { id: item.weightOptionId },
            data: { stock: { increment: item.quantity } },
          });
        }
      }
    }

    await tx.order.update({
      where: { id: order.id },
      data: {
        status: nextStatus,
        ...(nextStatus === OrderStatus.PAID && !order.paidAt
          ? { paidAt: new Date() }
          : {}),
      },
    });

    const messages: Partial<Record<OrderStatus, string>> = {
      PAID: 'پرداخت سفارش تایید شد.',
      PROCESSING: 'سفارش در حال آماده‌سازی است.',
      SHIPPED: 'سفارش تحویل شرکت حمل شد.',
      DELIVERED: 'سفارش به مشتری تحویل شد.',
      CANCELLED: 'سفارش لغو و موجودی آزاد شد.',
    };

    await tx.orderEvent.create({
      data: {
        orderId: order.id,
        status: nextStatus,
        message: messages[nextStatus] ?? 'وضعیت سفارش به‌روزرسانی شد.',
      },
    });
  });

  const updated = await prisma.order.findUniqueOrThrow({
    where: { id: order.id },
    include: orderInclude,
  });
  return mapOrder(updated);
}
