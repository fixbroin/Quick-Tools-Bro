import crypto from 'node:crypto';
import { NextRequest, NextResponse } from 'next/server';
import pool, { initDb } from '@/lib/db';
import { getAuthenticatedAdmin } from '@/lib/admin-auth';

const CHUNK_SIZE = 256 * 1024; // 256 KB per row to safely fit any MariaDB max_allowed_packet
const MAX_UPLOAD_BYTES = 16 * 1024 * 1024; // 16 MB
const ALLOWED_MIME_PREFIXES = ['image/', 'video/mp4', 'video/webm'];

export async function POST(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    if (!file || !(file instanceof File)) {
      return NextResponse.json({ error: 'No media file uploaded.' }, { status: 400 });
    }

    const mimeType = file.type || 'application/octet-stream';
    const allowed = ALLOWED_MIME_PREFIXES.some((prefix) => mimeType.startsWith(prefix));
    if (!allowed) {
      return NextResponse.json(
        { error: 'Unsupported file type. Upload PNG, JPG, WebP, GIF, SVG, MP4, or WebM.' },
        { status: 400 }
      );
    }

    if (file.size <= 0 || file.size > MAX_UPLOAD_BYTES) {
      return NextResponse.json(
        { error: 'File must be smaller than 16 MB.' },
        { status: 400 }
      );
    }

    await initDb();
    const id = `med_${crypto.randomBytes(10).toString('hex')}`;
    const filename = (file.name || 'upload').slice(0, 200);
    const buffer = Buffer.from(await file.arrayBuffer());

    const connection = await pool.getConnection();
    try {
      await connection.beginTransaction();
      await connection.query(
        'INSERT INTO admin_media (id, filename, mime_type, size_bytes) VALUES (?, ?, ?, ?)',
        [id, filename, mimeType, buffer.length]
      );

      let index = 0;
      for (let offset = 0; offset < buffer.length; offset += CHUNK_SIZE) {
        const slice = buffer.subarray(offset, offset + CHUNK_SIZE);
        await connection.query(
          'INSERT INTO admin_media_chunks (media_id, chunk_index, chunk_data) VALUES (?, ?, ?)',
          [id, index++, slice]
        );
      }

      await connection.commit();
    } catch (err) {
      await connection.rollback();
      throw err;
    } finally {
      connection.release();
    }

    return NextResponse.json({
      ok: true,
      id,
      url: `/api/media/${id}`,
      filename,
      mimeType,
      sizeBytes: buffer.length,
    });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Failed to store uploaded file.' }, { status: 500 });
  }
}
