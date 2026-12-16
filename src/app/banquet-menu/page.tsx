import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { MenuPageHero } from "@/components/MenuComponents";
import { BANQUET_FEASTS, GREAT_INDIAN_BANQUET } from "@/data/menus";
import { buildDynamicPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildDynamicPageMetadata("/banquet-menu");
}

export default function BanquetMenuPage() {
  return (
    <>
      <JsonLd route="/banquet-menu" />
      <MenuPageHero
        title="Banquet Menu"
        subtitle="Curated sharing feasts and our signature five-course wine-paired Great Indian Banquet for celebrations and group dining in Canberra."
        backgroundImage="/media/2026/12/modern-diwali-party-with-hightech-lighting-wallpaper_1270829-80137.jpg"
      />

      <div className="mx-auto max-w-[1140px] space-y-14 px-4 py-12">
        {/* Three Sharing Feasts */}
        <div className="grid gap-6 lg:grid-cols-3">
          {BANQUET_FEASTS.map((feast) => (
            <section
              key={feast.name}
              className="flex flex-col justify-between rounded-2xl border border-[#F6A704]/35 bg-[#121212] p-6"
            >
              <div>
                <div className="flex items-baseline justify-between gap-2 border-b border-white/10 pb-4">
                  <div>
                    <h2 className="text-xl font-semibold text-white">
                      {feast.name}
                    </h2>
                    <p className="mt-1 text-xs font-semibold uppercase tracking-wider text-neutral-400">
                      {feast.minimum}
                    </p>
                  </div>
                  <span className="shrink-0 text-xl font-bold text-[#F6A704]">
                    {feast.price}
                  </span>
                </div>

                <p className="mt-3 text-sm italic text-neutral-300">
                  {feast.subtitle}
                </p>

                <div className="mt-5 space-y-4">
                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-[#F6A704]">
                      Starters
                    </h3>
                    <ul className="mt-1.5 space-y-1 text-sm text-neutral-200">
                      {feast.starters.map((s) => (
                        <li key={s}>• {s}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-xs font-semibold uppercase tracking-widest text-[#F6A704]">
                      Mains
                    </h3>
                    <ul className="mt-1.5 space-y-1 text-sm text-neutral-200">
                      {feast.mains.map((m) => (
                        <li key={m}>• {m}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="border-t border-white/10 pt-3 text-xs text-neutral-300">
                    {feast.sides}
                  </div>
                </div>
              </div>

              <div className="mt-5 rounded-lg border border-[#F6A704]/20 bg-black/60 px-4 py-2.5 text-xs">
                <span className="font-semibold uppercase tracking-wider text-[#F6A704]">
                  Dessert ·{" "}
                </span>
                <span className="text-white">{feast.dessert}</span>
              </div>
            </section>
          ))}
        </div>

        {/* The Great Indian Banquet */}
        <section className="rounded-2xl border border-[#F6A704]/50 bg-gradient-to-b from-[#16120a] to-[#0b0b0b] p-7 md:p-10">
          <div className="text-center">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#F6A704]">
              Signature Tasting Experience
            </p>
            <h2 className="mt-2 text-[25px] font-semibold text-white md:text-[30px]">
              {GREAT_INDIAN_BANQUET.title}
            </h2>
            <p className="mt-2 text-lg font-bold text-[#F6A704]">
              {GREAT_INDIAN_BANQUET.price}
            </p>
          </div>

          <div className="mt-8 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {GREAT_INDIAN_BANQUET.courses.map((c) => (
              <div
                key={c.course}
                className="rounded-xl border border-white/10 bg-black/70 p-5"
              >
                <span className="text-xs font-semibold uppercase tracking-widest text-[#F6A704]">
                  {c.course}
                </span>
                <h3 className="mt-1 text-lg font-bold text-white">{c.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                  {c.description}
                </p>
                {c.pairing && (
                  <p className="mt-3 border-t border-white/10 pt-2.5 text-xs text-[#ffd36b]">
                    <strong>Pairing:</strong> {c.pairing}
                  </p>
                )}
              </div>
            ))}

            <div className="rounded-xl border border-[#F6A704]/30 bg-black/70 p-5">
              <span className="text-xs font-semibold uppercase tracking-widest text-[#F6A704]">
                Served With Every Banquet
              </span>
              <h3 className="mt-1 text-lg font-bold text-white">Accompaniments</h3>
              <p className="mt-2 text-sm leading-relaxed text-neutral-300">
                {GREAT_INDIAN_BANQUET.accompaniments}
              </p>
              <div className="mt-4">
                <Link
                  href="/book-a-table"
                  className="inline-block rounded-md bg-[#F6A704] px-4 py-2 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#ffd36b]"
                >
                  Reserve Banquet Table
                </Link>
              </div>
            </div>
          </div>

          {/* Notes */}
          <div className="mt-8 rounded-xl border border-white/10 bg-black/60 p-5">
            <ul className="space-y-1.5 text-xs text-neutral-300 md:text-sm">
              {GREAT_INDIAN_BANQUET.notes.map((n) => (
                <li key={n}>• {n}</li>
              ))}
            </ul>
          </div>
        </section>
      </div>
    </>
  );
}
