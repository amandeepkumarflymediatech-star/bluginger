import fs from "node:fs";
import path from "node:path";
import mysql from "mysql2/promise";
import { loadBlogsFromJsonFile } from "../src/lib/blog-json-parser.mjs";

function loadEnvFile(filePath) {
  if (!fs.existsSync(filePath)) return;
  const content = fs.readFileSync(filePath, "utf8");
  for (const line of content.split(/\r?\n/)) {
    const match = line.match(/^\s*([A-Za-z0-9_]+)\s*=\s*(.*)\s*$/);
    if (!match) continue;
    const key = match[1];
    if (!process.env[key]) {
      process.env[key] = match[2].replace(/^['"]|['"]$/g, "");
    }
  }
}

async function main() {
  const rootDir = process.cwd();
  loadEnvFile(path.join(rootDir, ".env.local"));
  loadEnvFile(path.join(rootDir, ".env"));

  const targetArg = process.argv[2];
  const jsonPath = targetArg
    ? path.resolve(rootDir, targetArg)
    : path.join(rootDir, "blog.json");

  const entries = loadBlogsFromJsonFile(jsonPath, path.join(rootDir, "public"));
  if (entries.length === 0) {
    console.error(`No valid blog entries found in ${jsonPath}`);
    process.exit(1);
  }

  const dbName = (process.env.MYSQL_DATABASE || "blu_ginger").replace(/`/g, "");
  let pool;

  if (process.env.DATABASE_URL) {
    pool = mysql.createPool({ uri: process.env.DATABASE_URL });
  } else {
    const conn = await mysql.createConnection({
      host: process.env.MYSQL_HOST || "127.0.0.1",
      port: Number(process.env.MYSQL_PORT || "3306"),
      user: process.env.MYSQL_USER || "root",
      password: process.env.MYSQL_PASSWORD || "",
      allowPublicKeyRetrieval: true,
    });
    await conn.query(
      `CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`
    );
    await conn.end();

    pool = mysql.createPool({
      host: process.env.MYSQL_HOST || "127.0.0.1",
      port: Number(process.env.MYSQL_PORT || "3306"),
      user: process.env.MYSQL_USER || "root",
      password: process.env.MYSQL_PASSWORD || "",
      database: dbName,
      allowPublicKeyRetrieval: true,
    });
  }

  try {
    await pool.query(`CREATE TABLE IF NOT EXISTS blogs (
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
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci`);

    for (const post of entries) {
      await pool.query(
        `INSERT INTO blogs (
           title, slug, excerpt, content, featured_image, author, status, view_count,
           seo_title, seo_description, og_image, canonical_url, robots, published_at
         ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
         ON DUPLICATE KEY UPDATE
           title = VALUES(title),
           excerpt = VALUES(excerpt),
           content = VALUES(content),
           featured_image = VALUES(featured_image),
           author = VALUES(author),
           status = VALUES(status),
           view_count = GREATEST(view_count, VALUES(view_count)),
           seo_title = VALUES(seo_title),
           seo_description = VALUES(seo_description),
           og_image = VALUES(og_image),
           canonical_url = VALUES(canonical_url),
           robots = VALUES(robots),
           published_at = COALESCE(published_at, VALUES(published_at))`,
        [
          post.title,
          post.slug,
          post.excerpt,
          post.content,
          post.featured_image,
          post.author,
          post.status,
          post.view_count,
          post.seo_title,
          post.seo_description,
          post.og_image,
          post.canonical_url,
          post.robots,
          post.published_at,
        ]
      );
      console.log(`Upserted blog: ${post.title} (/blog/${post.slug})`);
    }
  } finally {
    await pool.end();
  }
}

main().catch((err) => {
  console.error("Failed to import blog JSON:", err);
  process.exit(1);
});
