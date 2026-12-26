import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getAllSeoOverrides, invalidateCmsCache } from "@/lib/cms";
import { ensureSchema, getPool, isMysqlConfigured } from "@/lib/db";
import { SEO_BY_ROUTE } from "@/lib/seo";
import { SITE_URL } from "@/data/site";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const overrides = await getAllSeoOverrides();
  const byRoute = new Map(overrides.map((o) => [o.route, o]));

  const routes = Object.values(SEO_BY_ROUTE).map((def) => {
    const db = byRoute.get(def.route);
    return {
      route: def.route,
      title: db?.title ?? def.title,
      description: db?.description ?? def.description,
      og_title: db?.og_title ?? def.ogTitle ?? def.title,
      og_description: db?.og_description ?? def.ogDescription ?? def.description,
      og_image: db?.og_image ?? def.ogImage ?? "",
      canonical_url:
        db?.canonical_url ??
        (def.route === "/" ? `${SITE_URL}/` : `${SITE_URL}${def.route}`),
      robots: db?.robots ?? "index, follow",
      json_ld: db?.json_ld ?? "",
      customized: Boolean(db),
      updated_at: db?.updated_at ?? null,
    };
  });

  // Also include any custom routes added in DB that aren't in SEO_BY_ROUTE
  for (const db of overrides) {
    if (!SEO_BY_ROUTE[db.route]) {
      routes.push({
        route: db.route,
        title: db.title,
        description: db.description || "",
        og_title: db.og_title || "",
        og_description: db.og_description || "",
        og_image: db.og_image || "",
        canonical_url: db.canonical_url || "",
        robots: db.robots || "index, follow",
        json_ld: db.json_ld || "",
        customized: true,
        updated_at: db.updated_at,
      });
    }
  }

  return NextResponse.json({ routes });
}

export async function POST(request: Request) {
  return PUT(request);
}

export async function DELETE(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isMysqlConfigured()) {
    return NextResponse.json({ error: "MySQL is not configured." }, { status: 503 });
  }

  try {
    await ensureSchema();
    const { searchParams } = new URL(request.url);
    const route = String(searchParams.get("route") || "").trim();
    if (!route) {
      return NextResponse.json({ error: "Route query param is required." }, { status: 400 });
    }
    await getPool().query(`DELETE FROM seo_metadata WHERE route = ?`, [route]);
    invalidateCmsCache("seo:");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to delete SEO record" },
      { status: 500 }
    );
  }
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isMysqlConfigured()) {
    return NextResponse.json({ error: "MySQL is not configured." }, { status: 503 });
  }

  try {
    await ensureSchema();
    const body = await request.json();
    const route = String(body?.route || "").trim();
    const title = String(body?.title || "").trim();
    const description = body?.description ? String(body.description).trim() : null;
    const ogTitle = body?.og_title ? String(body.og_title).trim() : null;
    const ogDescription = body?.og_description
      ? String(body.og_description).trim()
      : null;
    const ogImage = body?.og_image ? String(body.og_image).trim() : null;
    const canonicalUrl = body?.canonical_url
      ? String(body.canonical_url).trim()
      : null;
    const robots = String(body?.robots || "index, follow").trim();
    const jsonLd = body?.json_ld ? String(body.json_ld).trim() : null;

    if (!route || !route.startsWith("/") || !title) {
      return NextResponse.json(
        { error: "Valid route (starting with /) and title are required." },
        { status: 400 }
      );
    }

    if (jsonLd) {
      try {
        JSON.parse(jsonLd);
      } catch {
        return NextResponse.json(
          { error: "Custom JSON-LD must be valid JSON." },
          { status: 400 }
        );
      }
    }

    await getPool().query(
      `INSERT INTO seo_metadata (route, title, description, og_title, og_description, og_image, canonical_url, robots, json_ld)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
       ON DUPLICATE KEY UPDATE
         title = VALUES(title),
         description = VALUES(description),
         og_title = VALUES(og_title),
         og_description = VALUES(og_description),
         og_image = VALUES(og_image),
         canonical_url = VALUES(canonical_url),
         robots = VALUES(robots),
         json_ld = VALUES(json_ld)`,
      [
        route,
        title,
        description,
        ogTitle,
        ogDescription,
        ogImage,
        canonicalUrl,
        robots,
        jsonLd,
      ]
    );

    invalidateCmsCache("seo:");
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save SEO record" },
      { status: 500 }
    );
  }
}
