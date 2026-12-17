require('dotenv').config({ path: '.env' });
const crypto = require('node:crypto');
const mysql = require('mysql2/promise');

function resolveDbConfig() {
  const rawUrl = (process.env.DATABASE_URL || '').trim();
  if (rawUrl) {
    try {
      const parsed = new URL(rawUrl);
      const dbFromPath = decodeURIComponent(parsed.pathname.replace(/^\/+/, ''));
      return {
        host: parsed.hostname || '127.0.0.1',
        user: decodeURIComponent(parsed.username || 'root'),
        password: decodeURIComponent(parsed.password || ''),
        database: dbFromPath || process.env.DB_DATABASE || 'usebro_local',
        port: parsed.port ? parseInt(parsed.port, 10) : 3306,
        fromDatabaseUrl: true,
      };
    } catch {
      // Fallback to discrete DB_* vars if DATABASE_URL is not a valid URL
    }
  }

  return {
    host: process.env.DB_HOST || '127.0.0.1',
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD ?? '',
    database: process.env.DB_DATABASE || 'usebro_local',
    port: parseInt(process.env.DB_PORT || '3306', 10),
    fromDatabaseUrl: false,
  };
}

const DB_CFG = resolveDbConfig();
const DB_HOST = DB_CFG.host;
const DB_USER = DB_CFG.user;
const DB_PASSWORD = DB_CFG.password;
const DB_DATABASE = DB_CFG.database;
const DB_PORT = DB_CFG.port;

const DEFAULT_PROMO_BANNERS = [
  {
    title: 'InvoiceBro App Promo',
    imageUrl: '/banners/1.png',
    linkUrl: 'https://play.google.com/store/apps/details?id=com.fixbro.invoicebro&hl=en_IN',
    targetScope: 'both',
    sortOrder: 1,
    isActive: 1,
  },
  {
    title: 'BroBookMe Platform',
    imageUrl: '/banners/2.png',
    linkUrl: 'https://brobookme.com',
    targetScope: 'both',
    sortOrder: 2,
    isActive: 1,
  },
  {
    title: 'NewTalent App Promo',
    imageUrl: '/banners/3.png',
    linkUrl: 'https://play.google.com/store/apps/details?id=com.fixbro.newtalent&hl=en_IN',
    targetScope: 'both',
    sortOrder: 3,
    isActive: 1,
  },
  {
    title: 'FixBro Chat App',
    imageUrl: '/banners/4.png',
    linkUrl: 'https://play.google.com/store/apps/details?id=com.fixbro.chat&hl=en_IN',
    targetScope: 'both',
    sortOrder: 4,
    isActive: 1,
  },
  {
    title: 'NewFriend Social App',
    imageUrl: '/banners/5.png',
    linkUrl: 'https://play.google.com/store/apps/details?id=com.fixbro.newfriend&hl=en_IN',
    targetScope: 'both',
    sortOrder: 5,
    isActive: 1,
  },
  {
    title: 'FixBro Official Website',
    imageUrl: '/banners/6.png',
    linkUrl: 'https://fixbro.in',
    targetScope: 'both',
    sortOrder: 6,
    isActive: 1,
  },
];

