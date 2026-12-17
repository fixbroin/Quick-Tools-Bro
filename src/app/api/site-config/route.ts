import { NextResponse } from 'next/server';
import { getPublicSitePayload } from '@/lib/site-settings';

export const dynamic = 'force-dynamic';

export async function GET() {
  const payload = await getPublicSitePayload();
  return NextResponse.json(
    {
      settings: payload.settings,
      banners: payload.banners.filter((b) => b.isActive),
    },
    {
      status: 200,
      headers: {
        'Cache-Control': 'no-store, must-revalidate',
      },
    }
  );
}
