import { NextResponse } from 'next/server';
import { SITE_CONFIG } from '@/lib/config';

export const dynamic = 'force-static';

export function GET() {
  const body = [
    'User-agent: *',
    'Content-Signal: search=yes, ai-input=yes, ai-train=no',
    'Allow: /',
    'Allow: /.well-known/',
    'Allow: /llms.txt',
    'Allow: /api/mcp',
    'Disallow: /admin',
    'Disallow: /api/admin',
    'Disallow: /api/screenshot',
    'Disallow: /api/shorten',
    'Disallow: /api/tts',
    'Disallow: /*?s=',
    '',
    `Sitemap: ${SITE_CONFIG.url}/sitemap.xml`,
    '',
  ].join('\n');

  return new NextResponse(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
