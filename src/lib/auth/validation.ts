import { z } from 'zod';
import { normalizePhone } from '@/lib/format';

export const phoneSchema = z
  .string()
  .trim()
  .min(1, 'شماره موبایل را وارد کنید.')
  .transform(normalizePhone)
  .refine((value) => /^09\d{9}$/.test(value), 'شماره موبایل معتبر نیست.');

export const otpCodeSchema = z
  .string()
  .trim()
  .transform((value) => value.replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit))))
  .refine((value) => /^\d{5}$/.test(value), 'کد تایید باید ۵ رقم باشد.');

export const requestOtpSchema = z.object({
  phone: phoneSchema,
});

export const verifyOtpSchema = z.object({
  phone: phoneSchema,
  code: otpCodeSchema,
});
