import { NextResponse } from 'next/server';

export const dynamic = 'force-dynamic';

export function GET(request: Request) {
  return NextResponse.json({
    acceptEncoding: request.headers.get('accept-encoding'),
    via: request.headers.get('via'),
    cdnLoop: request.headers.get('cdn-loop'),
    ua: request.headers.get('user-agent'),
  });
}
