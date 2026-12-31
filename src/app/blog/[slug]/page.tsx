import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Calendar, User } from "lucide-react";
import { BlogViewTracker } from "@/components/BlogViewTracker";
import { getBlogBySlug } from "@/lib/cms";
import { getResponsiveImgProps } from "@/lib/images";
import { SITE_INFO, SITE_URL } from "@/data/site";

export const dynamic = "force-dynamic";

function buildFallbackDescription(content: string): string {
  const plain = content
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/\s+/g, " ")
    .trim();
  if (plain.length <= 155) return plain;
  return `${plain.slice(0, 152).replace(/\s+\S*$/, "")}...`;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) {
    return { title: "Article Not Found | Blu Ginger Indian Restaurant" };
  }

  const title = post.seo_title || `${post.title} | ${SITE_INFO.name}`;
  const description =
    post.seo_description?.trim() ||
    post.excerpt?.trim() ||
    buildFallbackDescription(post.content);
  const canonical = post.canonical_url || `${SITE_URL}/blog/${post.slug}`;
  const rawImg = post.og_image || post.featured_image;
  const ogImg = rawImg
    ? rawImg.startsWith("http")
      ? rawImg
      : `${SITE_URL}${rawImg.startsWith("/") ? "" : "/"}${rawImg}`
    : undefined;

  const robotsStr = (post.robots || "index, follow").toLowerCase();

  return {
    title,
    description,
    alternates: { canonical },
    robots: {
      index: !robotsStr.includes("noindex"),
      follow: !robotsStr.includes("nofollow"),
    },
    openGraph: {
      type: "article",
      title,
      description,
      url: canonical,
      siteName: SITE_INFO.name,
      images: ogImg ? [{ url: ogImg }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ogImg ? [ogImg] : undefined,
    },
  };
}

export default async function BlogDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) notFound();

  const dateIso = new Date(post.published_at || post.created_at).toISOString();
  const dateLabel = new Date(
    post.published_at || post.created_at
  ).toLocaleDateString("en-AU", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  const blogSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description:
      post.seo_description?.trim() ||
      post.excerpt?.trim() ||
      buildFallbackDescription(post.content),
    author: { "@type": "Person", name: post.author },
    publisher: { "@type": "Organization", name: SITE_INFO.name },
    datePublished: dateIso,
    dateModified: new Date(post.updated_at).toISOString(),
    mainEntityOfPage: `${SITE_URL}/blog/${post.slug}`,
    image: post.featured_image || undefined,
  };

  const looksLikeHtml = /<[a-z][\s\S]*>/i.test(post.content);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogSchema) }}
      />

      <article className="bg-black px-4 py-14 md:py-20">
        <div className="mx-auto max-w-[820px]">
          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F6A704] hover:underline"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Blog
          </Link>

          <h1 className="mt-5 text-3xl font-semibold leading-tight text-white md:text-4xl">
            {post.title}
          </h1>

          <div className="mt-4 flex flex-wrap items-center gap-5 border-b border-white/10 pb-6 text-xs text-neutral-400">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-4 w-4 text-[#F6A704]" />
              {dateLabel}
            </span>
            <span className="inline-flex items-center gap-1.5">
              <User className="h-4 w-4 text-[#F6A704]" />
              {post.author}
            </span>
            <BlogViewTracker
              slug={post.slug}
              initialViews={Number(post.view_count || 0)}
            />
          </div>

          {post.featured_image && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-white/10">
              <img
                {...getResponsiveImgProps(
                  post.featured_image,
                  "(max-width: 820px) 100vw, 820px"
                )}
                alt={post.title}
                decoding="async"
                className="max-h-[460px] w-full object-cover"
              />
            </div>
          )}

          {looksLikeHtml ? (
            <div
              className="mt-8 space-y-4 text-base leading-relaxed text-neutral-200 [&_a]:text-[#F6A704] [&_a]:underline [&_figcaption]:mt-2 [&_figcaption]:text-center [&_figcaption]:text-xs [&_figcaption]:text-neutral-400 [&_h2]:mt-8 [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-white [&_h3]:mt-6 [&_h3]:text-xl [&_h3]:font-semibold [&_h3]:text-[#F6A704] [&_img]:my-6 [&_img]:max-w-full [&_img]:rounded-xl [&_img]:border [&_img]:border-white/10 [&_li]:ml-5 [&_li]:list-disc [&_p]:leading-relaxed"
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          ) : (
            <div className="mt-8 space-y-5 text-base leading-relaxed text-neutral-200">
              {post.content
                .split(/\n{2,}/)
                .filter((p) => p.trim())
                .map((para, i) => (
                  <p key={i} className="whitespace-pre-line">
                    {para.trim()}
                  </p>
                ))}
            </div>
          )}
        </div>
      </article>
    </>
  );
}
