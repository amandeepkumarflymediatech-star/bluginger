"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Download, Search } from "lucide-react";
import type { MenuCategory, MenuItem } from "@/data/menus";
import { ORDER_ONLINE_URL } from "@/data/site";
import { getResponsiveImgProps } from "@/lib/images";

export function MenuPageHero({
  eyebrow = "Our Menu",
  title,
  subtitle,
  pdfHref,
  pdfLabel = "Download Official PDF",
  backgroundImage = "/media/2026/12/16638110730.webp",
}: {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  pdfHref?: string;
  pdfLabel?: string;
  backgroundImage?: string;
}) {
  return (
    <section className="relative overflow-hidden border-b border-white/10 bg-black">
      <img
        {...getResponsiveImgProps(backgroundImage, "100vw")}
        alt=""
        aria-hidden="true"
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-30"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/80 via-black/70 to-black" />
      <div className="relative mx-auto max-w-[1140px] px-4 py-16 text-center md:py-24">
        <p className="text-[15px] font-semibold uppercase text-[#F6A704] md:text-[20px]">
          {eyebrow}
        </p>
        <h1 className="mt-2 text-[28px] font-semibold tracking-tight text-white md:text-[36px]">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-[15px] font-normal leading-relaxed text-[#DDDADA] md:text-[16px]">
            {subtitle}
          </p>
        )}

        {/* Sub-menu navigation */}
        <div className="mt-8 flex flex-wrap items-center justify-center gap-2.5">
          {[
            { label: "All Menus", href: "/our-menu" },
            { label: "Dinner À La Carte", href: "/dinner-a-la-carte" },
            { label: "Lunch Specials", href: "/lunch-specials" },
            { label: "Wine, Cocktails & Drinks", href: "/wine-cocktails-drinks" },
            { label: "Banquet Menu", href: "/banquet-menu" },
            { label: "Desserts & Coffee", href: "/desserts-coffee" },
          ].map((tab) => (
            <Link
              key={tab.href}
              href={tab.href}
              className="rounded-full border border-white/15 bg-black/60 px-4 py-1.5 text-xs font-semibold text-neutral-200 transition hover:border-[#F6A704] hover:text-[#F6A704]"
            >
              {tab.label}
            </Link>
          ))}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
          {pdfHref && (
            <a
              href={pdfHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-[#F6A704]/60 bg-[#F6A704]/10 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#F6A704] transition hover:bg-[#F6A704] hover:text-black"
            >
              <Download className="h-3.5 w-3.5" />
              {pdfLabel}
            </a>
          )}
          <Link
            href="/book-a-table"
            className="rounded-[3px] border border-[#F6A704] bg-[#F6A704] px-4 py-2 text-xs font-semibold text-black transition hover:bg-[#ffd36b]"
          >
            Book a Table
          </Link>
          <a
            href={ORDER_ONLINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-[3px] bg-[#C43A31] px-4 py-2 text-xs font-medium text-white transition hover:bg-[#a92f27]"
          >
            Order Online
          </a>
        </div>
      </div>
    </section>
  );
}

export function MenuItemRow({ item }: { item: MenuItem }) {
  return (
    <div className="flex flex-col justify-between rounded-xl border border-white/10 bg-[#141414]/90 p-5 transition hover:border-[#F6A704]/40">
      <div>
        <div className="flex items-start justify-between gap-4">
          <h3 className="text-[16px] font-medium text-white">{item.name}</h3>
          <span className="shrink-0 text-[16px] font-semibold text-[#F6A704]">
            {item.price}
          </span>
        </div>
        {item.tags && item.tags.length > 0 && (
          <div className="mt-1.5 flex flex-wrap gap-1.5">
            {item.tags.map((tag) => (
              <span
                key={tag}
                className="rounded bg-[#F6A704]/15 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-[#ffd36b]"
              >
                {tag}
              </span>
            ))}
          </div>
        )}
        {item.description && (
          <p className="mt-2 text-sm leading-relaxed text-neutral-300">
            {item.description}
          </p>
        )}
        {item.variants && item.variants.length > 0 && (
          <div className="mt-3 flex flex-wrap gap-2 border-t border-white/5 pt-3">
            {item.variants.map((v) => (
              <span
                key={v.label}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-black/50 px-2.5 py-1 text-xs text-neutral-200"
              >
                <span>{v.label}</span>
                <strong className="text-[#F6A704]">{v.price}</strong>
              </span>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export function MenuSectionsBrowser({
  sections,
  showSearch = true,
  showDietaryFilter = false,
}: {
  sections: MenuCategory[];
  showSearch?: boolean;
  showDietaryFilter?: boolean;
}) {
  const [query, setQuery] = useState("");
  const [tagFilter, setTagFilter] = useState<"ALL" | "GF" | "V">("ALL");

  const filteredSections = useMemo(() => {
    const q = query.trim().toLowerCase();
    return sections
      .map((sec) => ({
        ...sec,
        items: sec.items.filter((item) => {
          const matchesQuery =
            !q ||
            item.name.toLowerCase().includes(q) ||
            (item.description || "").toLowerCase().includes(q);
          const matchesTag =
            tagFilter === "ALL" ||
            (item.tags || []).some((t) =>
              t.toUpperCase().includes(tagFilter)
            );
          return matchesQuery && matchesTag;
        }),
      }))
      .filter((sec) => sec.items.length > 0);
  }, [sections, query, tagFilter]);

  return (
    <div className="mx-auto max-w-[1140px] px-4 py-12">
      {/* Category Jump Bar + Filter Controls */}
      <div className="mb-10 space-y-4 rounded-2xl border border-white/10 bg-[#0d0d0d] p-4 md:p-5">
        {(showSearch || showDietaryFilter) && (
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            {showSearch && (
              <div className="relative flex-1">
                <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-neutral-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search dishes, curries, ingredients..."
                  className="w-full rounded-lg border border-white/15 bg-black py-2 pl-9 pr-4 text-sm text-white placeholder:text-neutral-500 focus:border-[#F6A704] focus:outline-none"
                />
              </div>
            )}
            {showDietaryFilter && (
              <div className="flex items-center gap-2">
                {(["ALL", "GF", "V"] as const).map((f) => (
                  <button
                    key={f}
                    type="button"
                    onClick={() => setTagFilter(f)}
                    className={`rounded-lg px-3 py-2 text-xs font-semibold transition ${
                      tagFilter === f
                        ? "bg-[#F6A704] text-black"
                        : "border border-white/15 bg-black text-neutral-300 hover:border-[#F6A704]/50"
                    }`}
                  >
                    {f === "ALL"
                      ? "All Dishes"
                      : f === "GF"
                        ? "Gluten Free (GF)"
                        : "Vegetarian (V)"}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        <div className="flex flex-wrap gap-2">
          {filteredSections.map((sec) => (
            <a
              key={sec.id}
              href={`#${sec.id}`}
              className="rounded-md border border-white/10 bg-black/70 px-3 py-1.5 text-xs font-medium text-neutral-300 transition hover:border-[#F6A704]/60 hover:text-[#F6A704]"
            >
              {sec.title}
            </a>
          ))}
        </div>
      </div>

      {/* Sections */}
      {filteredSections.length === 0 ? (
        <div className="rounded-xl border border-white/10 bg-[#111] p-10 text-center text-neutral-400">
          No menu items matched your filter.
        </div>
      ) : (
        <div className="space-y-14">
          {filteredSections.map((section) => (
            <section key={section.id} id={section.id} className="scroll-mt-24">
              {section.group && (
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#F6A704]">
                  {section.group}
                </p>
              )}
              <div className="mt-1 flex items-baseline justify-between border-b border-[#F6A704]/30 pb-3">
                <h2 className="text-xl font-semibold text-white md:text-2xl">
                  {section.title}
                </h2>
                <span className="text-xs text-neutral-400">
                  {section.items.length} items
                </span>
              </div>
              <div className="mt-6 grid gap-4 md:grid-cols-2">
                {section.items.map((item) => (
                  <MenuItemRow key={item.name} item={item} />
                ))}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
