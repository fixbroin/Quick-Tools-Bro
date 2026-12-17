import { NextRequest, NextResponse } from 'next/server';
import pool from '@/lib/db';
import {
  createSessionCookieOptions,
  getAuthenticatedAdmin,
  hashPassword,
  makeAdminToken,
  verifyPassword,
} from '@/lib/admin-auth';
import type { RowDataPacket } from 'mysql2';

export async function PUT(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = await request.json();
    const currentPassword = String(body?.currentPassword || '');
    const newEmail = String(body?.newEmail || admin.email).trim().toLowerCase();
    const newPassword = String(body?.newPassword || '');

    if (!currentPassword) {
      return NextResponse.json({ error: 'Current password is required to confirm changes.' }, { status: 400 });
    }

    if (!newEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(newEmail)) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }

    if (newPassword && newPassword.length < 6) {
      return NextResponse.json({ error: 'New password must be at least 6 characters.' }, { status: 400 });
    }

    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT id, email, password_hash FROM admin_users WHERE id = ? LIMIT 1',
      [admin.id]
    );
    if (rows.length === 0) {
      return NextResponse.json({ error: 'Admin account not found.' }, { status: 404 });
    }

    if (!verifyPassword(currentPassword, String(rows[0].password_hash))) {
      return NextResponse.json({ error: 'Current password is incorrect.' }, { status: 403 });
    }

    const nextHash = newPassword ? hashPassword(newPassword) : String(rows[0].password_hash);

    await pool.query(
      'UPDATE admin_users SET email = ?, password_hash = ? WHERE id = ?',
      [newEmail, nextHash, admin.id]
    );

    const isHttps =
      request.headers.get('x-forwarded-proto')?.includes('https') ||
      request.nextUrl.protocol === 'https:';
    const updatedAdmin = { id: admin.id, email: newEmail };
    const token = makeAdminToken(updatedAdmin);
    const response = NextResponse.json({ ok: true, admin: updatedAdmin });
    response.cookies.set(createSessionCookieOptions(token, isHttps));
    return response;
  } catch (error) {
    console.error('Update credentials error:', error);
    return NextResponse.json({ error: 'Failed to update admin credentials.' }, { status: 500 });
  }
}
