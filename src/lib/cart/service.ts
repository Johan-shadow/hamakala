import { randomBytes } from 'node:crypto';
import type { Prisma } from '@prisma/client';
import { prisma } from '@/lib/prisma';
import { withSerializableTransaction } from '@/lib/db';
import { AppError } from '@/lib/http';
import { MAX_CART_QUANTITY, SHIPPING_FEE } from '@/lib/constants';
import type { CartDTO } from './types';

const cartInclude = {
  items: {
    orderBy: { createdAt: 'asc' },
    include: { product: true, weightOption: true },
  },
} satisfies Prisma.CartInclude;

export type CartWithItems = Prisma.CartGetPayload<{ include: typeof cartInclude }>;

function createToken() {
  return randomBytes(24).toString('base64url');
}

export function serializeCart(cart: CartWithItems | null): CartDTO {
  if (!cart) {
    return { itemCount: 0, subtotal: 0, shippingFee: 0, total: 0, items: [] };
  }

  const items = cart.items.map((item) => ({
    id: item.id,
    productId: item.productId,
    productSlug: item.product.slug,
    productName: item.product.name,
    image: item.product.image,
    optionId: item.weightOptionId,
    optionLabel: item.weightOption.label,
    shortLabel: item.weightOption.shortLabel,
    unitPrice: item.weightOption.price,
    quantity: item.quantity,
    lineTotal: item.weightOption.price * item.quantity,
    stock: item.weightOption.stock,
  }));

  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const shippingFee = itemCount > 0 ? SHIPPING_FEE : 0;

  return {
    itemCount,
    subtotal,
    shippingFee,
    total: subtotal + shippingFee,
    items,
  };
}

export async function getCartByToken(token: string | null | undefined) {
  if (!token) return null;
  return prisma.cart.findUnique({ where: { token }, include: cartInclude });
}

export async function getCartForUser(userId: string) {
  return prisma.cart.findUnique({ where: { userId }, include: cartInclude });
}

export async function resolveCartForRead({
  token,
  userId,
}: {
  token?: string | null;
  userId?: string | null;
}) {
  if (userId) {
    const userCart = await getCartForUser(userId);
    if (userCart) return userCart;
  }
  return getCartByToken(token);
}

export async function attachCartToUser(
  tx: Prisma.TransactionClient,
  userId: string,
  token?: string | null
): Promise<{ cartId: string; token: string }> {
  const userCart = await tx.cart.findUnique({ where: { userId } });
  const guestCart = token ? await tx.cart.findUnique({ where: { token } }) : null;

  if (guestCart && guestCart.userId === userId) {
    return { cartId: guestCart.id, token: guestCart.token };
  }

  if (!userCart) {
    if (guestCart) {
      try {
        await tx.cart.update({ where: { id: guestCart.id }, data: { userId } });
        return { cartId: guestCart.id, token: guestCart.token };
      } catch (error) {
        if ((error as { code?: string }).code !== 'P2002') throw error;
        const concurrent = await tx.cart.findUnique({ where: { userId } });
        if (!concurrent) throw error;
        return mergeCarts(tx, concurrent, guestCart);
      }
    }

    const created = await tx.cart.create({
      data: { userId, token: createToken() },
    });
    return { cartId: created.id, token: created.token };
  }

  return mergeCarts(tx, userCart, guestCart);
}

async function mergeCarts(
  tx: Prisma.TransactionClient,
  userCart: { id: string; token: string },
  guestCart: { id: string } | null
): Promise<{ cartId: string; token: string }> {
  if (!guestCart || guestCart.id === userCart.id) {
    return { cartId: userCart.id, token: userCart.token };
  }

  const guestItems = await tx.cartItem.findMany({ where: { cartId: guestCart.id } });
  for (const item of guestItems) {
    const existing = await tx.cartItem.findUnique({
      where: {
        cartId_weightOptionId: {
          cartId: userCart.id,
          weightOptionId: item.weightOptionId,
        },
      },
    });
    const quantity = Math.min(
      MAX_CART_QUANTITY,
      (existing?.quantity ?? 0) + item.quantity
    );

    await tx.cartItem.upsert({
      where: {
        cartId_weightOptionId: {
          cartId: userCart.id,
          weightOptionId: item.weightOptionId,
        },
      },
      update: { quantity },
      create: {
        cartId: userCart.id,
        productId: item.productId,
        weightOptionId: item.weightOptionId,
        quantity,
      },
    });
  }

  await tx.cart.delete({ where: { id: guestCart.id } });
  return { cartId: userCart.id, token: userCart.token };
}

