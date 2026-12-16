import type { MetadataRoute } from "next";
import { SITE_URL } from "@/data/site";
import { getSiteSettings } from "@/lib/cms";

export const dynamic = "force-dynamic";

export default async function robots(): Promise<MetadataRoute.Robots> {
  const settings = await getSiteSettings(["robots_txt_disallow", "robots_txt_allow"]);
  const allow = (settings.robots_txt_allow || "/")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);
  const disallow = (settings.robots_txt_disallow || "/admin/\n/api/")
    .split("\n")
    .map((s) => s.trim())
    .filter(Boolean);

  return {
    rules: [
      {
        userAgent: "*",
        allow,
        disallow,
      },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
