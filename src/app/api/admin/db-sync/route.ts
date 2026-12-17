import { NextResponse } from 'next/server';
import pool, { getDbName, initDb } from '@/lib/db';
import { getAuthenticatedAdmin, ensureAdminSeeded } from '@/lib/admin-auth';
import { getPublicSitePayload, invalidateSiteCache } from '@/lib/site-settings';
import type { RowDataPacket } from 'mysql2';

async function collectDbSummary() {
  const [[adminCount]] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) as cnt FROM admin_users');
  const [[bannerCount]] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) as cnt FROM promo_banners');
  const [[linkCount]] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) as cnt FROM short_links');
  const [[mediaCount]] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) as cnt FROM admin_media');
  const [[settingsCount]] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) as cnt FROM site_settings');
  const [[mediaSizeRow]] = await pool.query<RowDataPacket[]>(
    'SELECT COALESCE(SUM(size_bytes), 0) as totalBytes FROM admin_media'
  );
  const [mediaRows] = await pool.query<RowDataPacket[]>(
    'SELECT id, filename, mime_type, size_bytes, created_at FROM admin_media ORDER BY created_at DESC LIMIT 100'
  );

  return {
    database: getDbName(),
    counts: {
      adminUsers: Number(adminCount?.cnt || 0),
      promoBanners: Number(bannerCount?.cnt || 0),
      shortLinks: Number(linkCount?.cnt || 0),
      uploadedMedia: Number(mediaCount?.cnt || 0),
      settingsRows: Number(settingsCount?.cnt || 0),
      totalMediaBytes: Number(mediaSizeRow?.totalBytes || 0),
    },
    media: mediaRows.map((row) => ({
      id: String(row.id),
      filename: String(row.filename),
      mimeType: String(row.mime_type),
      sizeBytes: Number(row.size_bytes || 0),
      createdAt: row.created_at ? new Date(row.created_at).toISOString() : null,
      url: `/api/media/${row.id}`,
    })),
  };
}

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await initDb();
    const summary = await collectDbSummary();
    return NextResponse.json({ ok: true, ...summary });
  } catch (error) {
    console.error('Admin DB status error:', error);
    return NextResponse.json({ error: 'Failed to inspect database.' }, { status: 500 });
  }
}

export async function POST() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    invalidateSiteCache();
    await initDb();
    await ensureAdminSeeded();
    const payload = await getPublicSitePayload(true);
    const summary = await collectDbSummary();

    return NextResponse.json({
      ok: true,
      ...summary,
      banners: payload.banners,
    });
  } catch (error) {
    console.error('Admin DB sync error:', error);
    return NextResponse.json({ error: 'Database sync failed.' }, { status: 500 });
  }
}
