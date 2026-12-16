import { ExternalLink, Gift } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { GIFT_CARDS_URL, SITE_INFO } from "@/data/site";
import { buildDynamicPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildDynamicPageMetadata("/gifts-cards");
}

export default function GiftsCardsPage() {
  return (
    <>
      <JsonLd route="/gifts-cards" />

      <section className="bg-black px-4 py-20 md:py-28">
        <div className="mx-auto max-w-[780px] rounded-2xl border border-[#F6A704]/40 bg-[#111] p-8 text-center md:p-14">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#F6A704]/15 text-[#F6A704]">
            <Gift className="h-7 w-7" />
          </div>
          <p className="mt-5 text-xs font-semibold uppercase tracking-[0.25em] text-[#F6A704]">
            {SITE_INFO.name}
          </p>
          <h1 className="mt-3 text-[28px] font-semibold text-white md:text-[34px]">
            Gifts Cards
          </h1>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-neutral-300 md:text-base">
            Share the warmth of authentic Indian dining in Canberra City. Blu
            Ginger digital gift cards can be purchased online and redeemed for
            dine-in or takeaway.
          </p>
          <div className="mt-8">
            <a
              href={GIFT_CARDS_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#F6A704] px-7 py-3.5 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#ffd36b]"
            >
              Purchase a Gift Card
              <ExternalLink className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
