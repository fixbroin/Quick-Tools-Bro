import { NextRequest, NextResponse } from 'next/server';
import { buildPageMarkdown, getLinkHeaderValue } from '@/lib/agent-docs';

export function GET(request: NextRequest) {
  const path = request.nextUrl.searchParams.get('path') || '/';
  const { markdown, status } = buildPageMarkdown(path);

  return new NextResponse(markdown, {
    status,
    headers: {
      'Content-Type': 'text/markdown; charset=utf-8',
      'X-Robots-Tag': 'noindex, follow',
      Vary: 'Accept',
      Link: getLinkHeaderValue(path),
      'Cache-Control': 'public, max-age=300, s-maxage=3600',
    },
  });
}
