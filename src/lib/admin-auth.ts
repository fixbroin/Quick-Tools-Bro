import crypto from 'node:crypto';
import { cookies } from 'next/headers';
import pool, { initDb } from './db';
import type { RowDataPacket } from 'mysql2';

export const ADMIN_COOKIE_NAME = 'usebro_admin_session';
const SESSION_TTL_SECONDS = 60 * 60 * 24 * 7; // 7 days

function getSessionSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    `${process.env.ADMIN_PASSWORD || 'usebro'}-${process.env.DB_PASSWORD || 'secret'}-session-key`
  );
}

export function hashPassword(password: string, salt?: string): string {
  const usedSalt = salt || crypto.randomBytes(16).toString('hex');
  const derived = crypto.scryptSync(password, usedSalt, 64).toString('hex');
  return `${usedSalt}:${derived}`;
}

export function verifyPassword(password: string, storedHash: string): boolean {
  const parts = storedHash.split(':');
  if (parts.length !== 2) return false;
  const [salt, hashHex] = parts;
  const expected = Buffer.from(hashHex, 'hex');
  const actual = crypto.scryptSync(password, salt, 64);
  if (expected.length !== actual.length) return false;
  return crypto.timingSafeEqual(expected, actual);
}

export interface AdminSessionPayload {
  id: number;
  email: string;
  exp: number;
}

export function signSessionToken(payload: AdminSessionPayload): string {
  const data = Buffer.from(JSON.stringify(payload), 'utf8').toString('base64url');
  const sig = crypto.createHmac('sha256', getSessionSecret()).update(data).digest('base64url');
  return `${data}.${sig}`;
}

export function verifySessionToken(token: string | undefined): AdminSessionPayload | null {
  if (!token || !token.includes('.')) return null;
  const [data, sig] = token.split('.', 2);
  const expectedSig = crypto.createHmac('sha256', getSessionSecret()).update(data).digest('base64url');
  const a = Buffer.from(sig);
  const b = Buffer.from(expectedSig);
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) {
    return null;
  }
  try {
    const parsed = JSON.parse(Buffer.from(data, 'base64url').toString('utf8')) as AdminSessionPayload;
    if (!parsed?.id || !parsed?.email || Date.now() / 1000 > parsed.exp) {
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

export async function ensureAdminSeeded(): Promise<void> {
  await initDb();
  const [rows] = await pool.query<RowDataPacket[]>('SELECT COUNT(*) as cnt FROM admin_users');
  const count = Number(rows[0]?.cnt || 0);
  if (count > 0) return;

  const defaultEmail = (process.env.ADMIN_EMAIL || 'sup@usebro.in').trim().toLowerCase();
  const defaultPassword = process.env.ADMIN_PASSWORD || 'ChangeMe@123';
  const passwordHash = hashPassword(defaultPassword);

  await pool.query(
    'INSERT IGNORE INTO admin_users (email, password_hash) VALUES (?, ?)',
    [defaultEmail, passwordHash]
  );
}

export async function authenticateAdmin(
  emailInput: string,
  passwordInput: string
): Promise<{ id: number; email: string } | null> {
  await ensureAdminSeeded();
  const email = emailInput.trim().toLowerCase();
  const [rows] = await pool.query<RowDataPacket[]>(
    'SELECT id, email, password_hash FROM admin_users WHERE LOWER(email) = ? LIMIT 1',
    [email]
  );
  if (rows.length === 0) return null;

  const row = rows[0];
  if (!verifyPassword(passwordInput, String(row.password_hash))) {
    return null;
  }

  return { id: Number(row.id), email: String(row.email) };
}

export async function getAuthenticatedAdmin(): Promise<{ id: number; email: string } | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  const session = verifySessionToken(token);
  if (!session) return null;

  try {
    await ensureAdminSeeded();
    const [rows] = await pool.query<RowDataPacket[]>(
      'SELECT id, email FROM admin_users WHERE id = ? LIMIT 1',
      [session.id]
    );
    if (rows.length === 0) return null;
    return { id: Number(rows[0].id), email: String(rows[0].email) };
  } catch {
    return null;
  }
}

export function createSessionCookieOptions(token: string, isHttps = false) {
  return {
    name: ADMIN_COOKIE_NAME,
    value: token,
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: isHttps,
    path: '/',
    maxAge: SESSION_TTL_SECONDS,
  };
}

export function createClearedCookieOptions(isHttps = false) {
  return {
    name: ADMIN_COOKIE_NAME,
    value: '',
    httpOnly: true,
    sameSite: 'lax' as const,
    secure: isHttps,
    path: '/',
    maxAge: 0,
  };
}

export function makeAdminToken(admin: { id: number; email: string }): string {
  return signSessionToken({
    id: admin.id,
    email: admin.email,
    exp: Math.floor(Date.now() / 1000) + SESSION_TTL_SECONDS,
  });
}
