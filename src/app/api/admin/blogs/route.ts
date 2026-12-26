import { NextResponse } from "next/server";
import type { ResultSetHeader } from "mysql2/promise";
import { getAdminSession } from "@/lib/auth";
import { getAllBlogsAdmin, invalidateCmsCache } from "@/lib/cms";
import { ensureSchema, getPool, isMysqlConfigured } from "@/lib/db";

function slugify(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isMysqlConfigured()) {
    return NextResponse.json(
      { error: "MySQL is not configured. Check .env.local settings.", blogs: [] },
      { status: 503 }
    );
  }
  try {
    const blogs = await getAllBlogsAdmin();
    return NextResponse.json({ blogs });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Database error" },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isMysqlConfigured()) {
    return NextResponse.json(
      { error: "MySQL is not configured." },
      { status: 503 }
    );
  }

  try {
    await ensureSchema();
    const body = await request.json();
    const title = String(body?.title || "").trim();
    const rawSlug = String(body?.slug || "").trim();
    const slug = slugify(rawSlug || title);
    const excerpt = body?.excerpt ? String(body.excerpt).trim() : null;
    const content = String(body?.content || "").trim();
    const featuredImage = body?.featured_image
      ? String(body.featured_image).trim()
      : null;
    const author = String(body?.author || "Blu Ginger Team").trim();
    const status = body?.status === "published" ? "published" : "draft";
    const seoTitle = body?.seo_title ? String(body.seo_title).trim() : null;
    const seoDescription = body?.seo_description
      ? String(body.seo_description).trim()
      : null;
    const ogImage = body?.og_image ? String(body.og_image).trim() : null;
    const canonicalUrl = body?.canonical_url
      ? String(body.canonical_url).trim()
      : null;
    const robots = String(body?.robots || "index, follow").trim();

    if (!title || !slug || !content) {
      return NextResponse.json(
        { error: "Title, slug, and content are required." },
        { status: 400 }
      );
    }

    const publishedAt = status === "published" ? new Date() : null;

    const [res] = await getPool().query<ResultSetHeader>(
      `INSERT INTO blogs (title, slug, excerpt, content, featured_image, author, status, seo_title, seo_description, og_image, canonical_url, robots, published_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [
        title,
        slug,
        excerpt,
        content,
        featuredImage,
        author,
        status,
        seoTitle,
        seoDescription,
        ogImage,
        canonicalUrl,
        robots,
        publishedAt,
      ]
    );

    invalidateCmsCache("blog");
    return NextResponse.json({ ok: true, id: res.insertId, slug });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to create blog post" },
      { status: 500 }
    );
  }
}
