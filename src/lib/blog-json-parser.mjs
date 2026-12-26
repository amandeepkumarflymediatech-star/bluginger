import fs from "node:fs";
import path from "node:path";

const DEFAULT_FALLBACK_IMAGE = "/media/2026/12/IMG_9322-scaled.webp";
const H2_HEADINGS = new Set([
  "conclusion",
  "faqs",
  "here are famous indian dishes in which indian spices are used",
]);

function slugify(input) {
  return String(input || "")
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function stripTags(html) {
  return String(html || "")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function resolveLocalImagePath(candidate, publicDir) {
  const raw = String(candidate || "").trim();
  if (!raw) return DEFAULT_FALLBACK_IMAGE;

  if (raw.startsWith("http://") || raw.startsWith("https://")) {
    try {
      const parsed = new URL(raw);
      const localCandidate = path.join(publicDir, parsed.pathname.replace(/^\/+/, ""));
      if (fs.existsSync(/*turbopackIgnore: true*/ localCandidate)) {
        return parsed.pathname.startsWith("/") ? parsed.pathname : `/${parsed.pathname}`;
      }
    } catch {
      return DEFAULT_FALLBACK_IMAGE;
    }
    return DEFAULT_FALLBACK_IMAGE;
  }

  const normalized = raw.startsWith("/") ? raw : `/${raw}`;
  const fullPath = path.join(publicDir, normalized.replace(/^\/+/, ""));
  if (fs.existsSync(/*turbopackIgnore: true*/ fullPath)) {
    return normalized;
  }
  return DEFAULT_FALLBACK_IMAGE;
}

function extractArticleBodyHtml(sections) {
  if (!Array.isArray(sections)) return "";
  for (const sec of sections) {
    const html = typeof sec?.html === "string" ? sec.html : "";
    const marker = '<div class="blog-article-body">';
    const startIdx = html.indexOf(marker);
    if (startIdx === -1) continue;

    const afterStart = html.slice(startIdx + marker.length);
    const calloutMarker = "<!-- Mid-Article Dining Callout Box -->";
    const calloutIdx = afterStart.indexOf(calloutMarker);
    const bounded = calloutIdx !== -1 ? afterStart.slice(0, calloutIdx) : afterStart;
    const endDivIdx = bounded.lastIndexOf("</div>");
    return (endDivIdx !== -1 ? bounded.slice(0, endDivIdx) : bounded).trim();
  }
  return "";
}

const BROKEN_LEGACY_LINK_REWRITES = new Map([
  [
    "/blog/best-indian-restaurant-in-canberra-why-canberra-locals-love-blu-ginger",
    "/about-us",
  ],
  ["/blog/delve-into-the-irresistible-world-of-biryani", "/dinner-a-la-carte#rice-biryani"],
  [
    "/blog/irresistible-delight-of-butter-chicken-at-blu-ginger-indian-restaurant",
    "/dinner-a-la-carte#chefs-specials",
  ],
  [
    "/blog/exploring-the-irresistible-delight-of-chicken-tikka-masala-a-culinary-journey-through-spice-and-flavor",
    "/dinner-a-la-carte#chefs-specials",
  ],
]);

function formatArticleHtml(rawHtml) {
  let html = String(rawHtml || "").trim();
  if (!html) return "";

  // Normalize relative paths from legacy PHP export so links resolve at site root
  html = html.replace(/href="\.\.\/([^"]+)"/gi, 'href="/$1"');
  html = html.replace(/href="(?!https?:\/\/|mailto:|tel:|\/|#)([^"]+)"/gi, 'href="/$1"');
  for (const [deadHref, replacementHref] of BROKEN_LEGACY_LINK_REWRITES.entries()) {
    html = html.split(`href="${deadHref}"`).join(`href="${replacementHref}"`);
  }
  html = html.replace(/\bBluGinger\b/g, "Blu Ginger");

  // Promote plain short heading paragraphs into semantic h2/h3 tags matching blog detail styles
  html = html.replace(/<p\b[^>]*>([\s\S]*?)<\/p>/gi, (full, inner) => {
    const cleanedInner = inner.replace(/(?:&nbsp;|\s)+$/gi, "").trim();
    if (!cleanedInner) return "";

    const hasInlineMarkup = /<(?!\/?(?:strong|em|b|i)\b)[^>]+>/i.test(cleanedInner);
    const plain = stripTags(cleanedInner);
    if (!plain) return "";

    const looksLikeHeading =
      !hasInlineMarkup &&
      plain.length <= 90 &&
      (!/[.!]$/.test(plain) || plain.endsWith("?"));

    if (looksLikeHeading) {
      if (H2_HEADINGS.has(plain.toLowerCase())) {
        return `<h2>${plain}</h2>`;
      }
      return `<h3>${plain}</h3>`;
    }

    return `<p>${cleanedInner}</p>`;
  });

  return html.replace(/\n{3,}/g, "\n\n").trim();
}