const DEFAULT_SITE_SETTINGS = {
  ads: {
    enabled: false,
    showDemo: false,
    provider: 'none',
    adsensePubId: 'ca-pub-0000000000000000',
    placements: {
      top: {
        slot: '0000000000',
        fbPlacementId: '000000000000000_000000000000000',
        customHtml:
          '<a href="https://usebro.in/contact" target="_blank" rel="noopener noreferrer" style="display:block;width:100%;max-width:728px;margin:0 auto;"><div style="background:linear-gradient(135deg,#29ABE2 0%,#1b75bc 100%);color:white;padding:20px;border-radius:12px;text-align:center;font-family:sans-serif;"><h3>ADVERTISE WITH USEBRO</h3><p>Reach thousands of web developers daily. Click here to sponsor this slot.</p></div></a>',
      },
      bottom: {
        slot: '1111111111',
        fbPlacementId: '111111111111111_111111111111111',
        customHtml:
          '<a href="https://usebro.in/contact" target="_blank" rel="noopener noreferrer" style="display:block;width:100%;max-width:728px;margin:0 auto;"><div style="background:#1e293b;color:#94a3b8;padding:15px;border-radius:12px;text-align:center;border:1px dashed #334155;font-family:sans-serif;"><p>Sponsored Link Ad Space. Contact sup@usebro.in to place your banner.</p></div></a>',
      },
      inline: {
        slot: '2222222222',
        fbPlacementId: '222222222222222_222222222222222',
        customHtml:
          '<a href="https://usebro.in/contact" target="_blank" rel="noopener noreferrer" style="display:block;width:100%;max-width:300px;margin:0 auto;"><div style="background:#f8fafc;border:1px solid #e2e8f0;color:#64748b;padding:15px;border-radius:8px;text-align:center;font-family:sans-serif;"><span style="font-size:8px;font-weight:bold;text-transform:uppercase;color:#94a3b8;letter-spacing:1px;display:block;margin-bottom:5px;">Sponsor</span><p style="margin:0;font-size:12px;font-weight:bold;color:#334155;">Host Your Website on Hostinger</p><p style="margin:5px 0 0 0;font-size:10px;color:#64748b;">Get 80% off premium hosting plans + free domain. Reliable & ultra-fast.</p></div></a>',
      },
    },
  },
  banners: {
    enabled: true,
    placement: 'both',
    rotationMode: 'sequential',
    fixedBannerId: null,
    heightPreset: 'standard',
    showAdBadge: true,
    openInNewTab: true,
  },
  downloadAd: {
    enabled: false,
    mode: 'custom',
    type: 'video',
    fileUrl: '/ads/bottom-1.mp4',
    linkUrl: 'https://fixbro.in/?utm_source=usebro&utm_medium=download_ad&utm_campaign=left_ad',
    duration: 10,
    skipAfter: 5,
  },
  affiliates: {
    showHostingPromo: true,
    hostingUrl: 'https://www.hostinger.com/in?REFERRALCODE=fixbro',
    vpnUrl: 'https://nordvpn.com',
    hostingBadgeText: '80% Off Deal',
    hostingTitle: 'Need Ultra-Fast Web Hosting for Your Website?',
    hostingDescription:
      'Get a free domain, unlimited SSL certificates, and 24/7 support via our exclusive Hostinger partner referral link.',
    hostingButtonText: 'Claim Discount Deal',
  },
  analytics: {
    gaId: '',
    clarityId: 'tb2fkr70df',
    gscVerificationId: 'google-site-verification=YVDR-NysHZ_2QX9cpFSNrYeG26bmj_R1VLS-y2iABOk',
  },
  seo: {
    siteTitle:
      'UseBro - Free Online Web Tools: PDF to JPG, Gold Price Today, Passport Photo Maker, Image Compressor',
    siteDescription:
      'UseBro.in offers 96+ free, fast, privacy-first online tools that run directly in your browser. Convert PDF to JPG, remove video watermarks, generate AI Text-to-Speech MP3, compress images, check live gold rates, and more with zero signups.',
    siteKeywords:
      'free online tools, pdf to jpg converter, ai video watermark remover, text to speech online, gold price today, passport photo maker, image compressor, gst calculator, bmi calculator, usebro tools',
    twitterHandle: '@UseBro',
  },
};

function deepMergeDefaults(defaults, existing) {
  if (typeof defaults !== 'object' || defaults === null || Array.isArray(defaults)) {
    return existing !== undefined ? existing : defaults;
  }
  const src = existing && typeof existing === 'object' && !Array.isArray(existing) ? existing : {};
  const result = { ...src };
  let changed = false;
  for (const key of Object.keys(defaults)) {
    if (result[key] === undefined) {
      result[key] = defaults[key];
      changed = true;
    } else if (typeof defaults[key] === 'object' && defaults[key] !== null && !Array.isArray(defaults[key])) {
      const nested = deepMergeDefaults(defaults[key], result[key]);
      if (nested.changed) changed = true;
      result[key] = nested.value;
    }
  }
  return { value: result, changed };
}

