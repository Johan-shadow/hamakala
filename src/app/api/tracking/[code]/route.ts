import { NextResponse } from 'next/server';
import { getOrderTracking } from '@/lib/orders/service';
import { jsonError } from '@/lib/http';

export async function GET(
  _request: Request,
  context: { params: Promise<{ code: string }> }
) {
  try {
    const { code } = await context.params;
    const order = await getOrderTracking(code);

    if (!order) {
      return NextResponse.json(
        { error: 'سفارشی با این شماره پیدا نشد.', code: 'ORDER_NOT_FOUND' },
        { status: 404 }
      );
    }

    return NextResponse.json({ order });
  } catch (error) {
    return jsonError(error);
  }
}
