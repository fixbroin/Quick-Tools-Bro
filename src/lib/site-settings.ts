import pool, { initDb } from './db';
import type { RowDataPacket, ResultSetHeader } from 'mysql2';
import {
  DEFAULT_PROMO_BANNERS,
  DEFAULT_SITE_SETTINGS,
  mergeSiteSettings,
  PromoBannerItem,
  PublicSitePayload,
  SiteSettings,
} from './site-settings-types';

export * from './site-settings-types';

const SETTINGS_KEY = 'site_config';

interface CachedSitePayload {
  payload: PublicSitePayload;
  expiresAt: number;
}

const g = globalThis as typeof globalThis & { __usebroSiteCache?: CachedSitePayload | null };

export function invalidateSiteCache() {
  g.__usebroSiteCache = null;
}

async function seedDefaultBannersIfEmpty() {
  const [seedLock] = await pool.query<ResultSetHeader>(
    "INSERT IGNORE INTO site_settings (setting_key, setting_value) VALUES ('banners_seeded_v1', '1')"
  );

  // Respect any default banners intentionally deleted by the admin in /admin
  const [deletedRows] = await pool.query<RowDataPacket[]>(
    'SELECT setting_value FROM site_settings WHERE setting_key = ? LIMIT 1',
    ['deleted_default_banners']
  );
  let deletedUrls = new Set<string>();
  if (deletedRows.length > 0) {
    try {
      deletedUrls = new Set(JSON.parse(String(deletedRows[0].setting_value || '[]')));
    } catch {
      deletedUrls = new Set();
    }
  }

  const [existingRows] = await pool.query<RowDataPacket[]>('SELECT image_url FROM promo_banners');
  const existingUrls = new Set(existingRows.map((r) => String(r.image_url)));

  if (seedLock.affectedRows !== 1 && existingRows.length > 0) return;

  for (const banner of DEFAULT_PROMO_BANNERS) {
    if (!existingUrls.has(banner.imageUrl) && !deletedUrls.has(banner.imageUrl)) {
      await pool.query<ResultSetHeader>(
        'INSERT INTO promo_banners (title, image_url, link_url, target_scope, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?)',
        [banner.title, banner.imageUrl, banner.linkUrl, banner.targetScope, banner.sortOrder, banner.isActive ? 1 : 0]
      );
    }
  }
}

export async function getPublicSitePayload(bypassCache = false): Promise<PublicSitePayload> {
  if (!bypassCache && g.__usebroSiteCache && Date.now() < g.__usebroSiteCache.expiresAt) {
    return g.__usebroSiteCache.payload;
  }

  try {
    await initDb();
    await seedDefaultBannersIfEmpty();

    const [settingRows] = await pool.query<RowDataPacket[]>(
      'SELECT setting_value FROM site_settings WHERE setting_key = ? LIMIT 1',
      [SETTINGS_KEY]
    );

    let settings = DEFAULT_SITE_SETTINGS;
    if (settingRows.length > 0 && settingRows[0].setting_value) {
      try {
        const parsed = JSON.parse(String(settingRows[0].setting_value));
        settings = mergeSiteSettings(parsed);
      } catch {
        settings = DEFAULT_SITE_SETTINGS;
      }
    } else {
      await pool.query(
        'INSERT IGNORE INTO site_settings (setting_key, setting_value) VALUES (?, ?)',
        [SETTINGS_KEY, JSON.stringify(DEFAULT_SITE_SETTINGS)]
      );
    }

    const [bannerRows] = await pool.query<RowDataPacket[]>(
      'SELECT id, title, image_url, link_url, target_scope, sort_order, is_active, clicks FROM promo_banners ORDER BY sort_order ASC, id ASC'
    );

    const banners: PromoBannerItem[] = bannerRows.map((row) => ({
      id: Number(row.id),
      title: String(row.title || 'Promotional Banner'),
      imageUrl: String(row.image_url || ''),
      linkUrl: String(row.link_url || ''),
      targetScope: (row.target_scope as 'both' | 'home' | 'tools') || 'both',
      sortOrder: Number(row.sort_order || 0),
      isActive: Boolean(row.is_active),
      clicks: Number(row.clicks || 0),
    }));

    const payload: PublicSitePayload = { settings, banners };
    g.__usebroSiteCache = { payload, expiresAt: Date.now() + 15_000 };
    return payload;
  } catch (error) {
    console.warn('Database unavailable for site settings, falling back to defaults:', error);
    return {
      settings: DEFAULT_SITE_SETTINGS,
      banners: DEFAULT_PROMO_BANNERS.map((b, idx) => ({
        id: idx + 1,
        ...b,
        clicks: 0,
      })),
    };
  }
}

export async function saveSiteSettings(nextSettings: Partial<SiteSettings>): Promise<SiteSettings> {
  await initDb();
  const current = (await getPublicSitePayload(true)).settings;
  const merged = mergeSiteSettings({
    ads: { ...current.ads, ...(nextSettings.ads || {}) },
    banners: { ...current.banners, ...(nextSettings.banners || {}) },
    downloadAd: { ...current.downloadAd, ...(nextSettings.downloadAd || {}) },
    affiliates: { ...current.affiliates, ...(nextSettings.affiliates || {}) },
    analytics: { ...current.analytics, ...(nextSettings.analytics || {}) },
    seo: { ...current.seo, ...(nextSettings.seo || {}) },
  });

  await pool.query(
    `INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?)
     ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
    [SETTINGS_KEY, JSON.stringify(merged)]
  );

  invalidateSiteCache();
  return merged;
}
