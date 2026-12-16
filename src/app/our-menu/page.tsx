import Link from "next/link";
import { ArrowRight, Download } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { OUR_MENU_CARDS } from "@/data/menus";
import { PDF_MENUS } from "@/data/site";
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
        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{ backgroundImage: "url('/media/2026/12/IMG_9371-scaled.webp')" }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/75 via-black/75 to-black" />
        <div className="relative mx-auto max-w-[1140px] px-4 py-20 text-center md:py-28">
          <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#F6A704]">
            Blu Ginger Canberra CBD
          </p>
          <h1 className="mt-2 text-[28px] font-semibold uppercase tracking-wide text-white md:text-[34px]">
            MENUS
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] font-normal leading-relaxed text-white">
            Every dish is prepared using the freshest locally sourced ingredients
            in the ACT, paired with proprietary spice blends imported directly
            from the sub-continent. Select a category below to view our complete
            menu, or download the official PDF cards.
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
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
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
                    {card.pdfHref && (
                      <a
                        href={card.pdfHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-md border border-white/15 px-3.5 py-2 text-xs font-semibold text-neutral-200 transition hover:border-[#F6A704] hover:text-[#F6A704]"
                      >
                        <Download className="h-3.5 w-3.5" />
                        PDF
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Official PDF Downloads Strip */}
          <div className="mt-14 rounded-2xl border border-[#F6A704]/25 bg-[#0c0c0c] p-6 md:p-8">
            <h2 className="text-xl font-semibold text-white md:text-2xl">
              Download Official PDF Menu Cards
            </h2>
            <p className="mt-1 text-sm text-neutral-400">
              Printable PDF menus directly from Blu Ginger Indian Restaurant.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {PDF_MENUS.map((pdf) => (
                <a
                  key={pdf.href}
                  href={pdf.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-white/10 bg-black px-4 py-3 text-sm font-semibold text-white transition hover:border-[#F6A704] hover:text-[#F6A704]"
                >
                  <span>{pdf.title}</span>
                  <Download className="h-4 w-4 text-[#F6A704]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
