import { NextRequest, NextResponse } from 'next/server';
import { getLinkHeaderValue } from '@/lib/agent-docs';

const STATIC_EXT_RE = /\.(?:png|jpe?g|gif|svg|webp|ico|css|js|mjs|map|wasm|mp4|webm|mp3|json|xml|txt|webmanifest|woff2?)$/i;

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  if (
    pathname.startsWith('/_next') ||
    pathname.startsWith('/api') ||
    pathname.startsWith('/.well-known') ||
    pathname === '/robots.txt' ||
    pathname === '/llms.txt' ||
    pathname === '/sitemap.xml' ||
    STATIC_EXT_RE.test(pathname)
  ) {
    return NextResponse.next();
  }

  const accept = (request.headers.get('accept') || '').toLowerCase();
  const format = (searchParams.get('format') || '').toLowerCase();
  const wantsMarkdown = accept.includes('text/markdown') || format === 'markdown' || format === 'md';

  if (wantsMarkdown && (request.method === 'GET' || request.method === 'HEAD')) {
    const rewriteUrl = request.nextUrl.clone();
    rewriteUrl.pathname = '/api/markdown';
    rewriteUrl.search = `?path=${encodeURIComponent(pathname)}`;
    const response = NextResponse.rewrite(rewriteUrl);
    response.headers.set('Link', getLinkHeaderValue(pathname));
    response.headers.set('Vary', 'Accept');
    return response;
  }

  const response = NextResponse.next();
  response.headers.set('Link', getLinkHeaderValue(pathname));
  response.headers.set('Vary', 'Accept');
  return response;
}

export const config = {
  matcher: [
    '/((?!_next/static|_next/image|favicon.ico|robots.txt|llms.txt|sitemap.xml|api/|\\.well-known/).*)',
  ],
};
