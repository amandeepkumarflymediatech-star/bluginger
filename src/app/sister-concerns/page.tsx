import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { SISTER_CONCERNS_CONTENT } from "@/data/pages";
import { ORDER_ONLINE_URL } from "@/data/site";
import { getResponsiveImgProps } from "@/lib/images";
import { buildDynamicPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildDynamicPageMetadata("/sister-concerns");
}

export default function SisterConcernsPage() {
  return (
    <>
      <JsonLd route="/sister-concerns" />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-black px-4 py-16 text-center md:py-24">
        <img
          {...getResponsiveImgProps("/media/2026/12/16638110730.webp", "100vw")}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/80 to-black" />
        <div className="relative mx-auto max-w-[920px]">
          <p className="text-[15px] font-semibold uppercase text-[#F6A704] md:text-[20px]">
            {SISTER_CONCERNS_CONTENT.eyebrow}
          </p>
          <h1 className="mt-2 text-[25px] font-semibold leading-[1.4] text-white md:text-[30px]">
            {SISTER_CONCERNS_CONTENT.heading}
          </h1>
          <div className="mt-5 space-y-4 text-[16px] font-normal leading-relaxed text-white">
            {SISTER_CONCERNS_CONTENT.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>
      </section>

      {/* Sister Brands */}
      <section className="bg-black px-4 py-16">
        <div className="mx-auto max-w-[1140px] space-y-12">
          {SISTER_CONCERNS_CONTENT.concerns.map((c, idx) => (
            <div
              key={c.title}
              className="grid items-center gap-8 rounded-2xl border border-white/10 bg-[#0d0d0d] p-6 md:grid-cols-12 md:p-10"
            >
              <div
                className={`overflow-hidden rounded-xl border border-white/10 md:col-span-5 ${
                  idx % 2 === 1 ? "md:order-2" : ""
                }`}
              >
                <img
                  {...getResponsiveImgProps(
                    c.image,
                    "(max-width: 768px) 100vw, 42vw"
                  )}
                  alt={c.title}
                  loading="lazy"
                  decoding="async"
                  className="aspect-square h-full w-full object-cover"
                />
              </div>
              <div className="md:col-span-7">
                <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#F6A704]">
                  {c.eyebrow}
                </p>
                <h2 className="mt-2 text-[24px] font-semibold text-white md:text-[28px]">
                  {c.title}
                </h2>
                <div className="mt-4 space-y-3 text-sm leading-relaxed text-neutral-300 md:text-base">
                  {c.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <div className="mt-6">
                  <a
                    href={c.ctaHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[#F6A704] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#ffd36b]"
                  >
                    {c.ctaLabel}
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom CTA */}
        <div className="mx-auto mt-14 max-w-[900px] rounded-2xl border border-[#F6A704]/30 bg-[#121212] p-8 text-center md:p-12">
          <h2 className="text-2xl font-semibold text-white md:text-[30px]">
            Join Us at Blu Ginger Canberra
          </h2>
          <p className="mt-3 text-sm text-neutral-300 md:text-base">
            Looking for fine dining in the Canberra ACT CBD? Reserve your table
            today or place an order online.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <Link
              href="/book-a-table"
              className="rounded-md bg-[#F6A704] px-6 py-3 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#ffd36b]"
            >
              Book A Table
            </Link>
            <a
              href={ORDER_ONLINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-md bg-[#C43A31] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#a92f27]"
            >
              Order Online (10% OFF)
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
