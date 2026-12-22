import bundledBlogJson from "../../blog.json";
import {
  loadBlogsFromJsonFile,
  normalizeBlogRecord,
} from "@/lib/blog-json-parser.mjs";

export interface ParsedBlogEntry {
  title: string;
  slug: string;
  excerpt: string | null;
  content: string;
  featured_image: string;
  author: string;
  status: "draft" | "published";
  view_count: number;
  seo_title: string | null;
  seo_description: string | null;
  og_image: string | null;
  canonical_url: string | null;
  robots: string;
  published_at: Date;
  created_at: Date;
  updated_at: Date;
}

export function getBlogsFromJson(): ParsedBlogEntry[] {
  const fromDisk = loadBlogsFromJsonFile() as ParsedBlogEntry[];
  if (fromDisk.length > 0) return fromDisk;

  const items = Array.isArray(bundledBlogJson) ? bundledBlogJson : [bundledBlogJson];
  return items
    .map((item) => normalizeBlogRecord(item))
    .filter(Boolean) as ParsedBlogEntry[];
}
