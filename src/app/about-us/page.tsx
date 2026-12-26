import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { FaqAccordion } from "@/components/FaqAccordion";
import { ABOUT_CONTENT } from "@/data/pages";
import { TAKEAWAY_NEXTORDER_URL } from "@/data/site";
import { getFaqsForRoute } from "@/lib/cms";
import { getResponsiveImgProps } from "@/lib/images";
import { buildDynamicPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildDynamicPageMetadata("/about-us");
}

export default async function AboutUsPage() {
  const faqs = await getFaqsForRoute("/about-us");
  return (
    <>
      <JsonLd route="/about-us" />

      {/* Hero */}
      <section className="border-b border-white/10 bg-gradient-to-b from-[#111] to-black px-4 py-16 text-center md:py-24">
        <div className="mx-auto max-w-[1000px]">
          <p className="text-[15px] font-semibold uppercase text-[#F6A704] md:text-[20px]">
            {ABOUT_CONTENT.hero.eyebrow}
          </p>
          <h1 className="mt-2 text-[25px] font-semibold leading-[1.4] text-white md:text-[30px] md:leading-[48px]">
            {ABOUT_CONTENT.hero.heading}
          </h1>
          <p className="mx-auto mt-3 max-w-2xl text-[15px] font-medium text-white md:text-[17px]">
            {ABOUT_CONTENT.hero.subtitle}
          </p>
        </div>
      </section>

      {/* Our Heritage */}
      <section className="bg-black px-4 py-16 md:py-20">
        <div className="mx-auto max-w-[1140px]">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-6">
              <p className="text-[15px] font-semibold uppercase text-[#F6A704] md:text-[20px]">
                {ABOUT_CONTENT.heritage.eyebrow}
              </p>
              <h2 className="mt-2 text-[25px] font-semibold leading-[1.4] text-white md:text-[30px] md:leading-[48px]">
                {ABOUT_CONTENT.heritage.heading}
              </h2>
              <p className="mt-4 text-[16px] font-normal leading-relaxed text-white">
                {ABOUT_CONTENT.heritage.description}
              </p>

              <div className="mt-8 grid gap-4 sm:grid-cols-2">
                {ABOUT_CONTENT.heritage.highlights.map((h) => (
                  <div
                    key={h.title}
                    className="rounded-xl border border-white/10 bg-[#111] p-5"
                  >
                    <img
                      src={h.icon}
                      alt={h.title}
                      width={44}
                      height={44}
                      className="h-11 w-11 object-contain"
                    />
                    <h3 className="mt-3 text-base font-semibold text-[#F6A704]">
                      {h.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-neutral-300">
                      {h.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-7">
                <Link
                  href="/contact-us"
                  className="inline-block rounded-md bg-[#F6A704] px-6 py-3 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#ffd36b]"
                >
                  Book a Table
                </Link>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              {ABOUT_CONTENT.heritage.images.map((img, i) => (
                <div
                  key={img.src}
                  className={`overflow-hidden rounded-xl border border-white/10 ${
                    i === 0 ? "sm:col-span-2" : ""
                  }`}
                >
                  <img
                    {...getResponsiveImgProps(
                      img.src,
                      i === 0
                        ? "(max-width: 768px) 100vw, 50vw"
                        : "(max-width: 768px) 100vw, 25vw"
                    )}
                    alt={img.alt}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[16/10] h-full w-full object-cover"
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Tradition & Elegance + Stats */}
      <section className="border-y border-white/10 bg-[#080808] px-4 py-16 md:py-20">
        <div className="mx-auto max-w-[1140px]">
          <div className="mx-auto max-w-3xl text-center">
            <p className="text-[15px] font-semibold uppercase text-[#F6A704] md:text-[20px]">
              {ABOUT_CONTENT.tradition.eyebrow}
            </p>
            <h2 className="mt-2 text-[25px] font-semibold leading-[1.4] text-white md:text-[30px] md:leading-[48px]">
              {ABOUT_CONTENT.tradition.heading}
            </h2>
            <p className="mt-4 text-[16px] font-normal leading-relaxed text-white">
              {ABOUT_CONTENT.tradition.description}
            </p>
          </div>

          <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_CONTENT.stats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-[10px] border border-[#D1D1D1] bg-[#252525]/45 p-5 text-center transition hover:border-dotted hover:border-[#F6A704]"
              >
                <div className="text-[30px] font-bold text-[#F6A704]">
                  {stat.value}
                </div>
                <h3 className="mt-1 text-[17px] font-semibold uppercase text-[#E9E9E9]">
                  {stat.label}
                </h3>
                <p className="mt-2 text-[15px] font-normal leading-relaxed text-white">
                  {stat.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* What Makes Blu Ginger Special */}
      <section className="bg-black px-4 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1140px] items-center gap-10 md:grid-cols-2">
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <img
              {...getResponsiveImgProps(
                ABOUT_CONTENT.special.image,
                "(max-width: 768px) 100vw, 50vw"
              )}
              alt={ABOUT_CONTENT.special.imageAlt}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>
          <div>
            <p className="text-[15px] font-semibold uppercase text-[#F6A704] md:text-[20px]">
              {ABOUT_CONTENT.special.eyebrow}
            </p>
            <h2 className="mt-2 text-[25px] font-semibold leading-[1.4] text-white md:text-[30px] md:leading-[48px]">
              {ABOUT_CONTENT.special.heading}
            </h2>
            <p className="mt-4 text-[16px] font-normal leading-relaxed text-white">
              {ABOUT_CONTENT.special.description}
            </p>
            <div className="mt-7">
              <Link
                href="/our-menu"
                className="inline-block rounded-md bg-[#F6A704] px-6 py-3 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#ffd36b]"
              >
                View Diverse Menu
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Takeaway At Home */}
      <section className="border-t border-white/10 bg-[#080808] px-4 py-16 md:py-20">
        <div className="mx-auto grid max-w-[1140px] items-center gap-10 md:grid-cols-2">
          <div>
            <p className="text-[15px] font-semibold uppercase text-[#F6A704] md:text-[20px]">
              {ABOUT_CONTENT.takeaway.eyebrow}
            </p>
            <h2 className="mt-2 text-[25px] font-semibold leading-[1.4] text-white md:text-[30px] md:leading-[48px]">
              {ABOUT_CONTENT.takeaway.heading}
            </h2>
            <p className="mt-4 text-[16px] font-normal leading-relaxed text-white">
              {ABOUT_CONTENT.takeaway.description}
            </p>
            <div className="mt-7">
              <a
                href={TAKEAWAY_NEXTORDER_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-block rounded-md bg-[#C43A31] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:bg-[#a92f27]"
              >
                {ABOUT_CONTENT.takeaway.ctaLabel}
              </a>
            </div>
          </div>
          <div className="overflow-hidden rounded-2xl border border-white/10">
            <img
              {...getResponsiveImgProps(
                ABOUT_CONTENT.takeaway.image,
                "(max-width: 768px) 100vw, 50vw"
              )}
              alt={ABOUT_CONTENT.takeaway.imageAlt}
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section id="faqs" className="scroll-mt-24 border-t border-white/10 bg-black px-4 py-16 md:py-20">
        <div className="mx-auto max-w-[880px]">
          <div className="mb-10 text-center">
            <p className="text-[15px] font-semibold uppercase text-[#F6A704] md:text-[20px]">
              {ABOUT_CONTENT.faqHeading.eyebrow}
            </p>
            <h2 className="mt-2 text-[25px] font-semibold leading-[1.4] text-white md:text-[30px] md:leading-[48px]">
              {ABOUT_CONTENT.faqHeading.heading}
            </h2>
            <p className="mt-3 text-[16px] font-normal text-white">
              {ABOUT_CONTENT.faqHeading.subtitle}
            </p>
          </div>
          <FaqAccordion items={faqs} />
        </div>
      </section>
    </>
  );
}
