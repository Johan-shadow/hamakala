import { z } from 'zod';
import { phoneSchema } from '@/lib/auth/validation';

export const checkoutAddressSchema = z.object({
  recipientName: z
    .string()
    .trim()
    .min(2, 'نام گیرنده را کامل وارد کنید.')
    .max(80, 'نام گیرنده طولانی است.'),
  phone: phoneSchema,
  province: z.string().trim().min(2, 'استان را وارد کنید.').max(50),
  city: z.string().trim().min(2, 'شهر را وارد کنید.').max(50),
  address: z
    .string()
    .trim()
    .min(10, 'نشانی را کامل‌تر وارد کنید.')
    .max(300, 'نشانی طولانی است.'),
  postalCode: z
    .string()
    .trim()
    .regex(/^\d{10}$/, 'کد پستی باید ۱۰ رقم باشد.')
    .optional()
    .or(z.literal('')),
  note: z.string().trim().max(300, 'توضیحات طولانی است.').optional(),
});

export const createOrderSchema = checkoutAddressSchema.extend({
  clientRequestId: z.string().trim().min(8).max(64),
});

export type CheckoutAddressInput = z.infer<typeof checkoutAddressSchema>;
