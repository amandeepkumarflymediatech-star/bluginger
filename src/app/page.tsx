import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HOME_CONTENT } from "@/data/pages";
import { ORDER_ONLINE_URL, SITE_INFO } from "@/data/site";
import { getFaqsForRoute } from "@/lib/cms";
import { buildDynamicPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildDynamicPageMetadata("/");
}

export default async function HomePage() {
  const faqs = await getFaqsForRoute("/");
  const tickerText = `VISIT US : ${SITE_INFO.address}  •  WE ARE OPEN : ${SITE_INFO.hours}  •  `;

  return (
    <>
      <JsonLd route="/" />

      {/* Hero Video Section */}
      <section className="bg-black px-[10px] pt-[10px]">
        <div className="relative mx-auto min-h-[460px] max-w-[1320px] overflow-hidden rounded-[5px] md:min-h-[650px]">
          <video
            autoPlay
            loop
            muted
            playsInline
            poster={HOME_CONTENT.heroPoster}
            className="absolute inset-0 h-full w-full object-cover"
          >
            <source src={HOME_CONTENT.heroVideo} type="video/mp4" />
          </video>
          <div className="absolute inset-0 bg-black/45" />

          <div className="relative z-10 flex min-h-[460px] flex-col items-center justify-end px-6 pb-12 pt-24 text-center md:min-h-[650px]">
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-[#F6A704]">
              Canberra City · Est. 2000
            </p>
            <h2 className="mt-2 max-w-3xl text-3xl font-semibold text-white drop-shadow sm:text-4xl">
              Blu Ginger Indian Restaurant
            </h2>
            <p className="mt-3 max-w-xl text-base font-normal text-[#F3F3F3]">
              Authentic North &amp; South Indian curries, clay-oven tandoori grills,
              and warm hospitality in the heart of Canberra CBD.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
              <Link
                href="/book-a-table"
                className="rounded-[3px] border-2 border-[#F6A704] bg-[#F6A704] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-transparent hover:text-[#F6A704]"
              >
                Book a Table
              </Link>
              <Link
                href="/our-menu"
                className="rounded-[3px] border-2 border-[#F6A704] bg-black/70 px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#F6A704] hover:text-black"
              >
                Explore Menu
              </Link>
              <a
                href={ORDER_ONLINE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[3px] border-2 border-[#C43A31] bg-[#C43A31] px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#a92f27]"
              >
                Order Online
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Scrolling Ticker */}
      <div className="overflow-hidden bg-black py-5">
        <div className="animate-marquee whitespace-nowrap text-sm font-medium uppercase tracking-[0.14em] text-[#F6A704]">
          <span className="mx-4">{tickerText}</span>
          <span className="mx-4">{tickerText}</span>
          <span className="mx-4">{tickerText}</span>
          <span className="mx-4">{tickerText}</span>
        </div>
      </div>

      {/* Our Story Section */}
      <section className="bg-black px-[10px] pb-12 pt-8 md:pb-16">
        <div className="mx-auto max-w-[1140px]">
          <div className="text-center">
            <p className="text-[15px] font-semibold uppercase text-[#F6A704] md:text-[20px]">
              {HOME_CONTENT.story.eyebrow}
            </p>
            <h1 className="mx-auto mt-2 max-w-4xl text-[25px] font-semibold leading-[1.4] text-white md:text-[30px] md:leading-[48px]">
              {HOME_CONTENT.story.heading}
            </h1>
          </div>

          <div className="mx-auto mt-6 max-w-4xl space-y-4 text-center text-[16px] font-normal leading-relaxed text-white">
            {HOME_CONTENT.story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-7 text-center">
            <Link
              href={HOME_CONTENT.story.ctaHref}
              className="inline-block rounded-[3px] border-2 border-[#F6A704] bg-black px-7 py-2.5 text-sm font-medium text-white transition hover:bg-[#F6A704] hover:text-black"
            >
              {HOME_CONTENT.story.ctaLabel}
            </Link>
          </div>

          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {HOME_CONTENT.story.images.map((img) => (
              <div
                key={img.src}
                className="overflow-hidden rounded-[8px] bg-[#111]"
              >
                <img
                  src={img.src}
                  alt={img.alt}
                  loading="lazy"
                  className="aspect-[4/3] h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Menu Showcase */}
      <section className="relative overflow-hidden bg-black px-[10px] py-12 md:py-16">
        <div className="mx-auto max-w-[1140px] rounded-[10px] border border-[#F6A704] bg-black px-6 py-8 md:px-10 md:py-10">
          <div className="grid items-center gap-10 md:grid-cols-12">
            <div className="md:col-span-7">
              <p className="text-[15px] font-semibold uppercase text-[#F6A704] md:text-[20px]">
                {HOME_CONTENT.menuShowcase.eyebrow}
              </p>
              <h2 className="mt-2 text-[25px] font-semibold leading-[1.4] text-white md:text-[30px] md:leading-[48px]">
                {HOME_CONTENT.menuShowcase.heading}
              </h2>
              <div className="mt-5 space-y-4 text-left text-[16px] font-normal leading-relaxed text-white">
                {HOME_CONTENT.menuShowcase.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  href={HOME_CONTENT.menuShowcase.ctaHref}
                  className="rounded-[3px] border-2 border-[#F6A704] bg-black px-6 py-2.5 text-sm font-medium text-white transition hover:bg-[#F6A704] hover:text-black"
                >
                  {HOME_CONTENT.menuShowcase.ctaLabel}
                </Link>
                <Link
                  href="/dinner-a-la-carte"
                  className="rounded-[3px] border border-white/25 px-5 py-2.5 text-sm font-normal text-neutral-200 transition hover:border-[#F6A704] hover:text-[#F6A704]"
                >
                  Dinner À La Carte
                </Link>
                <Link
                  href="/lunch-specials"
                  className="rounded-[3px] border border-white/25 px-5 py-2.5 text-sm font-normal text-neutral-200 transition hover:border-[#F6A704] hover:text-[#F6A704]"
                >
                  Lunch Specials
                </Link>
              </div>
            </div>

            <div className="md:col-span-5">
              <div className="mx-auto max-w-sm overflow-hidden rounded-lg">
                <img
                  src={HOME_CONTENT.menuShowcase.image}
                  alt={HOME_CONTENT.menuShowcase.imageAlt}
                  loading="lazy"
                  className="h-auto w-full rounded-lg object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Corporate & Event Catering */}
      <section className="relative overflow-hidden bg-black px-[10px] py-16 md:py-24">
        <div
          className="absolute inset-0 bg-cover bg-center opacity-25"
          style={{
            backgroundImage: `url('${HOME_CONTENT.catering.backgroundImage}')`,
          }}
        />
        <div className="absolute inset-0 bg-black/75" />

        <div className="relative mx-auto max-w-[900px] px-4 py-6 text-center">
          <p className="text-[15px] font-semibold uppercase text-[#F6A704] md:text-[20px]">
            {HOME_CONTENT.catering.eyebrow}
          </p>
          <h2 className="mt-2 text-[25px] font-semibold leading-[1.4] text-white md:text-[30px] md:leading-[48px]">
            {HOME_CONTENT.catering.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] font-normal leading-relaxed text-white">
            {HOME_CONTENT.catering.description}
          </p>
          <div className="mt-7">
            <Link
              href={HOME_CONTENT.catering.ctaHref}
              className="inline-block rounded-[3px] border-2 border-[#F6A704] bg-white px-7 py-2.5 text-sm font-medium text-black transition hover:bg-[#F6A704] hover:text-black"
            >
              {HOME_CONTENT.catering.ctaLabel}
            </Link>
          </div>
        </div>
      </section>

      {/* Frequently Asked Questions */}
      <section className="bg-black px-[10px] py-14 md:py-20">
        <div className="mx-auto max-w-[880px]">
          <div className="mb-10 text-center">
            <p className="text-[15px] font-semibold uppercase text-[#F6A704] md:text-[20px]">
              {HOME_CONTENT.faqHeading.eyebrow}
            </p>
            <h2 className="mt-2 text-[25px] font-semibold leading-[1.4] text-white md:text-[30px] md:leading-[48px]">
              {HOME_CONTENT.faqHeading.heading}
            </h2>
            <p className="mt-3 text-[16px] font-normal text-white">
              {HOME_CONTENT.faqHeading.subtitle}
            </p>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </>
  );
}
