import { NextRequest, NextResponse } from 'next/server';
import pool, { initDb } from '@/lib/db';
import { invalidateSiteCache } from '@/lib/site-settings';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const bannerId = Number(body?.id);
    if (!Number.isInteger(bannerId) || bannerId <= 0) {
      return NextResponse.json({ error: 'Invalid banner id' }, { status: 400 });
    }
    await initDb();
    await pool.query('UPDATE promo_banners SET clicks = clicks + 1 WHERE id = ?', [bannerId]);
    invalidateSiteCache();
    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