function parseViewCount(sections) {
  if (!Array.isArray(sections)) return 0;
  for (const sec of sections) {
    const text = typeof sec?.text === "string" ? sec.text : "";
    const match = text.match(/(\d[\d,]*)\s+views\b/i);
    if (match) {
      const parsed = Number(match[1].replace(/,/g, ""));
      if (Number.isFinite(parsed) && parsed >= 0) return parsed;
    }
  }
  return 0;
}

function parseDateOrNow(value) {
  if (!value) return new Date();
  const d = new Date(value);
  return Number.isNaN(d.getTime()) ? new Date() : d;
}

export function normalizeBlogRecord(raw, publicDir = path.join(process.cwd(), "public")) {
  if (!raw || typeof raw !== "object") return null;

  // Support simple structured format directly if already provided
  if (typeof raw.content === "string" && raw.content.trim() && !raw.sections) {
    const title = String(raw.title || "").trim();
    const slug = slugify(raw.slug || title);
    if (!title || !slug) return null;
    const featuredImage = resolveLocalImagePath(raw.featured_image, publicDir);
    const ogImage = raw.og_image ? resolveLocalImagePath(raw.og_image, publicDir) : featuredImage;
    const publishedAt = parseDateOrNow(raw.published_at);
    return {
      title,
      slug,
      excerpt: raw.excerpt ? String(raw.excerpt).trim() : null,
      content: formatArticleHtml(raw.content),
      featured_image: featuredImage,
      author: String(raw.author || "Blu Ginger Team").trim(),
      status: raw.status === "draft" ? "draft" : "published",
      view_count: Number(raw.view_count || 0),
      seo_title: raw.seo_title ? String(raw.seo_title).trim() : title,
      seo_description: raw.seo_description ? String(raw.seo_description).trim() : null,
      og_image: ogImage,
      canonical_url: raw.canonical_url ? String(raw.canonical_url).trim() : null,
      robots: String(raw.robots || "index, follow").trim(),
      published_at: publishedAt,
      created_at: publishedAt,
      updated_at: parseDateOrNow(raw.updated_at || raw.published_at),
    };
  }

  // Scraped blog page format (such as blog.json)
  const jsonLdBlog = Array.isArray(raw.seo?.jsonLd)
    ? raw.seo.jsonLd.find((item) => item?.["@type"] === "BlogPosting") || raw.seo.jsonLd[0]
    : null;

  const h1Heading = Array.isArray(raw.headings)
    ? raw.headings.find((h) => h?.level === "h1")?.text
    : null;

  const title = String(
    raw.seo?.h1Text?.[0] || h1Heading || jsonLdBlog?.headline || raw.seo?.title || ""
  ).trim();

  const routeSlug = typeof raw.route === "string"
    ? raw.route.replace(/^\/?blog\//i, "").replace(/\/+$/, "")
    : "";
  const rawSlug = routeSlug || String(raw.slug || "").replace(/^blog__/i, "");
  const slug = slugify(rawSlug || title);

  const rawBodyHtml = extractArticleBodyHtml(raw.sections);
  const content = formatArticleHtml(rawBodyHtml || raw.mainMarkdown || "");
  if (!title || !slug || !content) return null;

  const imageCandidate =
    raw.seo?.og?.["og:image"] ||
    (Array.isArray(jsonLdBlog?.image) ? jsonLdBlog.image[0] : jsonLdBlog?.image) ||
    raw.sections?.[3]?.images?.[0]?.src;

  const featuredImage = resolveLocalImagePath(imageCandidate, publicDir);
  const seoDescription = String(raw.seo?.description || jsonLdBlog?.description || "").trim() || null;
  const publishedAt = parseDateOrNow(jsonLdBlog?.datePublished);
  const updatedAt = parseDateOrNow(jsonLdBlog?.dateModified || jsonLdBlog?.datePublished);

  return {
    title,
    slug,
    excerpt: seoDescription,
    content,
    featured_image: featuredImage,
    author: String(jsonLdBlog?.author?.name || "Blu Ginger Team").trim(),
    status: "published",
    view_count: parseViewCount(raw.sections),
    seo_title: String(raw.seo?.title || title).trim(),
    seo_description: seoDescription,
    og_image: featuredImage,
    canonical_url: raw.seo?.canonical ? String(raw.seo.canonical).trim() : null,
    robots: String(raw.seo?.robots || "index, follow").trim(),
    published_at: publishedAt,
    created_at: publishedAt,
    updated_at: updatedAt,
  };
}

export function loadBlogsFromJsonFile(
  jsonFilePath = path.join(process.cwd(), "blog.json"),
  publicDir = path.join(process.cwd(), "public")
) {
  if (!fs.existsSync(/*turbopackIgnore: true*/ jsonFilePath)) return [];
  try {
    const raw = JSON.parse(fs.readFileSync(/*turbopackIgnore: true*/ jsonFilePath, "utf8"));
    const items = Array.isArray(raw) ? raw : [raw];
    return items
      .map((item) => normalizeBlogRecord(item, publicDir))
      .filter(Boolean);
  } catch {
    return [];
  }
}
