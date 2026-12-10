import { AppError } from '@/lib/http';

export interface SmsService {
  sendOtp(phone: string, code: string): Promise<void>;
}

class ConsoleSmsService implements SmsService {
  async sendOtp(phone: string, code: string) {
    if (process.env.NODE_ENV === 'production') {
      throw new AppError(
        'سرویس پیامک در محیط اجرا پیکربندی نشده است.',
        503,
        'SMS_NOT_CONFIGURED'
      );
    }
    console.info(`[SMS:console] کد تایید ${phone}: ${code}`);
  }
}

/**
 * لایه sms.ir عمداً فقط به‌صورت قرارداد و بدون فراخوانی شبکه پیاده‌سازی شده است.
 * برای اتصال واقعی، این کلاس را با کلید و قالب env تکمیل کنید.
 */
class SmsIrService implements SmsService {
  async sendOtp(): Promise<void> {
    throw new AppError(
      'اتصال به sms.ir هنوز فعال نشده است. SMS_PROVIDER را روی console بگذارید.',
      503,
      'SMS_NOT_CONFIGURED'
    );
  }
}

export function getSmsService(): SmsService {
  const provider = (process.env.SMS_PROVIDER ?? 'console').toLowerCase();
  if (provider === 'smsir') return new SmsIrService();
  return new ConsoleSmsService();
}
