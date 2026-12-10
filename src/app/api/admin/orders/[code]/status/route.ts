import { NextResponse } from 'next/server';
import { OrderStatus } from '@prisma/client';
import { z } from 'zod';
import { getCurrentUser } from '@/lib/auth/session';
import { updateOrderStatus } from '@/lib/orders/service';
import { AppError, assertSameOrigin, jsonError, readJson } from '@/lib/http';

const statusSchema = z.object({
  status: z.enum([
    OrderStatus.PAID,
    OrderStatus.PROCESSING,
    OrderStatus.SHIPPED,
    OrderStatus.DELIVERED,
    OrderStatus.CANCELLED,
  ]),
});

export async function PATCH(
  request: Request,
  context: { params: Promise<{ code: string }> }
) {
  try {
    assertSameOrigin(request);
    const user = await getCurrentUser();
    if (!user) throw new AppError('ابتدا وارد شوید.', 401, 'UNAUTHORIZED');
    if (user.role !== 'ADMIN') {
      throw new AppError('دسترسی به این عملیات مجاز نیست.', 403, 'FORBIDDEN');
    }

    const body = await readJson(request);
    const { status } = statusSchema.parse(body);
    const { code } = await context.params;
    const order = await updateOrderStatus(code, status);

    return NextResponse.json({ order });
  } catch (error) {
    return jsonError(error);
  }
}
