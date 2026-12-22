import mysql, { type Pool, type RowDataPacket } from "mysql2/promise";
import { ABOUT_CONTENT, HOME_CONTENT } from "@/data/pages";
import { getBlogsFromJson } from "@/lib/blog-json";

declare global {
  var __bluGingerPool: Pool | undefined;
  var __bluGingerSchemaReady: boolean | undefined;
}

export function isMysqlConfigured(): boolean {
  return Boolean(
    process.env.DATABASE_URL ||
      process.env.MYSQL_HOST ||
      process.env.MYSQL_DATABASE
  );
}

export function getPool(): Pool {
  if (!global.__bluGingerPool) {
    if (process.env.DATABASE_URL) {
      global.__bluGingerPool = mysql.createPool({
        uri: process.env.DATABASE_URL,
        waitForConnections: true,
        connectionLimit: 10,
        connectTimeout: 5000,
      });
    } else {
      global.__bluGingerPool = mysql.createPool({
        host: process.env.MYSQL_HOST || "127.0.0.1",
        port: Number(process.env.MYSQL_PORT || "3306"),
        user: process.env.MYSQL_USER || "root",
        password: process.env.MYSQL_PASSWORD || "",
        database: process.env.MYSQL_DATABASE || "blu_ginger",
        allowPublicKeyRetrieval: true,
        waitForConnections: true,
        connectionLimit: 10,
        connectTimeout: 5000,
      });
    }
  }
  return global.__bluGingerPool;
}

