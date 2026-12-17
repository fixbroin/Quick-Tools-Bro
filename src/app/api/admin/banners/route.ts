import { NextRequest, NextResponse } from 'next/server';
import pool, { initDb } from '@/lib/db';
import { getAuthenticatedAdmin } from '@/lib/admin-auth';
import { getPublicSitePayload, invalidateSiteCache } from '@/lib/site-settings';
import type { ResultSetHeader, RowDataPacket } from 'mysql2';

export const dynamic = 'force-dynamic';

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }
  const payload = await getPublicSitePayload(true);
  return NextResponse.json({ banners: payload.banners });
}

export async function POST(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await initDb();
    const body = await request.json();
    const title = String(body?.title || 'Promotional Banner').trim() || 'Promotional Banner';
    const imageUrl = String(body?.imageUrl || '').trim();
    const linkUrl = String(body?.linkUrl || '').trim() || 'https://usebro.in';
    const targetScope = ['both', 'home', 'tools'].includes(body?.targetScope) ? body.targetScope : 'both';
    const sortOrder = Number.isFinite(Number(body?.sortOrder)) ? Number(body.sortOrder) : 0;
    const isActive = body?.isActive !== false;

    if (!imageUrl) {
      return NextResponse.json({ error: 'Banner image URL or uploaded image is required.' }, { status: 400 });
    }

    const [res] = await pool.query<ResultSetHeader>(
      'INSERT INTO promo_banners (title, image_url, link_url, target_scope, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?)',
      [title, imageUrl, linkUrl, targetScope, sortOrder, isActive ? 1 : 0]
    );

    invalidateSiteCache();
    const payload = await getPublicSitePayload(true);
    return NextResponse.json({ ok: true, id: res.insertId, banners: payload.banners });
  } catch (error) {
    console.error('Create banner error:', error);
    return NextResponse.json({ error: 'Failed to create promotional banner.' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await initDb();
    const body = await request.json();
    const id = Number(body?.id);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ error: 'Valid banner ID is required.' }, { status: 400 });
    }

    const title = String(body?.title || 'Promotional Banner').trim() || 'Promotional Banner';
    const imageUrl = String(body?.imageUrl || '').trim();
    const linkUrl = String(body?.linkUrl || '').trim() || 'https://usebro.in';
    const targetScope = ['both', 'home', 'tools'].includes(body?.targetScope) ? body.targetScope : 'both';
    const sortOrder = Number.isFinite(Number(body?.sortOrder)) ? Number(body.sortOrder) : 0;
    const isActive = Boolean(body?.isActive);
    const resetClicks = Boolean(body?.resetClicks);

    if (!imageUrl) {
      return NextResponse.json({ error: 'Banner image URL is required.' }, { status: 400 });
    }

    await pool.query(
      `UPDATE promo_banners
       SET title = ?, image_url = ?, link_url = ?, target_scope = ?, sort_order = ?, is_active = ?${
         resetClicks ? ', clicks = 0' : ''
       }
       WHERE id = ?`,
      [title, imageUrl, linkUrl, targetScope, sortOrder, isActive ? 1 : 0, id]
    );

    invalidateSiteCache();
    const payload = await getPublicSitePayload(true);
    return NextResponse.json({ ok: true, banners: payload.banners });
  } catch (error) {
    console.error('Update banner error:', error);
    return NextResponse.json({ error: 'Failed to update promotional banner.' }, { status: 500 });
  }
}

export async function DELETE(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    await initDb();
    const idParam = request.nextUrl.searchParams.get('id');
    const id = Number(idParam);
    if (!Number.isInteger(id) || id <= 0) {
      return NextResponse.json({ error: 'Valid banner ID is required.' }, { status: 400 });
    }

    const [bannerRows] = await pool.query<RowDataPacket[]>(
      'SELECT image_url FROM promo_banners WHERE id = ? LIMIT 1',
      [id]
    );
    const deletedImageUrl = bannerRows[0]?.image_url ? String(bannerRows[0].image_url) : '';

    await pool.query('DELETE FROM promo_banners WHERE id = ?', [id]);

    if (deletedImageUrl.startsWith('/banners/')) {
      const [metaRows] = await pool.query<RowDataPacket[]>(
        'SELECT setting_value FROM site_settings WHERE setting_key = ? LIMIT 1',
        ['deleted_default_banners']
      );
      let list: string[] = [];
      if (metaRows.length > 0) {
        try {
          list = JSON.parse(String(metaRows[0].setting_value || '[]'));
        } catch {
          list = [];
        }
      }
      if (!list.includes(deletedImageUrl)) {
        list.push(deletedImageUrl);
        await pool.query(
          `INSERT INTO site_settings (setting_key, setting_value) VALUES ('deleted_default_banners', ?)
           ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
          [JSON.stringify(list)]
        );
      }
    }

    invalidateSiteCache();
    const payload = await getPublicSitePayload(true);
    return NextResponse.json({ ok: true, banners: payload.banners });
  } catch (error) {
    console.error('Delete banner error:', error);
    return NextResponse.json({ error: 'Failed to delete banner.' }, { status: 500 });
  }
}
