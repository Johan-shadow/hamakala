import { NextResponse } from 'next/server';
import { requestOtpSchema } from '@/lib/auth/validation';
import { requestOtp } from '@/lib/auth/otp';
import { assertSameOrigin, jsonError, readJson } from '@/lib/http';

export async function POST(request: Request) {
  try {
    assertSameOrigin(request);
    const body = await readJson(request);
    const { phone } = requestOtpSchema.parse(body);
    const result = await requestOtp(phone);
    return NextResponse.json(result);
  } catch (error) {
    return jsonError(error);
  }
}