function hashPassword(password) {
  const salt = crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

async function ensureDb() {
  let rootConn;
  let createdDb = false;

  // 1. Ensure database exists when using discrete local DB_* settings (skip for Hostinger DATABASE_URL where DB is pre-created)
  if (!DB_CFG.fromDatabaseUrl) {
    try {
      rootConn = await mysql.createConnection({
        host: DB_HOST,
        user: DB_USER,
        password: DB_PASSWORD,
        port: DB_PORT,
      });
      const safeDbName = DB_DATABASE.replace(/`/g, '');
      const [existingDb] = await rootConn.query('SHOW DATABASES LIKE ?', [safeDbName]);
      if (existingDb.length === 0) {
        await rootConn.query(
          `CREATE DATABASE IF NOT EXISTS \`${safeDbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
        );
        createdDb = true;
      }
    } catch (err) {
      // Shared hosting (e.g. Hostinger) may disallow connecting without db name or CREATE DATABASE
      if (err.code !== 'ER_DBACCESS_DENIED_ERROR' && err.code !== 'ER_ACCESS_DENIED_ERROR') {
        if (err.code === 'ECONNREFUSED' || err.code === 'ENOTFOUND' || err.code === 'ETIMEDOUT') {
          console.warn(`[db:init] Skipping DB setup (MySQL server unreachable at ${DB_HOST}:${DB_PORT}).`);
          return;
        }
      }
    } finally {
      if (rootConn) await rootConn.end().catch(() => {});
    }
  }

  let conn;
  try {
    conn = await mysql.createConnection({
      host: DB_HOST,
      user: DB_USER,
      password: DB_PASSWORD,
      database: DB_DATABASE,
      port: DB_PORT,
    });

    // 2. Ensure all tables exist (skip if already created)
    await conn.query(`
      CREATE TABLE IF NOT EXISTS short_links (
        id INT AUTO_INCREMENT PRIMARY KEY,
        original_url TEXT NOT NULL,
        short_code VARCHAR(100) UNIQUE NOT NULL,
        clicks INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS admin_users (
        id INT AUTO_INCREMENT PRIMARY KEY,
        email VARCHAR(255) UNIQUE NOT NULL,
        password_hash VARCHAR(255) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS site_settings (
        setting_key VARCHAR(100) PRIMARY KEY,
        setting_value LONGTEXT NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS promo_banners (
        id INT AUTO_INCREMENT PRIMARY KEY,
        title VARCHAR(255) NOT NULL DEFAULT 'Promotional Banner',
        image_url TEXT NOT NULL,
        link_url TEXT NOT NULL,
        target_scope ENUM('both', 'home', 'tools') NOT NULL DEFAULT 'both',
        sort_order INT NOT NULL DEFAULT 0,
        is_active TINYINT(1) NOT NULL DEFAULT 1,
        clicks INT NOT NULL DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS admin_media (
        id VARCHAR(64) PRIMARY KEY,
        filename VARCHAR(255) NOT NULL,
        mime_type VARCHAR(120) NOT NULL,
        size_bytes INT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    await conn.query(`
      CREATE TABLE IF NOT EXISTS admin_media_chunks (
        media_id VARCHAR(64) NOT NULL,
        chunk_index INT NOT NULL,
        chunk_data MEDIUMBLOB NOT NULL,
        PRIMARY KEY (media_id, chunk_index),
        CONSTRAINT fk_admin_media_chunk
          FOREIGN KEY (media_id) REFERENCES admin_media(id) ON DELETE CASCADE
      ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
    `);

    let insertedRows = 0;

    // 3. Ensure default admin user row exists if admin_users is empty
    const [adminCountRows] = await conn.query('SELECT COUNT(*) as cnt FROM admin_users');
    if (Number(adminCountRows[0]?.cnt || 0) === 0) {
      const email = (process.env.ADMIN_EMAIL || 'sup@usebro.in').trim().toLowerCase();
      const pw = process.env.ADMIN_PASSWORD || 'ChangeMe@123';
      await conn.query('INSERT IGNORE INTO admin_users (email, password_hash) VALUES (?, ?)', [
        email,
        hashPassword(pw),
      ]);
      insertedRows++;
    }

    // 4. Ensure site_config row exists AND backfill any missing setting keys
    const [cfgRows] = await conn.query(
      'SELECT setting_value FROM site_settings WHERE setting_key = ? LIMIT 1',
      ['site_config']
    );
    if (cfgRows.length === 0) {
      await conn.query('INSERT IGNORE INTO site_settings (setting_key, setting_value) VALUES (?, ?)', [
        'site_config',
        JSON.stringify(DEFAULT_SITE_SETTINGS),
      ]);
      insertedRows++;
    } else {
      try {
        const existingCfg = JSON.parse(String(cfgRows[0].setting_value || '{}'));
        const merged = deepMergeDefaults(DEFAULT_SITE_SETTINGS, existingCfg);
        if (merged.changed) {
          await conn.query('UPDATE site_settings SET setting_value = ? WHERE setting_key = ?', [
            JSON.stringify(merged.value),
            'site_config',
          ]);
          insertedRows++;
        }
      } catch {
        // Leave corrupted manual JSON intact rather than overwriting unexpectedly
      }
    }

    // 5. Ensure missing default promo_banners rows exist (skipping any explicitly deleted via /admin)
    const [deletedMetaRows] = await conn.query(
      'SELECT setting_value FROM site_settings WHERE setting_key = ? LIMIT 1',
      ['deleted_default_banners']
    );
    let deletedUrls = new Set();
    if (deletedMetaRows.length > 0) {
      try {
        deletedUrls = new Set(JSON.parse(String(deletedMetaRows[0].setting_value || '[]')));
      } catch {
        deletedUrls = new Set();
      }
    }

    const [existingBannerRows] = await conn.query('SELECT image_url FROM promo_banners');
    const existingUrls = new Set(existingBannerRows.map((r) => String(r.image_url)));

    for (const banner of DEFAULT_PROMO_BANNERS) {
      if (!existingUrls.has(banner.imageUrl) && !deletedUrls.has(banner.imageUrl)) {
        await conn.query(
          'INSERT INTO promo_banners (title, image_url, link_url, target_scope, sort_order, is_active) VALUES (?, ?, ?, ?, ?, ?)',
          [banner.title, banner.imageUrl, banner.linkUrl, banner.targetScope, banner.sortOrder, banner.isActive]
        );
        insertedRows++;
      }
    }

    await conn.query(
      "INSERT IGNORE INTO site_settings (setting_key, setting_value) VALUES ('banners_seeded_v1', '1')"
    );

    console.log(
      `[db:init] Ready (${DB_DATABASE}) — ${createdDb ? 'database created, ' : 'database exists, '}${
        insertedRows > 0 ? `${insertedRows} missing row(s) created` : 'all rows present (skipped)'
      }.`
    );
  } catch (err) {
    console.warn(`[db:init] Warning during database check: ${err.message}`);
  } finally {
    if (conn) await conn.end().catch(() => {});
  }
}

ensureDb();
