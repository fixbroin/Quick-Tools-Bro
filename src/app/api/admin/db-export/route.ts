import { NextRequest, NextResponse } from 'next/server';
import JSZip from 'jszip';
import pool, { getDbName, initDb } from '@/lib/db';
import { getAuthenticatedAdmin } from '@/lib/admin-auth';
import type { RowDataPacket } from 'mysql2';

export const dynamic = 'force-dynamic';

function sqlEscapeString(val: unknown): string {
  if (val === null || val === undefined) return 'NULL';
  if (typeof val === 'number' || typeof val === 'bigint') return String(val);
  if (typeof val === 'boolean') return val ? '1' : '0';
  if (val instanceof Date) {
    return `'${val.toISOString().slice(0, 19).replace('T', ' ')}'`;
  }
  const str = String(val)
    .replace(/\\/g, '\\\\')
    .replace(/\u0000/g, '\\0')
    .replace(/\n/g, '\\n')
    .replace(/\r/g, '\\r')
    .replace(/'/g, "\\'");
  return `'${str}'`;
}

function sqlHexBlob(buf: Buffer): string {
  if (!buf || buf.length === 0) return "''";
  return `0x${buf.toString('hex')}`;
}

function sanitizeFilename(name: string): string {
  return name.replace(/[^a-zA-Z0-9._-]/g, '_').slice(0, 120) || 'file.bin';
}

function dateStamp(): string {
  const d = new Date();
  const pad = (n: number) => String(n).padStart(2, '0');
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}_${pad(d.getHours())}-${pad(d.getMinutes())}`;
}

interface BackupSnapshot {
  version: 1;
  exportedAt: string;
  database: string;
  site_settings: Array<{ setting_key: string; setting_value: string }>;
  promo_banners: Array<{
    id: number;
    title: string;
    image_url: string;
    link_url: string;
    target_scope: 'both' | 'home' | 'tools';
    sort_order: number;
    is_active: number;
    clicks: number;
  }>;
  short_links: Array<{
    id: number;
    original_url: string;
    short_code: string;
    clicks: number;
    created_at: string | null;
  }>;
  media_manifest: Array<{
    id: string;
    filename: string;
    mime_type: string;
    size_bytes: number;
    zip_path: string;
    url: string;
  }>;
}

async function fetchMediaItems() {
  const [mediaRows] = await pool.query<RowDataPacket[]>(
    'SELECT id, filename, mime_type, size_bytes, created_at FROM admin_media ORDER BY created_at ASC'
  );

  const result: Array<{
    id: string;
    filename: string;
    mimeType: string;
    sizeBytes: number;
    createdAt: Date | null;
    chunks: Array<{ chunkIndex: number; data: Buffer }>;
    buffer: Buffer;
  }> = [];

  for (const row of mediaRows) {
    const id = String(row.id);
    const [chunkRows] = await pool.query<RowDataPacket[]>(
      'SELECT chunk_index, chunk_data FROM admin_media_chunks WHERE media_id = ? ORDER BY chunk_index ASC',
      [id]
    );
    const chunks = chunkRows.map((c) => ({
      chunkIndex: Number(c.chunk_index),
      data: Buffer.from(c.chunk_data),
    }));
    const fullBuffer = Buffer.concat(chunks.map((c) => c.data));
    result.push({
      id,
      filename: String(row.filename || 'media.bin'),
      mimeType: String(row.mime_type || 'application/octet-stream'),
      sizeBytes: Number(row.size_bytes || fullBuffer.length),
      createdAt: row.created_at ? new Date(row.created_at) : null,
      chunks,
      buffer: fullBuffer,
    });
  }

  return result;
}

async function buildSqlDump(options: { includeMedia: boolean }) {
  const dbName = getDbName();
  const lines: string[] = [
    `-- UseBro.in Database Backup`,
    `-- Database: ${dbName}`,
    `-- Exported at: ${new Date().toISOString()}`,
    ``,
    `SET NAMES utf8mb4;`,
    `SET FOREIGN_KEY_CHECKS = 0;`,
    ``,
    `CREATE TABLE IF NOT EXISTS \`short_links\` (`,
    `  \`id\` INT AUTO_INCREMENT PRIMARY KEY,`,
    `  \`original_url\` TEXT NOT NULL,`,
    `  \`short_code\` VARCHAR(100) UNIQUE NOT NULL,`,
    `  \`clicks\` INT DEFAULT 0,`,
    `  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
    `) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    ``,
    `CREATE TABLE IF NOT EXISTS \`admin_users\` (`,
    `  \`id\` INT AUTO_INCREMENT PRIMARY KEY,`,
    `  \`email\` VARCHAR(255) UNIQUE NOT NULL,`,
    `  \`password_hash\` VARCHAR(255) NOT NULL,`,
    `  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,`,
    `  \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`,
    `) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    ``,
    `CREATE TABLE IF NOT EXISTS \`site_settings\` (`,
    `  \`setting_key\` VARCHAR(100) PRIMARY KEY,`,
    `  \`setting_value\` LONGTEXT NOT NULL,`,
    `  \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`,
    `) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    ``,
    `CREATE TABLE IF NOT EXISTS \`promo_banners\` (`,
    `  \`id\` INT AUTO_INCREMENT PRIMARY KEY,`,
    `  \`title\` VARCHAR(255) NOT NULL DEFAULT 'Promotional Banner',`,
    `  \`image_url\` TEXT NOT NULL,`,
    `  \`link_url\` TEXT NOT NULL,`,
    `  \`target_scope\` ENUM('both', 'home', 'tools') NOT NULL DEFAULT 'both',`,
    `  \`sort_order\` INT NOT NULL DEFAULT 0,`,
    `  \`is_active\` TINYINT(1) NOT NULL DEFAULT 1,`,
    `  \`clicks\` INT NOT NULL DEFAULT 0,`,
    `  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP,`,
    `  \`updated_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP`,
    `) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    ``,
    `CREATE TABLE IF NOT EXISTS \`admin_media\` (`,
    `  \`id\` VARCHAR(64) PRIMARY KEY,`,
    `  \`filename\` VARCHAR(255) NOT NULL,`,
    `  \`mime_type\` VARCHAR(120) NOT NULL,`,
    `  \`size_bytes\` INT NOT NULL,`,
    `  \`created_at\` TIMESTAMP DEFAULT CURRENT_TIMESTAMP`,
    `) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    ``,
    `CREATE TABLE IF NOT EXISTS \`admin_media_chunks\` (`,
    `  \`media_id\` VARCHAR(64) NOT NULL,`,
    `  \`chunk_index\` INT NOT NULL,`,
    `  \`chunk_data\` MEDIUMBLOB NOT NULL,`,
    `  PRIMARY KEY (\`media_id\`, \`chunk_index\`),`,
    `  CONSTRAINT \`fk_admin_media_chunk\` FOREIGN KEY (\`media_id\`) REFERENCES \`admin_media\`(\`id\`) ON DELETE CASCADE`,
    `) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;`,
    ``,
  ];

  // admin_users (safe non-destructive INSERT IGNORE)
  const [users] = await pool.query<RowDataPacket[]>(
    'SELECT email, password_hash FROM admin_users ORDER BY id ASC'
  );
  if (users.length > 0) {
    lines.push('-- Admin users (non-destructive if already exists)');
    for (const u of users) {
      lines.push(
        `INSERT IGNORE INTO \`admin_users\` (\`email\`, \`password_hash\`) VALUES (${sqlEscapeString(u.email)}, ${sqlEscapeString(u.password_hash)});`
      );
    }
    lines.push('');
  }

  // site_settings
  const [settingsRows] = await pool.query<RowDataPacket[]>(
    'SELECT setting_key, setting_value FROM site_settings ORDER BY setting_key ASC'
  );
  if (settingsRows.length > 0) {
    lines.push('-- Site settings');
    for (const s of settingsRows) {
      lines.push(
        `INSERT INTO \`site_settings\` (\`setting_key\`, \`setting_value\`) VALUES (${sqlEscapeString(s.setting_key)}, ${sqlEscapeString(s.setting_value)}) ON DUPLICATE KEY UPDATE \`setting_value\` = VALUES(\`setting_value\`);`
      );
    }
    lines.push('');
  }

  // promo_banners
  const [bannerRows] = await pool.query<RowDataPacket[]>(
    'SELECT id, title, image_url, link_url, target_scope, sort_order, is_active, clicks FROM promo_banners ORDER BY sort_order ASC, id ASC'
  );
  if (bannerRows.length > 0) {
    lines.push('-- Promotional banners');
    lines.push('TRUNCATE TABLE `promo_banners`;');
    for (const b of bannerRows) {
      lines.push(
        `INSERT INTO \`promo_banners\` (\`id\`, \`title\`, \`image_url\`, \`link_url\`, \`target_scope\`, \`sort_order\`, \`is_active\`, \`clicks\`) VALUES (${Number(b.id)}, ${sqlEscapeString(b.title)}, ${sqlEscapeString(b.image_url)}, ${sqlEscapeString(b.link_url)}, ${sqlEscapeString(b.target_scope)}, ${Number(b.sort_order)}, ${Number(b.is_active)}, ${Number(b.clicks)});`
      );
    }
    lines.push('');
  }

  // short_links
  const [linkRows] = await pool.query<RowDataPacket[]>(
    'SELECT id, original_url, short_code, clicks, created_at FROM short_links ORDER BY id ASC'
  );
  if (linkRows.length > 0) {
    lines.push('-- Short links');
    for (const l of linkRows) {
      lines.push(
        `INSERT INTO \`short_links\` (\`id\`, \`original_url\`, \`short_code\`, \`clicks\`, \`created_at\`) VALUES (${Number(l.id)}, ${sqlEscapeString(l.original_url)}, ${sqlEscapeString(l.short_code)}, ${Number(l.clicks)}, ${sqlEscapeString(l.created_at ? new Date(l.created_at) : new Date())}) ON DUPLICATE KEY UPDATE \`original_url\` = VALUES(\`original_url\`), \`clicks\` = VALUES(\`clicks\`);`
      );
    }
    lines.push('');
  }

  if (options.includeMedia) {
    const mediaItems = await fetchMediaItems();
    if (mediaItems.length > 0) {
      lines.push('-- Uploaded binary media (chunked)');
      for (const m of mediaItems) {
        lines.push(
          `INSERT INTO \`admin_media\` (\`id\`, \`filename\`, \`mime_type\`, \`size_bytes\`) VALUES (${sqlEscapeString(m.id)}, ${sqlEscapeString(m.filename)}, ${sqlEscapeString(m.mimeType)}, ${m.sizeBytes}) ON DUPLICATE KEY UPDATE \`filename\` = VALUES(\`filename\`), \`mime_type\` = VALUES(\`mime_type\`), \`size_bytes\` = VALUES(\`size_bytes\`);`
        );
        lines.push(`DELETE FROM \`admin_media_chunks\` WHERE \`media_id\` = ${sqlEscapeString(m.id)};`);
        for (const ch of m.chunks) {
          lines.push(
            `INSERT INTO \`admin_media_chunks\` (\`media_id\`, \`chunk_index\`, \`chunk_data\`) VALUES (${sqlEscapeString(m.id)}, ${ch.chunkIndex}, ${sqlHexBlob(ch.data)});`
          );
        }
      }
      lines.push('');
    }
  }

  lines.push('SET FOREIGN_KEY_CHECKS = 1;');
  lines.push('');
  return lines.join('\n');
}

