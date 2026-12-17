import mysql from 'mysql2/promise';

interface ResolvedDbConfig {
  host: string;
  user: string;
  password: string;
  database: string;
  port: number;
  fromDatabaseUrl: boolean;
}

function resolveDbConfig(): ResolvedDbConfig {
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
      // Fall back to discrete DB_* variables if DATABASE_URL is malformed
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

const dbConfig = resolveDbConfig();

export function getDbName(): string {
  return dbConfig.database;
}

const pool = mysql.createPool({
  host: dbConfig.host,
  user: dbConfig.user,
  password: dbConfig.password,
  database: dbConfig.database,
  port: dbConfig.port,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

let initPromise: Promise<void> | null = null;

async function ensureDatabaseExists(): Promise<void> {
  // Managed hosting (e.g. Hostinger DATABASE_URL) pre-creates the database and restricts root CREATE DATABASE.
  if (dbConfig.fromDatabaseUrl) return;

  let rootConn: mysql.Connection | null = null;
  try {
    rootConn = await mysql.createConnection({
      host: dbConfig.host,
      user: dbConfig.user,
      password: dbConfig.password,
      port: dbConfig.port,
    });
    const safeDb = dbConfig.database.replace(/`/g, '');
    await rootConn.query(
      `CREATE DATABASE IF NOT EXISTS \`${safeDb}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
  } catch (err) {
    const code = (err as { code?: string })?.code;
    if (code !== 'ER_DBACCESS_DENIED_ERROR' && code !== 'ER_ACCESS_DENIED_ERROR') {
      throw err;
    }
  } finally {
    if (rootConn) await rootConn.end().catch(() => {});
  }
}

export async function initDb(): Promise<void> {
  if (!initPromise) {
    initPromise = (async () => {
      await ensureDatabaseExists();
      const connection = await pool.getConnection();
      try {
        await connection.query(`
          CREATE TABLE IF NOT EXISTS short_links (
            id INT AUTO_INCREMENT PRIMARY KEY,
            original_url TEXT NOT NULL,
            short_code VARCHAR(100) UNIQUE NOT NULL,
            clicks INT DEFAULT 0,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
        `);

        await connection.query(`
          CREATE TABLE IF NOT EXISTS admin_users (
            id INT AUTO_INCREMENT PRIMARY KEY,
            email VARCHAR(255) UNIQUE NOT NULL,
            password_hash VARCHAR(255) NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
          ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
        `);

        await connection.query(`
          CREATE TABLE IF NOT EXISTS site_settings (
            setting_key VARCHAR(100) PRIMARY KEY,
            setting_value LONGTEXT NOT NULL,
            updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
          ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
        `);

        await connection.query(`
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

        await connection.query(`
          CREATE TABLE IF NOT EXISTS admin_media (
            id VARCHAR(64) PRIMARY KEY,
            filename VARCHAR(255) NOT NULL,
            mime_type VARCHAR(120) NOT NULL,
            size_bytes INT NOT NULL,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
          ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
        `);

        await connection.query(`
          CREATE TABLE IF NOT EXISTS admin_media_chunks (
            media_id VARCHAR(64) NOT NULL,
            chunk_index INT NOT NULL,
            chunk_data MEDIUMBLOB NOT NULL,
            PRIMARY KEY (media_id, chunk_index),
            CONSTRAINT fk_admin_media_chunk
              FOREIGN KEY (media_id) REFERENCES admin_media(id) ON DELETE CASCADE
          ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4;
        `);
      } catch (error) {
        initPromise = null;
        console.error('Failed to initialize database tables:', error);
        throw error;
      } finally {
        connection.release();
      }
    })();
  }
  return initPromise;
}

export default pool;
