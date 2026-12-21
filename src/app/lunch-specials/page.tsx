import { JsonLd } from "@/components/JsonLd";
import { MenuItemRow, MenuPageHero } from "@/components/MenuComponents";
import { LUNCH_SPECIALS } from "@/data/menus";
import { buildDynamicPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildDynamicPageMetadata("/lunch-specials");
}

export default function LunchSpecialsPage() {
  return (
    <>
      <JsonLd route="/lunch-specials" />
      <MenuPageHero
        title="Lunch Specials"
        subtitle="Lunch 12 PM to 3 PM All Days · Signature Rice Bowls, Value Meals, Express Lunch, and The Great Indian Thali served fresh in Canberra City."
        pdfHref="/media/2026/12/lunch-19-1.pdf"
        pdfLabel="Download Lunch Menu PDF"
        backgroundImage="/media/2026/12/modern-diwali-party-with-hightech-lighting-wallpaper_1270829-80137.jpg"
      />

      <div className="mx-auto max-w-[1140px] space-y-14 px-4 py-12">
        {/* Signature Rice Bowls & Value Meals */}
        {LUNCH_SPECIALS.sections.map((section) => (
          <section key={section.id}>
            <div className="flex items-baseline justify-between border-b border-[#F6A704]/30 pb-3">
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

        {/* Express Lunch & Great Indian Thali */}
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Express Lunch */}
          <section className="rounded-2xl border border-[#F6A704]/40 bg-[#121212] p-7">
            <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
              <h2 className="text-xl font-semibold text-white">
                {LUNCH_SPECIALS.expressLunch.title}
              </h2>
              <span className="text-2xl font-bold text-[#F6A704]">
                {LUNCH_SPECIALS.expressLunch.price}
              </span>
            </div>

            <div className="mt-5 space-y-5">
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#F6A704]">
                  {LUNCH_SPECIALS.expressLunch.choiceTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-200">
                  {LUNCH_SPECIALS.expressLunch.choices}
                </p>
              </div>
              <div>
                <h3 className="text-xs font-semibold uppercase tracking-widest text-[#F6A704]">
                  {LUNCH_SPECIALS.expressLunch.accompanimentsTitle}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-neutral-200">
                  {LUNCH_SPECIALS.expressLunch.accompaniments}
                </p>
              </div>
            </div>
          </section>

          {/* The Great Indian Thali */}
          <section className="rounded-2xl border border-[#F6A704]/40 bg-[#121212] p-7">
            <div className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-4">
              <h2 className="text-xl font-semibold text-white">
                {LUNCH_SPECIALS.greatIndianThali.title}
              </h2>
              <span className="text-2xl font-bold text-[#F6A704]">
                {LUNCH_SPECIALS.greatIndianThali.price}
              </span>
            </div>

            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {LUNCH_SPECIALS.greatIndianThali.included.map((inc) => (
                <div
                  key={inc.label}
                  className="rounded-lg border border-white/5 bg-black/50 px-3.5 py-2.5"
                >
                  <div className="text-[11px] font-semibold uppercase tracking-wider text-[#F6A704]">
                    {inc.label}
                  </div>
                  <div className="mt-0.5 text-sm text-neutral-200">
                    {inc.value}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 border-t border-white/10 pt-4">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-[#F6A704]">
                Choice of One Main
              </h3>
              <div className="mt-2.5 flex flex-wrap gap-2">
                {LUNCH_SPECIALS.greatIndianThali.mainsChoice.map((main) => (
                  <span
                    key={main}
                    className="rounded-full border border-white/15 bg-black px-3 py-1 text-xs font-medium text-neutral-200"
                  >
                    {main}
                  </span>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