export async function GET(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const format = request.nextUrl.searchParams.get('format') || 'zip';
  const includeMediaParam = request.nextUrl.searchParams.get('includeMedia');
  const includeMedia = includeMediaParam !== '0';
  const stamp = dateStamp();

  try {
    await initDb();
    const dbName = getDbName();

    if (format === 'sql') {
      const sql = await buildSqlDump({ includeMedia });
      const suffix = includeMedia ? 'full' : 'tables-only';
      return new NextResponse(sql, {
        status: 200,
        headers: {
          'Content-Type': 'application/sql; charset=utf-8',
          'Content-Disposition': `attachment; filename="usebro-db-${suffix}-${stamp}.sql"`,
        },
      });
    }

    const [settingsRows] = await pool.query<RowDataPacket[]>(
      'SELECT setting_key, setting_value FROM site_settings ORDER BY setting_key ASC'
    );
    const [bannerRows] = await pool.query<RowDataPacket[]>(
      'SELECT id, title, image_url, link_url, target_scope, sort_order, is_active, clicks FROM promo_banners ORDER BY sort_order ASC, id ASC'
    );
    const [linkRows] = await pool.query<RowDataPacket[]>(
      'SELECT id, original_url, short_code, clicks, created_at FROM short_links ORDER BY id ASC'
    );
    const mediaItems = format === 'json' && !includeMedia ? [] : await fetchMediaItems();

    const snapshot: BackupSnapshot = {
      version: 1,
      exportedAt: new Date().toISOString(),
      database: dbName,
      site_settings: settingsRows.map((s) => ({
        setting_key: String(s.setting_key),
        setting_value: String(s.setting_value),
      })),
      promo_banners: bannerRows.map((b) => ({
        id: Number(b.id),
        title: String(b.title),
        image_url: String(b.image_url),
        link_url: String(b.link_url),
        target_scope: (b.target_scope as 'both' | 'home' | 'tools') || 'both',
        sort_order: Number(b.sort_order),
        is_active: Number(b.is_active),
        clicks: Number(b.clicks),
      })),
      short_links: linkRows.map((l) => ({
        id: Number(l.id),
        original_url: String(l.original_url),
        short_code: String(l.short_code),
        clicks: Number(l.clicks),
        created_at: l.created_at ? new Date(l.created_at).toISOString() : null,
      })),
      media_manifest: mediaItems.map((m) => ({
        id: m.id,
        filename: m.filename,
        mime_type: m.mimeType,
        size_bytes: m.sizeBytes,
        zip_path: `media/${m.id}_${sanitizeFilename(m.filename)}`,
        url: `/api/media/${m.id}`,
      })),
    };

    if (format === 'json') {
      const jsonOut = JSON.stringify(snapshot, null, 2);
      return new NextResponse(jsonOut, {
        status: 200,
        headers: {
          'Content-Type': 'application/json; charset=utf-8',
          'Content-Disposition': `attachment; filename="usebro-config-${stamp}.json"`,
        },
      });
    }

    const zip = new JSZip();

    if (format === 'media-zip') {
      const mediaFolder = zip.folder('media');
      for (const m of mediaItems) {
        mediaFolder?.file(`${m.id}_${sanitizeFilename(m.filename)}`, m.buffer);
      }
      zip.file(
        'media-manifest.json',
        JSON.stringify(
          {
            exportedAt: snapshot.exportedAt,
            database: dbName,
            count: snapshot.media_manifest.length,
            files: snapshot.media_manifest,
          },
          null,
          2
        )
      );

      const zipArrayBuffer = await zip.generateAsync({
        type: 'arraybuffer',
        compression: 'DEFLATE',
        compressionOptions: { level: 6 },
      });

      return new NextResponse(zipArrayBuffer, {
        status: 200,
        headers: {
          'Content-Type': 'application/zip',
          'Content-Disposition': `attachment; filename="usebro-media-backup-${stamp}.zip"`,
        },
      });
    }

    // Default: Full ZIP bundle (database.json + database.sql + media/* extracted files)
    zip.file('database.json', JSON.stringify(snapshot, null, 2));
    const sql = await buildSqlDump({ includeMedia: true });
    zip.file('database.sql', sql);

    const mediaFolder = zip.folder('media');
    for (const m of mediaItems) {
      mediaFolder?.file(`${m.id}_${sanitizeFilename(m.filename)}`, m.buffer);
    }

    zip.file(
      'README.txt',
      [
        'UseBro.in Complete Backup Archive',
        `Exported: ${snapshot.exportedAt}`,
        `Database: ${dbName}`,
        '',
        'Contents:',
        '1. database.json   - Portable backup used by UseBro Admin -> Database Tools -> Restore Backup',
        '2. database.sql    - Complete MariaDB/MySQL SQL dump (importable via phpMyAdmin or mysql CLI)',
        '3. media/          - Extracted images & videos uploaded via Admin Panel',
        '',
        'To restore into UseBro Admin Panel, upload this entire .zip file (or database.json) on /admin/database.',
      ].join('\n')
    );

    const fullZipBuffer = await zip.generateAsync({
      type: 'arraybuffer',
      compression: 'DEFLATE',
      compressionOptions: { level: 6 },
    });

    return new NextResponse(fullZipBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': `attachment; filename="usebro-full-backup-${stamp}.zip"`,
      },
    });
  } catch (error) {
    console.error('Database export error:', error);
    return NextResponse.json({ error: 'Failed to export database backup.' }, { status: 500 });
  }
}
