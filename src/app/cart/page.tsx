import type { Metadata } from 'next';
import { CartView } from '@/components/cart/cart-view';

export const metadata: Metadata = {
  title: 'سبد خرید',
  description: 'سبد خرید هاما کالا؛ تعداد و وزن اقلام را بررسی کنید.',
};

export default function CartPage() {
  return <CartView />;
}