const SCHEMA_STATEMENTS = [
  `CREATE TABLE IF NOT EXISTS blogs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    slug VARCHAR(255) NOT NULL UNIQUE,
    excerpt TEXT NULL,
    content LONGTEXT NOT NULL,
    featured_image VARCHAR(512) NULL,
    author VARCHAR(120) NOT NULL DEFAULT 'Blu Ginger Team',
    status ENUM('draft', 'published') NOT NULL DEFAULT 'draft',
    view_count INT NOT NULL DEFAULT 0,
    seo_title VARCHAR(255) NULL,
    seo_description TEXT NULL,
    og_image VARCHAR(512) NULL,
    canonical_url VARCHAR(512) NULL,
    robots VARCHAR(120) NULL DEFAULT 'index, follow',
    published_at DATETIME NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_blogs_status_published (status, published_at)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS seo_metadata (
    id INT AUTO_INCREMENT PRIMARY KEY,
    route VARCHAR(255) NOT NULL UNIQUE,
    title VARCHAR(255) NOT NULL,
    description TEXT NULL,
    og_title VARCHAR(255) NULL,
    og_description TEXT NULL,
    og_image VARCHAR(512) NULL,
    canonical_url VARCHAR(512) NULL,
    robots VARCHAR(120) NULL DEFAULT 'index, follow',
    json_ld LONGTEXT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS faqs (
    id INT AUTO_INCREMENT PRIMARY KEY,
    page_route VARCHAR(255) NOT NULL DEFAULT '/',
    question TEXT NOT NULL,
    answer TEXT NOT NULL,
    sort_order INT NOT NULL DEFAULT 0,
    is_active TINYINT(1) NOT NULL DEFAULT 1,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP,
    INDEX idx_faqs_route_active (page_route, is_active, sort_order)
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS site_settings (
    setting_key VARCHAR(120) PRIMARY KEY,
    setting_value LONGTEXT NOT NULL,
    updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS contact_enquiries (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(160) NULL,
    phone VARCHAR(60) NULL,
    email VARCHAR(190) NOT NULL,
    message TEXT NULL,
    email_sent TINYINT(1) NOT NULL DEFAULT 0,
    email_error TEXT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
  `CREATE TABLE IF NOT EXISTS table_bookings (
    id INT AUTO_INCREMENT PRIMARY KEY,
    name VARCHAR(160) NOT NULL,
    phone VARCHAR(60) NOT NULL,
    email VARCHAR(190) NOT NULL,
    booking_date DATE NOT NULL,
    booking_time VARCHAR(40) NOT NULL,
    guests INT NOT NULL DEFAULT 2,
    seating VARCHAR(60) NOT NULL DEFAULT 'Indoor',
    special_requests TEXT NULL,
    status ENUM('pending', 'confirmed', 'cancelled') NOT NULL DEFAULT 'pending',
    email_sent TINYINT(1) NOT NULL DEFAULT 0,
    email_error TEXT NULL,
    created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
  ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`,
];

export async function ensureSchema(): Promise<void> {
  if (global.__bluGingerSchemaReady) return;

  if (!process.env.DATABASE_URL) {
    const dbName = (process.env.MYSQL_DATABASE || "blu_ginger").replace(/`/g, "");
    try {
      const bootstrapConn = await mysql.createConnection({
        host: process.env.MYSQL_HOST || "127.0.0.1",
        port: Number(process.env.MYSQL_PORT || "3306"),
        user: process.env.MYSQL_USER || "root",
        password: process.env.MYSQL_PASSWORD || "",
        allowPublicKeyRetrieval: true,
        connectTimeout: 5000,
      });
      try {
        await bootstrapConn.query(
          `CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
        );
      } finally {
        await bootstrapConn.end();
      }
    } catch {
      // Ignore if the database already exists or the DB user lacks CREATE DATABASE privilege
    }
  }

  const pool = getPool();
  for (const sql of SCHEMA_STATEMENTS) {
    await pool.query(sql);
  }

  // Ensure view_count exists on older blogs table
  const [cols] = await pool.query<RowDataPacket[]>(
    `SHOW COLUMNS FROM blogs LIKE 'view_count'`
  );
  if (cols.length === 0) {
    await pool.query(
      `ALTER TABLE blogs ADD COLUMN view_count INT NOT NULL DEFAULT 0 AFTER status`
    );
  }

  // Seed default FAQs once if faqs table is empty
  const [faqCount] = await pool.query<RowDataPacket[]>(
    `SELECT COUNT(*) AS cnt FROM faqs`
  );
  if (Number(faqCount[0]?.cnt ?? 0) === 0) {
    const seedRows: [string, string, string, number][] = [
      ...HOME_CONTENT.faqs.map(
        (f, i): [string, string, string, number] => [
          "/",
          f.question,
          f.answer,
          i + 1,
        ]
      ),
      ...ABOUT_CONTENT.faqs.map(
        (f, i): [string, string, string, number] => [
          "/about-us",
          f.question,
          f.answer,
          i + 1,
        ]
      ),
    ];
    for (const row of seedRows) {
      await pool.query(
        `INSERT INTO faqs (page_route, question, answer, sort_order, is_active) VALUES (?, ?, ?, ?, 1)`,
        row
      );
    }
  }

  // Seed default blog posts from blog.json once if blogs table is empty
  const [blogCount] = await pool.query<RowDataPacket[]>(
    `SELECT COUNT(*) AS cnt FROM blogs`
  );
  if (Number(blogCount[0]?.cnt ?? 0) === 0) {
    const seedBlogs = getBlogsFromJson();
    for (const b of seedBlogs) {
      await pool.query(
        `INSERT IGNORE INTO blogs (
           title, slug, excerpt, content, featured_image, author, status, view_count,
           seo_title, seo_description, og_image, canonical_url, robots, published_at
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
        [
          b.title,
          b.slug,
          b.excerpt,
          b.content,
          b.featured_image,
          b.author,
          b.status,
          b.view_count,
          b.seo_title,
          b.seo_description,
          b.og_image,
          b.canonical_url,
          b.robots,
          b.published_at,
        ]
      );
    }
  }

  global.__bluGingerSchemaReady = true;
}

export async function querySafe<T extends RowDataPacket[]>(
  sql: string,
  params: unknown[] = []
): Promise<T | null> {
  if (!isMysqlConfigured()) return null;
  try {
    await ensureSchema();
    const [rows] = await getPool().query<T>(sql, params);
    return rows;
  } catch {
    return null;
  }
}
