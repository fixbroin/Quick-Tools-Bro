import { NextRequest, NextResponse } from 'next/server';
import pool, { initDb } from '@/lib/db';
import type { RowDataPacket } from 'mysql2';

export const dynamic = 'force-dynamic';

export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  if (!id || !/^[a-zA-Z0-9_-]{4,64}$/.test(id)) {
    return NextResponse.json({ error: 'Invalid media id' }, { status: 400 });
  }

  try {
    await initDb();
    const [metaRows] = await pool.query<RowDataPacket[]>(
      'SELECT filename, mime_type, size_bytes FROM admin_media WHERE id = ? LIMIT 1',
      [id]
    );
    if (metaRows.length === 0) {
      return NextResponse.json({ error: 'Media not found' }, { status: 404 });
    }

    const meta = metaRows[0];
    const [chunkRows] = await pool.query<RowDataPacket[]>(
      'SELECT chunk_data FROM admin_media_chunks WHERE media_id = ? ORDER BY chunk_index ASC',
      [id]
    );
    if (chunkRows.length === 0) {
      return NextResponse.json({ error: 'Media content empty' }, { status: 404 });
    }

    const fullBuffer = Buffer.concat(chunkRows.map((r) => Buffer.from(r.chunk_data)));
    const totalLength = fullBuffer.length;
    const mimeType = String(meta.mime_type || 'application/octet-stream');

    const range = request.headers.get('range');
    if (range) {
      const match = range.match(/bytes=(\d*)-(\d*)/);
      if (match) {
        const start = match[1] ? parseInt(match[1], 10) : 0;
        const end = match[2] ? Math.min(parseInt(match[2], 10), totalLength - 1) : totalLength - 1;
        if (start >= 0 && start <= end && end < totalLength) {
          const slice = fullBuffer.subarray(start, end + 1);
          return new NextResponse(slice, {
            status: 206,
            headers: {
              'Content-Type': mimeType,
              'Content-Length': String(slice.length),
              'Content-Range': `bytes ${start}-${end}/${totalLength}`,
              'Accept-Ranges': 'bytes',
              'Cache-Control': 'public, max-age=31536000, immutable',
            },
          });
        }
      }
    }

    return new NextResponse(fullBuffer, {
      status: 200,
      headers: {
        'Content-Type': mimeType,
        'Content-Length': String(totalLength),
        'Accept-Ranges': 'bytes',
        'Cache-Control': 'public, max-age=31536000, immutable',
      },
    });
  } catch (error) {
    console.error('Failed to serve admin media:', error);
    return NextResponse.json({ error: 'Failed to load media' }, { status: 500 });
  }
}
