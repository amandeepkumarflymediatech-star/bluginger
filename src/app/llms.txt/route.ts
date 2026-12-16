import { NextResponse } from "next/server";
import { SITE_INFO, SITE_URL } from "@/data/site";
import {
  getAllSeoOverrides,
  getFaqsForRoute,
  getPublishedBlogs,
  getSiteSettings,
} from "@/lib/cms";
import { SEO_BY_ROUTE } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function GET() {
  const [settings, seoOverrides, blogs, faqs] = await Promise.all([
    getSiteSettings(["llms_txt"]),
    getAllSeoOverrides(),
    getPublishedBlogs(),
    getFaqsForRoute("/"),
  ]);

  if (settings.llms_txt && settings.llms_txt.trim()) {
    return new NextResponse(settings.llms_txt, {
      status: 200,
      headers: {
        "Content-Type": "text/plain; charset=utf-8",
        "Cache-Control": "no-store",
      },
    });
  }

  const overrideMap = new Map(seoOverrides.map((o) => [o.route, o]));
  const allRoutes = new Map<string, { title: string; description: string }>();

  for (const r of Object.values(SEO_BY_ROUTE)) {
    const ov = overrideMap.get(r.route);
    allRoutes.set(r.route, {
      title: ov?.title || r.title,
      description: ov?.description || r.description,
    });
  }
  for (const ov of seoOverrides) {
    if (!allRoutes.has(ov.route)) {
      allRoutes.set(ov.route, {
        title: ov.title,
        description: ov.description || "",
      });
    }
  }

  const lines: string[] = [
    `# ${SITE_INFO.name}`,
    "",
    `> Authentic Indian dining in Canberra City since 2000 — clay-oven tandoori grills, regional curries, lunch specials, banquets, cocktails, and takeaway.`,
    "",
    `## Restaurant Information`,
    `- Website: ${SITE_URL}/`,
    `- Address: ${SITE_INFO.address}`,
    `- Trading Hours: ${SITE_INFO.hours}`,
    `- Phone: ${SITE_INFO.phone}`,
    `- Email: ${SITE_INFO.email}`,
    `- Sitemap: ${SITE_URL}/sitemap.xml`,
    "",
    `## Pages & Menus`,
  ];

  for (const [route, meta] of allRoutes.entries()) {
    const fullUrl = route === "/" ? `${SITE_URL}/` : `${SITE_URL}${route}/`;
    lines.push(`- [${meta.title}](${fullUrl}): ${meta.description}`);
  }

  if (blogs.length > 0) {
    lines.push("", `## Published Blog Articles`);
    for (const b of blogs) {
      lines.push(
        `- [${b.title}](${SITE_URL}/blog/${b.slug}/): ${b.excerpt || b.seo_description || ""}`
      );
    }
  }

  if (faqs.length > 0) {
    lines.push("", `## Frequently Asked Questions`);
    for (const f of faqs) {
      lines.push(`- Q: ${f.question} — A: ${f.answer}`);
    }
  }

  return new NextResponse(lines.join("\n"), {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "no-store",
    },
  });
}
