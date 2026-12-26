import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { invalidateCmsCache } from "@/lib/cms";
import { ensureSchema, getPool, isMysqlConfigured } from "@/lib/db";

export async function PUT(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isMysqlConfigured()) {
    return NextResponse.json({ error: "MySQL is not configured." }, { status: 503 });
  }

  try {
    await ensureSchema();
    const { id } = await params;
    const blogId = Number(id);
    if (!Number.isFinite(blogId)) {
      return NextResponse.json({ error: "Invalid blog ID" }, { status: 400 });
    }

    const body = await request.json();
    const title = String(body?.title || "").trim();
    const slug = String(body?.slug || "").trim();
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

    await getPool().query(
      `UPDATE blogs
       SET title = ?, slug = ?, excerpt = ?, content = ?, featured_image = ?, author = ?,
           status = ?, seo_title = ?, seo_description = ?, og_image = ?, canonical_url = ?, robots = ?,
           published_at = CASE WHEN ? = 'published' AND published_at IS NULL THEN NOW() ELSE published_at END
       WHERE id = ?`,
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
        status,
        blogId,
      ]
    );

    invalidateCmsCache("blog");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to update blog post" },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isMysqlConfigured()) {
    return NextResponse.json({ error: "MySQL is not configured." }, { status: 503 });
  }

  try {
    await ensureSchema();
    const { id } = await params;
    const blogId = Number(id);
    if (!Number.isFinite(blogId)) {
      return NextResponse.json({ error: "Invalid blog ID" }, { status: 400 });
    }
    await getPool().query(`DELETE FROM blogs WHERE id = ?`, [blogId]);
    invalidateCmsCache("blog");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete blog post" },
      { status: 500 }
    );
  }
}
