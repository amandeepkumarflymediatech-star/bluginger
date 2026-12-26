import Link from "next/link";
import { ArrowRight, Calendar, Eye, User } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { getPublishedBlogs } from "@/lib/cms";
import { getResponsiveImgProps } from "@/lib/images";
import { buildDynamicPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildDynamicPageMetadata("/blog");
}

export default async function BlogIndexPage() {
  const posts = await getPublishedBlogs();

  return (
    <>
      <JsonLd route="/blog" />

      <section className="border-b border-white/10 bg-gradient-to-b from-[#111] to-black px-4 py-16 text-center md:py-20">
        <div className="mx-auto max-w-[900px]">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#F6A704]">
            Blu Ginger Stories
          </p>
          <h1 className="mt-3 text-[28px] font-semibold text-white md:text-[34px]">
            Blog &amp; Culinary Notes
          </h1>
          <p className="mt-4 text-sm text-neutral-300 md:text-base">
            Stories behind our regional Indian recipes, seasonal feasts, and
            dining events in Canberra.
          </p>
        </div>
      </section>

      <section className="bg-black px-4 py-14">
        <div className="mx-auto max-w-[1140px]">
          {posts.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-[#111] p-12 text-center">
              <h2 className="font-[family-name:var(--font-roboto-slab)] text-2xl font-bold text-white">
                No blog posts published yet
              </h2>
              <p className="mt-2 text-sm text-neutral-400">
                Publish your first story from the{" "}
                <Link href="/admin" className="text-[#F6A704] underline">
                  Admin Panel
                </Link>
                .
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {posts.map((post) => {
                const dateLabel = new Date(
                  post.published_at || post.created_at
                ).toLocaleDateString("en-AU", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                });
                return (
                  <article
                    key={post.id}
                    className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111] transition hover:border-[#F6A704]/50"
                  >
                    <Link
                      href={`/blog/${post.slug}`}
                      className="block aspect-[16/10] overflow-hidden bg-black"
                    >
                      <img
                        {...getResponsiveImgProps(
                          post.featured_image ||
                            "/media/2026/12/IMG_9322-scaled.webp",
                          "(max-width: 768px) 100vw, 33vw"
                        )}
                        alt={post.title}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    <div className="flex flex-1 flex-col justify-between p-6">
                      <div>
                        <div className="flex items-center gap-4 text-xs text-neutral-400">
                          <span className="inline-flex items-center gap-1">
                            <Calendar className="h-3.5 w-3.5 text-[#F6A704]" />
                            {dateLabel}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <User className="h-3.5 w-3.5 text-[#F6A704]" />
                            {post.author}
                          </span>
                          <span className="inline-flex items-center gap-1">
                            <Eye className="h-3.5 w-3.5 text-[#F6A704]" />
                            {Number(post.view_count || 0).toLocaleString()}
                          </span>
                        </div>
                        <h2 className="mt-3 text-xl font-semibold text-white group-hover:text-[#F6A704]">
                          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                        </h2>
                        {post.excerpt && (
                          <p className="mt-2 line-clamp-3 text-sm text-neutral-300">
                            {post.excerpt}
                          </p>
                        )}
                      </div>

                      <div className="mt-5">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#F6A704] hover:underline"
                        >
                          Read Article
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
