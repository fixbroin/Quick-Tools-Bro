import { NextRequest, NextResponse } from 'next/server';
import pool, { initDb } from '@/lib/db';
import { getAuthenticatedAdmin } from '@/lib/admin-auth';
import type { RowDataPacket } from 'mysql2';

export const dynamic = 'force-dynamic';

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await initDb();
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT id, original_url, short_code, clicks, created_at FROM short_links ORDER BY created_at DESC LIMIT 200'
    );
    return NextResponse.json({ links: rows });
  } catch (error) {
    console.error('Short links fetch error:', error);
    return NextResponse.json({ error: 'Failed to load short links.' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await initDb();
    const id = Number(request.nextUrl.searchParams.get('id'));
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ error: 'Valid link id required.' }, { status: 400 });
    }
    await pool.query('DELETE FROM short_links WHERE id = ?', [id]);
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error('Delete short link error:', error);
    return NextResponse.json({ error: 'Failed to delete short link.' }, { status: 500 });
  }
}
