import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { OUR_MENU_CARDS } from "@/data/menus";
import { getResponsiveImgProps } from "@/lib/images";
import { buildDynamicPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildDynamicPageMetadata("/our-menu");
}

export default function OurMenuPage() {
  return (
    <>
      <JsonLd route="/our-menu" />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-white/10 bg-black">
        <img
          {...getResponsiveImgProps(
            "/media/2026/12/IMG_9371-scaled.webp",
            "100vw"
          )}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="sync"
          fetchPriority="high"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-35"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/75 to-black" />
        <div className="relative mx-auto max-w-[1140px] px-4 py-20 text-center md:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#F6A704]">
            Blu Ginger Canberra CBD
          </p>
          <h1 className="mt-2 text-[28px] font-semibold tracking-tight text-white md:text-[36px]">
            Our Menus — Authentic Indian Cuisine in Canberra
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] font-normal leading-relaxed text-white">
            Every dish is prepared using the freshest locally sourced ingredients
            in the ACT, paired with proprietary spice blends imported directly
            from the sub-continent. Select a category below to view our live
            menu and current pricing.
          </p>
        </div>
      </section>

      {/* Menu Category Cards */}
      <section className="bg-black px-4 py-16">
        <div className="mx-auto max-w-[1140px]">
          <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {OUR_MENU_CARDS.map((card) => (
              <div
                key={card.href}
                className="group flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#111] transition hover:border-[#F6A704]/50"
              >
                <Link href={card.href} className="block aspect-[16/10] overflow-hidden">
                  <img
                    {...getResponsiveImgProps(
                      card.image,
                      "(max-width: 768px) 100vw, 33vw"
                    )}
                    alt={card.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </Link>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h2 className="text-xl font-semibold text-white">
                      {card.title}
                    </h2>
                    <p className="mt-2 text-sm text-neutral-400">
                      {card.subtitle}
                    </p>
                  </div>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <Link
                      href={card.href}
                      className="inline-flex items-center gap-1.5 rounded-md bg-[#F6A704] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#ffd36b]"
                    >
                      View Menu
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
