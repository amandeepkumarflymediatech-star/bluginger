import type { RowDataPacket, ResultSetHeader } from "mysql2/promise";
import { ABOUT_CONTENT, HOME_CONTENT, type FaqItem } from "@/data/pages";
import { getBlogsFromJson } from "@/lib/blog-json";
import { ensureSchema, getPool, isMysqlConfigured, querySafe } from "@/lib/db";

export interface BlogRow extends RowDataPacket {
  id: number;
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featured_image: string | null;
  author: string;
  status: "draft" | "published";
  view_count: number;
  seo_title: string | null;
  seo_description: string | null;
  og_image: string | null;
  canonical_url: string | null;
  robots: string | null;
  published_at: string | Date | null;
  created_at: string | Date;
  updated_at: string | Date;
}

export interface SeoRow extends RowDataPacket {
  id: number;
  route: string;
  title: string;
  description: string | null;
  og_title: string | null;
  og_description: string | null;
  og_image: string | null;
  canonical_url: string | null;
  robots: string | null;
  json_ld: string | null;
  updated_at: string | Date;
}

export interface FaqRow extends RowDataPacket {
  id: number;
  page_route: string;
  question: string;
  answer: string;
  sort_order: number;
  is_active: number;
  created_at: string | Date;
  updated_at: string | Date;
}

export interface SettingRow extends RowDataPacket {
  setting_key: string;
  setting_value: string;
}

export interface BookingRow extends RowDataPacket {
  id: number;
  name: string;
  phone: string;
  email: string;
  booking_date: string | Date;
  booking_time: string;
  guests: number;
  seating: string;
  special_requests: string | null;
  status: "pending" | "confirmed" | "cancelled";
  email_sent: number;
  email_error: string | null;
  created_at: string | Date;
}

export interface EnquiryRow extends RowDataPacket {
  id: number;
  name: string | null;
  phone: string | null;
  email: string;
  message: string | null;
  email_sent: number;
  email_error: string | null;
  created_at: string | Date;
}

interface CacheEntry {
  expiresAt: number;
  value: unknown;
}

declare global {
  var __bluGingerCmsCache: Map<string, CacheEntry> | undefined;
}

const CMS_CACHE_TTL_MS = 60_000;

function getCacheStore(): Map<string, CacheEntry> {
  if (!global.__bluGingerCmsCache) {
    global.__bluGingerCmsCache = new Map();
  }
  return global.__bluGingerCmsCache;
}

export function invalidateCmsCache(prefix?: string): void {
  const store = getCacheStore();
  if (!prefix) {
    store.clear();
    return;
  }
  for (const key of store.keys()) {
    if (key.startsWith(prefix)) store.delete(key);
  }
}

async function cachedRead<T>(key: string, loader: () => Promise<T>): Promise<T> {
  const store = getCacheStore();
  const hit = store.get(key);
  const now = Date.now();
  if (hit && now < hit.expiresAt) {
    return hit.value as T;
  }
  const value = await loader();
  store.set(key, { expiresAt: now + CMS_CACHE_TTL_MS, value });
  return value;
}

function mapJsonBlogsFallback(): BlogRow[] {
  return getBlogsFromJson()
    .filter((b) => b.status === "published")
    .map((b, index) => ({
      ...b,
      id: index + 1,
    })) as unknown as BlogRow[];
}

export async function getPublishedBlogs(): Promise<BlogRow[]> {
  return cachedRead("blogs:published", async () => {
    const rows = await querySafe<BlogRow[]>(
      `SELECT * FROM blogs WHERE status = 'published' ORDER BY COALESCE(published_at, created_at) DESC`
    );
    if (rows !== null) return rows;
    return mapJsonBlogsFallback();
  });
}

export async function getBlogBySlug(
  slug: string,
  includeDraft = false
): Promise<BlogRow | null> {
  return cachedRead(`blog:${slug}:${includeDraft ? "draft" : "pub"}`, async () => {
    const sql = includeDraft
      ? `SELECT * FROM blogs WHERE slug = ? LIMIT 1`
      : `SELECT * FROM blogs WHERE slug = ? AND status = 'published' LIMIT 1`;
    const rows = await querySafe<BlogRow[]>(sql, [slug]);
    if (rows !== null) return rows[0] ?? null;

    const fallback = getBlogsFromJson().find(
      (b) => b.slug === slug && (includeDraft || b.status === "published")
    );
    return fallback ? ({ ...fallback, id: 1 } as unknown as BlogRow) : null;
  });
}

export async function incrementBlogViewCount(slug: string): Promise<number | null> {
  if (!isMysqlConfigured()) return null;
  try {
    await ensureSchema();
    await getPool().query(
      `UPDATE blogs SET view_count = view_count + 1 WHERE slug = ? AND status = 'published'`,
      [slug]
    );
    invalidateCmsCache(`blog:${slug}`);
    invalidateCmsCache("blogs:published");
    const [rows] = await getPool().query<RowDataPacket[]>(
      `SELECT view_count FROM blogs WHERE slug = ? LIMIT 1`,
      [slug]
    );
    return rows[0] ? Number(rows[0].view_count) : null;
  } catch {
    return null;
  }
}

export async function getAllBlogsAdmin(): Promise<BlogRow[]> {
  if (!isMysqlConfigured()) return [];
  await ensureSchema();
  const [rows] = await getPool().query<BlogRow[]>(
    `SELECT * FROM blogs ORDER BY updated_at DESC, id DESC`
  );
  return rows;
}