export async function getOrCreateCartForMutation({
  token,
  userId,
}: {
  token?: string | null;
  userId?: string | null;
}): Promise<{ cartId: string; token: string }> {
  if (userId) {
    return withSerializableTransaction(async (tx) => attachCartToUser(tx, userId, token));
  }

  if (token) {
    const existing = await prisma.cart.findUnique({ where: { token } });
    if (existing) {
      return { cartId: existing.id, token: existing.token };
    }
  }

  const created = await prisma.cart.create({
    data: { token: token ?? createToken() },
  });
  return { cartId: created.id, token: created.token };
}

export async function addCartItem({
  token,
  userId,
  optionId,
  quantity,
}: {
  token?: string | null;
  userId?: string | null;
  optionId: string;
  quantity: number;
}) {
  if (!Number.isInteger(quantity) || quantity < 1 || quantity > MAX_CART_QUANTITY) {
    throw new AppError('تعداد انتخاب‌شده معتبر نیست.', 422, 'INVALID_QUANTITY');
  }

  const { cartId, token: cartToken } = await getOrCreateCartForMutation({ token, userId });

  await withSerializableTransaction(async (tx) => {
    const option = await tx.weightOption.findUnique({
      where: { id: optionId },
      include: { product: true },
    });

    if (!option || !option.product.isActive) {
      throw new AppError('این محصول در دسترس نیست.', 404, 'PRODUCT_NOT_FOUND');
    }

    const current = await tx.cartItem.findUnique({
      where: { cartId_weightOptionId: { cartId, weightOptionId: optionId } },
    });
    const nextQuantity = (current?.quantity ?? 0) + quantity;

    if (nextQuantity > MAX_CART_QUANTITY) {
      throw new AppError(
        `حداکثر ${MAX_CART_QUANTITY} عدد از هر گزینه در سبد خرید مجاز است.`,
        422,
        'CART_LIMIT'
      );
    }
    if (nextQuantity > option.stock) {
      throw new AppError(
        `موجودی این گزینه کافی نیست. حداکثر ${option.stock} عدد قابل سفارش است.`,
        409,
        'OUT_OF_STOCK'
      );
    }

    await tx.cartItem.upsert({
      where: { cartId_weightOptionId: { cartId, weightOptionId: optionId } },
      update: { quantity: nextQuantity },
      create: {
        cartId,
        productId: option.productId,
        weightOptionId: optionId,
        quantity,
      },
    });
  });

  return { cart: await getCartByToken(cartToken), token: cartToken };
}

export async function updateCartItem({
  token,
  userId,
  itemId,
  quantity,
}: {
  token?: string | null;
  userId?: string | null;
  itemId: string;
  quantity: number;
}) {
  const cart = await resolveCartForRead({ token, userId });
  if (!cart) throw new AppError('سبد خرید پیدا نشد.', 404, 'CART_NOT_FOUND');

  const item = cart.items.find((entry) => entry.id === itemId);
  if (!item) throw new AppError('این قلم در سبد خرید نیست.', 404, 'CART_ITEM_NOT_FOUND');

  if (quantity <= 0) {
    await prisma.cartItem.delete({ where: { id: itemId } });
  } else {
    if (quantity > MAX_CART_QUANTITY) {
      throw new AppError(
        `حداکثر ${MAX_CART_QUANTITY} عدد از هر گزینه در سبد خرید مجاز است.`,
        422,
        'CART_LIMIT'
      );
    }
    if (quantity > item.weightOption.stock) {
      throw new AppError(
        `موجودی این گزینه کافی نیست. حداکثر ${item.weightOption.stock} عدد قابل سفارش است.`,
        409,
        'OUT_OF_STOCK'
      );
    }

    await prisma.cartItem.update({ where: { id: itemId }, data: { quantity } });
  }

  return { cart: await getCartByToken(cart.token), token: cart.token };
}

export async function removeCartItem({
  token,
  userId,
  itemId,
}: {
  token?: string | null;
  userId?: string | null;
  itemId: string;
}) {
  const cart = await resolveCartForRead({ token, userId });
  if (!cart) throw new AppError('سبد خرید پیدا نشد.', 404, 'CART_NOT_FOUND');

  if (!cart.items.some((entry) => entry.id === itemId)) {
    throw new AppError('این قلم در سبد خرید نیست.', 404, 'CART_ITEM_NOT_FOUND');
  }

  await prisma.cartItem.delete({ where: { id: itemId } });
  return { cart: await getCartByToken(cart.token), token: cart.token };
}

export async function clearUserCart(tx: Prisma.TransactionClient, userId: string) {
  const cart = await tx.cart.findUnique({ where: { userId } });
  if (cart) {
    await tx.cartItem.deleteMany({ where: { cartId: cart.id } });
  }
}
