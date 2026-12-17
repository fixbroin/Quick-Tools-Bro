import { NextRequest, NextResponse } from 'next/server';
import JSZip from 'jszip';
import pool, { initDb } from '@/lib/db';
import { getAuthenticatedAdmin } from '@/lib/admin-auth';
import { invalidateSiteCache } from '@/lib/site-settings';

const CHUNK_SIZE = 256 * 1024;
const MAX_BACKUP_BYTES = 64 * 1024 * 1024;

interface SnapshotData {
  version?: number;
  site_settings?: Array<{ setting_key: string; setting_value: string }>;
  promo_banners?: Array<{
    id?: number;
    title: string;
    image_url: string;
    link_url: string;
    target_scope?: 'both' | 'home' | 'tools';
    sort_order?: number;
    is_active?: number | boolean;
    clicks?: number;
  }>;
  short_links?: Array<{
    original_url: string;
    short_code: string;
    clicks?: number;
  }>;
  media_manifest?: Array<{
    id: string;
    filename: string;
    mime_type: string;
    size_bytes?: number;
    zip_path: string;
  }>;
}

export async function POST(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: 'Please select a .zip or .json backup file.' }, { status: 400 });
    }

    if (file.size <= 0 || file.size > MAX_BACKUP_BYTES) {
      return NextResponse.json({ error: 'Backup file size must be between 1 byte and 64 MB.' }, { status: 400 });
    }

    const lowerName = (file.name || '').toLowerCase();
    const arrayBuffer = await file.arrayBuffer();

    let snapshot: SnapshotData | null = null;
    let zipArchive: JSZip | null = null;

    if (lowerName.endsWith('.zip')) {
      zipArchive = await JSZip.loadAsync(arrayBuffer);
      const dbJsonFile = zipArchive.file('database.json');
      if (!dbJsonFile) {
        return NextResponse.json(
          { error: 'Invalid backup ZIP: database.json was not found inside the archive.' },
          { status: 400 }
        );
      }
      const rawJson = await dbJsonFile.async('string');
      snapshot = JSON.parse(rawJson) as SnapshotData;
    } else if (lowerName.endsWith('.json')) {
      const rawJson = Buffer.from(arrayBuffer).toString('utf-8');
      snapshot = JSON.parse(rawJson) as SnapshotData;
    } else {
      return NextResponse.json(
        { error: 'Unsupported format. Upload a UseBro .zip backup or .json config snapshot.' },
        { status: 400 }
      );
    }

    if (!snapshot || typeof snapshot !== 'object') {
      return NextResponse.json({ error: 'Malformed backup data.' }, { status: 400 });
    }

    await initDb();
    const connection = await pool.getConnection();
    const restoredCounts = {
      settings: 0,
      banners: 0,
      shortLinks: 0,
      mediaFiles: 0,
    };

    try {
      await connection.beginTransaction();

      // 1. Restore site_settings
      if (Array.isArray(snapshot.site_settings)) {
        for (const row of snapshot.site_settings) {
          if (!row?.setting_key || typeof row.setting_value !== 'string') continue;
          await connection.query(
            `INSERT INTO site_settings (setting_key, setting_value)
             VALUES (?, ?)
             ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
            [String(row.setting_key).slice(0, 100), row.setting_value]
          );
          restoredCounts.settings += 1;
        }
      }

      // 2. Restore promo_banners (replace with backed-up list when present)
      if (Array.isArray(snapshot.promo_banners)) {
        await connection.query('DELETE FROM promo_banners');
        for (const b of snapshot.promo_banners) {
          if (!b?.image_url || !b?.link_url) continue;
          const scope =
            b.target_scope === 'home' || b.target_scope === 'tools' ? b.target_scope : 'both';
          await connection.query(
            `INSERT INTO promo_banners (title, image_url, link_url, target_scope, sort_order, is_active, clicks)
             VALUES (?, ?, ?, ?, ?, ?, ?)`,
            [
              String(b.title || 'Promotional Banner').slice(0, 255),
              String(b.image_url),
              String(b.link_url),
              scope,
              Number(b.sort_order ?? 0),
              b.is_active ? 1 : 0,
              Number(b.clicks ?? 0),
            ]
          );
          restoredCounts.banners += 1;
        }
      }

      // 3. Restore short_links (upsert by short_code)
      if (Array.isArray(snapshot.short_links)) {
        for (const l of snapshot.short_links) {
          if (!l?.short_code || !l?.original_url) continue;
          await connection.query(
            `INSERT INTO short_links (original_url, short_code, clicks)
             VALUES (?, ?, ?)
             ON DUPLICATE KEY UPDATE
               original_url = VALUES(original_url),
               clicks = GREATEST(clicks, VALUES(clicks))`,
            [String(l.original_url), String(l.short_code).slice(0, 100), Number(l.clicks ?? 0)]
          );
          restoredCounts.shortLinks += 1;
        }
      }

      // 4. Restore uploaded media files from ZIP media/ folder
      if (zipArchive && Array.isArray(snapshot.media_manifest)) {
        for (const item of snapshot.media_manifest) {
          if (!item?.id || !item?.zip_path) continue;
          const mediaEntry = zipArchive.file(item.zip_path);
          if (!mediaEntry) continue;
          const buf = await mediaEntry.async('nodebuffer');
          const mediaId = String(item.id).slice(0, 64);

          await connection.query(
            `INSERT INTO admin_media (id, filename, mime_type, size_bytes)
             VALUES (?, ?, ?, ?)
             ON DUPLICATE KEY UPDATE
               filename = VALUES(filename),
               mime_type = VALUES(mime_type),
               size_bytes = VALUES(size_bytes)`,
            [
              mediaId,
              String(item.filename || 'media.bin').slice(0, 255),
              String(item.mime_type || 'application/octet-stream').slice(0, 120),
              buf.length,
            ]
          );

          await connection.query('DELETE FROM admin_media_chunks WHERE media_id = ?', [mediaId]);
          let idx = 0;
          for (let offset = 0; offset < buf.length; offset += CHUNK_SIZE) {
            const slice = buf.subarray(offset, offset + CHUNK_SIZE);
            await connection.query(
              'INSERT INTO admin_media_chunks (media_id, chunk_index, chunk_data) VALUES (?, ?, ?)',
              [mediaId, idx++, slice]
            );
          }
          restoredCounts.mediaFiles += 1;
        }
      }

      await connection.commit();
    } catch (txErr) {
      await connection.rollback();
      throw txErr;
    } finally {
      connection.release();
    }

    invalidateSiteCache();

    return NextResponse.json({
      ok: true,
      restored: restoredCounts,
    });
  } catch (error) {
    console.error('Database restore error:', error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : 'Failed to restore backup.' },
      { status: 500 }
    );
  }
}
