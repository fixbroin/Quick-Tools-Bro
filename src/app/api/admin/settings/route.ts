import { NextRequest, NextResponse } from 'next/server';
import { getAuthenticatedAdmin } from '@/lib/admin-auth';
import { getPublicSitePayload, saveSiteSettings, SiteSettings } from '@/lib/site-settings';

export const dynamic = 'force-dynamic';

export async function GET() {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const payload = await getPublicSitePayload(true);
  return NextResponse.json(payload);
}

export async function PUT(request: NextRequest) {
  const admin = await getAuthenticatedAdmin();
  if (!admin) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  try {
    const body = (await request.json()) as Partial<SiteSettings>;
    const updated = await saveSiteSettings(body);
    return NextResponse.json({ ok: true, settings: updated });
  } catch (error) {
    console.error('Failed to save site settings:', error);
    return NextResponse.json({ error: 'Failed to save settings to database.' }, { status: 500 });
  }
}