export async function getSeoOverride(route: string): Promise<SeoRow | null> {
  const all = await getAllSeoOverrides();
  return all.find((r) => r.route === route) ?? null;
}

export async function getAllSeoOverrides(): Promise<SeoRow[]> {
  return cachedRead("seo:all", async () => {
    const rows = await querySafe<SeoRow[]>(
      `SELECT * FROM seo_metadata ORDER BY route ASC`
    );
    return rows ?? [];
  });
}

export async function getFaqsForRoute(route: string): Promise<FaqItem[]> {
  if (route !== "/" && route !== "/about-us") {
    return [];
  }

  return cachedRead(`faqs:${route}`, async () => {
    const rows = await querySafe<FaqRow[]>(
      `SELECT * FROM faqs WHERE is_active = 1 AND page_route = ? ORDER BY sort_order ASC, id ASC`,
      [route]
    );
    if (rows && rows.length > 0) {
      return rows.map((r) => ({ question: r.question, answer: r.answer }));
    }

    if (route === "/about-us") return ABOUT_CONTENT.faqs;
    return HOME_CONTENT.faqs;
  });
}

export async function getAllFaqsAdmin(): Promise<FaqRow[]> {
  if (!isMysqlConfigured()) return [];
  await ensureSchema();
  const [rows] = await getPool().query<FaqRow[]>(
    `SELECT * FROM faqs ORDER BY page_route ASC, sort_order ASC, id ASC`
  );
  return rows;
}

export async function getSiteSettings(keys: string[]): Promise<Record<string, string>> {
  if (keys.length === 0) return {};
  const cacheKey = `settings:${[...keys].sort().join(",")}`;
  return cachedRead(cacheKey, async () => {
    const placeholders = keys.map(() => "?").join(",");
    const rows = await querySafe<SettingRow[]>(
      `SELECT setting_key, setting_value FROM site_settings WHERE setting_key IN (${placeholders})`,
      keys
    );
    const out: Record<string, string> = {};
    for (const r of rows ?? []) {
      out[r.setting_key] = r.setting_value;
    }
    return out;
  });
}

export async function saveSiteSettings(entries: Record<string, string>): Promise<void> {
  await ensureSchema();
  const pool = getPool();
  for (const [k, v] of Object.entries(entries)) {
    await pool.query(
      `INSERT INTO site_settings (setting_key, setting_value) VALUES (?, ?)
       ON DUPLICATE KEY UPDATE setting_value = VALUES(setting_value)`,
      [k, v]
    );
  }
  invalidateCmsCache("settings:");
}

export async function getGlobalScripts(): Promise<{
  headerScripts: string;
  footerScripts: string;
}> {
  const settings = await getSiteSettings([
    "global_head_scripts",
    "global_footer_scripts",
  ]);
  return {
    headerScripts: settings.global_head_scripts || "",
    footerScripts: settings.global_footer_scripts || "",
  };
}

export async function saveGlobalScripts(
  headerScripts: string,
  footerScripts: string
): Promise<void> {
  await saveSiteSettings({
    global_head_scripts: headerScripts,
    global_footer_scripts: footerScripts,
  });
}

export async function getTurnstileConfig(): Promise<{
  enabled: boolean;
  siteKey: string;
  secretKey: string;
}> {
  const settings = await getSiteSettings([
    "turnstile_enabled",
    "turnstile_site_key",
    "turnstile_secret_key",
  ]);
  const siteKey =
    settings.turnstile_site_key ||
    process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY ||
    "";
  const secretKey =
    settings.turnstile_secret_key || process.env.TURNSTILE_SECRET_KEY || "";

  const explicitlyEnabled = settings.turnstile_enabled;
  const enabled =
    explicitlyEnabled !== undefined
      ? explicitlyEnabled === "true" && Boolean(siteKey)
      : Boolean(siteKey && secretKey);

  return { enabled, siteKey, secretKey };
}

export async function saveContactEnquiry(data: {
  name: string;
  phone: string;
  email: string;
  message: string;
  emailSent: boolean;
  emailError?: string;
}): Promise<number | null> {
  if (!isMysqlConfigured()) return null;
  try {
    await ensureSchema();
    const [res] = await getPool().query<ResultSetHeader>(
      `INSERT INTO contact_enquiries (name, phone, email, message, email_sent, email_error) VALUES (?, ?, ?, ?, ?, ?)`,
      [
        data.name || null,
        data.phone || null,
        data.email,
        data.message || null,
        data.emailSent ? 1 : 0,
        data.emailError || null,
      ]
    );
    return res.insertId;
  } catch {
    return null;
  }
}

export async function saveTableBooking(data: {
  name: string;
  phone: string;
  email: string;
  bookingDate: string;
  bookingTime: string;
  guests: number;
  seating: string;
  specialRequests: string;
  emailSent: boolean;
  emailError?: string;
}): Promise<number | null> {
  if (!isMysqlConfigured()) return null;
  try {
    await ensureSchema();
    const [res] = await getPool().query<ResultSetHeader>(
      `INSERT INTO table_bookings (name, phone, email, booking_date, booking_time, guests, seating, special_requests, email_sent, email_error)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        data.name,
        data.phone,
        data.email,
        data.bookingDate,
        data.bookingTime,
        data.guests,
        data.seating,
        data.specialRequests || null,
        data.emailSent ? 1 : 0,
        data.emailError || null,
      ]
    );
    return res.insertId;
  } catch {
    return null;
  }
}
