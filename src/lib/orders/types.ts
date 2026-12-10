import type { OrderStatus, PaymentStatus } from '@prisma/client';

export interface CheckoutAddress {
  recipientName: string;
  phone: string;
  province: string;
  city: string;
  address: string;
  postalCode: string | null;
  note: string | null;
}

export interface OrderItemView {
  id: string;
  productSlug: string | null;
  productName: string;
  optionLabel: string;
  unitPrice: number;
  quantity: number;
  lineTotal: number;
  image: string;
}

export interface TimelineStep {
  label: string;
  date: string | null;
  done: boolean;
  active: boolean;
}

export interface OrderView {
  code: string;
  status: OrderStatus;
  statusLabel: string;
  activeStep: number;
  steps: TimelineStep[];
  items: OrderItemView[];
  subtotal: number;
  shippingFee: number;
  total: number;
  createdAt: string;
  paidAt: string | null;
  paymentStatus: PaymentStatus | null;
  recipientName: string;
  phone: string;
}

export interface TrackingView {
  code: string;
  status: OrderStatus;
  statusLabel: string;
  activeStep: number;
  steps: TimelineStep[];
  items: OrderItemView[];
  subtotal: number;
  shippingFee: number;
  total: number;
  createdAt: string;
}
