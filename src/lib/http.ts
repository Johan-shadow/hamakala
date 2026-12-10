import { NextResponse } from 'next/server';
import { ZodError } from 'zod';

export class AppError extends Error {
  constructor(
    message: string,
    public readonly status = 400,
    public readonly code = 'BAD_REQUEST'
  ) {
    super(message);
    this.name = 'AppError';
  }
}

export function jsonError(error: unknown) {
  if (error instanceof AppError) {
    return NextResponse.json(
      { error: error.message, code: error.code },
      { status: error.status }
    );
  }

  if (error instanceof ZodError) {
    return NextResponse.json(
      {
        error: error.issues[0]?.message ?? 'اطلاعات ارسال‌شده معتبر نیست.',
        code: 'VALIDATION_ERROR',
      },
      { status: 422 }
    );
  }

  console.error(error);
  return NextResponse.json(
    { error: 'خطای غیرمنتظره رخ داد. لطفاً دوباره تلاش کنید.', code: 'INTERNAL_ERROR' },
    { status: 500 }
  );
}

export async function readJson(request: Request): Promise<unknown> {
  try {
    return await request.json();
  } catch {
    throw new AppError('بدنه درخواست معتبر نیست.', 400, 'INVALID_JSON');
  }
}

export function assertSameOrigin(request: Request) {
  const origin = request.headers.get('origin');
  if (!origin) return;

  const allowed = process.env.NEXT_PUBLIC_APP_URL ?? 'http://localhost:3000';
  const host = request.headers.get('host');
  const requestUrl = new URL(request.url);
  const sameHost = host ? origin === `${requestUrl.protocol}//${host}` : false;

  if (!sameHost && origin !== allowed) {
    throw new AppError('درخواست از مبدأ نامعتبر رد شد.', 403, 'INVALID_ORIGIN');
  }
}
