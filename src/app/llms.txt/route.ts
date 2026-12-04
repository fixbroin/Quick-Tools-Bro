import { NextResponse } from 'next/server';
import { buildLlmsTxt, getLinkHeaderValue } from '@/lib/agent-docs';

export const dynamic = 'force-static';

export function GET() {
  return new NextResponse(buildLlmsTxt(), {
    status: 200,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      Link: getLinkHeaderValue('/'),
      'Cache-Control': 'public, max-age=3600, s-maxage=86400',
    },
  });
}
