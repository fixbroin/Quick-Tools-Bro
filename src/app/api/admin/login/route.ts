import { NextRequest, NextResponse } from 'next/server';
import {
  authenticateAdmin,
  createSessionCookieOptions,
  makeAdminToken,
} from '@/lib/admin-auth';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const email = String(body?.email || '').trim();
    const password = String(body?.password || '');

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password are required.' }, { status: 400 });
    }

    const admin = await authenticateAdmin(email, password);
    if (!admin) {
      return NextResponse.json({ error: 'Invalid admin email or password.' }, { status: 401 });
    }

    const isHttps =
      request.headers.get('x-forwarded-proto')?.includes('https') ||
      request.nextUrl.protocol === 'https:';
    const token = makeAdminToken(admin);
    const response = NextResponse.json({ ok: true, admin: { id: admin.id, email: admin.email } });
    response.cookies.set(createSessionCookieOptions(token, isHttps));
    return response;
  } catch (error) {
    console.error('Admin login error:', error);
    return NextResponse.json({ error: 'Database connection error during login.' }, { status: 500 });
  }
}
