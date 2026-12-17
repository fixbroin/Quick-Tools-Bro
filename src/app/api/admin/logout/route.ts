import { NextRequest, NextResponse } from 'next/server';
import { createClearedCookieOptions } from '@/lib/admin-auth';

export async function POST(request: NextRequest) {
  const isHttps =
    request.headers.get('x-forwarded-proto')?.includes('https') ||
    request.nextUrl.protocol === 'https:';
  const response = NextResponse.json({ ok: true });
  response.cookies.set(createClearedCookieOptions(isHttps));
  return response;
}
