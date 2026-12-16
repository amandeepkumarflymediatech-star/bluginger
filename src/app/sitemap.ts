import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { getAllSeoOverrides, getPublishedBlogs } from "@/lib/cms";
import { SEO_BY_ROUTE } from "@/lib/seo";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [seoOverrides, blogs] = await Promise.all([
    getAllSeoOverrides(),
    getPublishedBlogs(),
  ]);

  const overrideMap = new Map(seoOverrides.map((o) => [o.route, o]));
  const seenRoutes = new Set<string>();
  const entries: MetadataRoute.Sitemap = [];

  for (const page of Object.values(SEO_BY_ROUTE)) {
    const ov = overrideMap.get(page.route);
    if (ov?.robots?.toLowerCase().includes("noindex")) {
      seenRoutes.add(page.route);
      continue;
    }
    seenRoutes.add(page.route);
    entries.push({
      url: page.route === "/" ? `${SITE_URL}/` : `${SITE_URL}${page.route}/`,
      lastModified: ov?.updated_at
        ? new Date(ov.updated_at)
        : page.dateModified
          ? new Date(page.dateModified)
          : new Date(),
      changeFrequency: page.route === "/" ? "weekly" : "monthly",
      priority:
        page.route === "/"
          ? 1.0
          : page.route === "/our-menu" || page.route === "/dinner-a-la-carte"
            ? 0.9
            : page.route === "/demo"
              ? 0.3
              : 0.8,
    });
  }

  // Include any custom dynamic SEO routes created in Admin
  for (const ov of seoOverrides) {
    if (seenRoutes.has(ov.route)) continue;
    if (ov.robots?.toLowerCase().includes("noindex")) continue;
    entries.push({
      url: ov.route === "/" ? `${SITE_URL}/` : `${SITE_URL}${ov.route}/`,
      lastModified: new Date(ov.updated_at),
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  // Include published blogs
  for (const b of blogs) {
    if (b.robots?.toLowerCase().includes("noindex")) continue;
    entries.push({
      url: `${SITE_URL}/blog/${b.slug}/`,
      lastModified: new Date(b.updated_at || b.created_at),
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  return entries;
}
