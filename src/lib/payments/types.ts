import type { PaymentProvider } from '@prisma/client';

export interface CreatePaymentInput {
  orderCode: string;
  amount: number;
  authority: string;
}

export interface VerifyPaymentInput {
  authority: string;
  amount: number;
  status: string | null;
  signature: string | null;
}

export interface VerifyPaymentResult {
  ok: boolean;
  canceled?: boolean;
  referenceId?: string;
  failureReason?: string;
}

export interface PaymentGateway {
  provider: PaymentProvider;
  createPayment(input: CreatePaymentInput): Promise<{ redirectUrl: string }>;
  verifyCallback(input: VerifyPaymentInput): Promise<VerifyPaymentResult>;
}
