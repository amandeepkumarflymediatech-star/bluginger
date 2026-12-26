import Link from "next/link";
import { JsonLd } from "@/components/JsonLd";
import { FaqAccordion } from "@/components/FaqAccordion";
import { HeroMedia } from "@/components/HeroMedia";
import { RevealOnScroll } from "@/components/RevealOnScroll";
import { HOME_CONTENT } from "@/data/pages";
import { SITE_INFO } from "@/data/site";
import { getFaqsForRoute } from "@/lib/cms";
import { getResponsiveImgProps } from "@/lib/images";
import { buildDynamicPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildDynamicPageMetadata("/");
}

export default async function HomePage() {
  const faqs = await getFaqsForRoute("/");

  const tickerSegment = (
    <div className="flex items-center gap-7 whitespace-nowrap pr-7 text-[14px] tracking-[0.04em]">
      <span>
        <strong className="text-[#F6A704]">VISIT US :</strong>{" "}
        <span className="text-white">{SITE_INFO.address}</span>
      </span>
      <span className="text-white">•</span>
      <span>
        <strong className="text-[#F6A704]">WE ARE OPEN :</strong>{" "}
        <span className="text-white">{SITE_INFO.hours}</span>
      </span>
      <span className="text-white">•</span>
    </div>
  );

  return (
    <>
      <JsonLd route="/" />

      {/* 1. Hero Media Section (still poster on phones, lighter video on desktop) */}
      <section className="bg-black px-[10px] pt-[15px] md:pt-[30px]">
        <HeroMedia
          videoSrc={HOME_CONTENT.heroVideo}
          posterSrc={HOME_CONTENT.heroPoster}
          posterAlt="Blu Ginger Indian Restaurant in Canberra"
        />
      </section>

      {/* 2. Scrolling Ticker */}
      <section className="bg-black py-[20px]">
        <div className="w-full overflow-hidden bg-[#141414] py-3 text-white">
          <div className="animate-marquee" style={{ animationDuration: "24s" }}>
            {tickerSegment}
            {tickerSegment}
            {tickerSegment}
            {tickerSegment}
          </div>
        </div>
      </section>

      {/* 3. Our Story Section */}
      <section className="bg-black px-[10px] pb-[40px] pt-[20px] md:pt-[30px]">
        <div className="mx-auto max-w-[1100px] text-center">
          <p className="pt-[10px] text-[15px] font-semibold uppercase text-[#F6A704] md:pt-[50px] md:text-[20px]">
            {HOME_CONTENT.story.eyebrow}
          </p>
          <h1 className="mx-auto mt-2 max-w-4xl text-[25px] font-semibold leading-[1.4] text-white md:text-[30px] md:leading-[48px]">
            An Authentic Indian Legacy in Canberra with{" "}
            <span className="text-[#F6A704]">Tandoori Grills</span>,{" "}
            <br className="hidden md:inline" /> Aromatic Curries &amp;{" "}
            <span className="text-[#F6A704]">Fine Hospitality</span>
          </h1>

          <div className="mx-auto mt-5 max-w-[1000px] space-y-4 px-[10px] text-center text-[16px] font-normal leading-relaxed text-white">
            {HOME_CONTENT.story.paragraphs.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>

          <div className="mt-7">
            <Link
              href={HOME_CONTENT.story.ctaHref}
              className="inline-block rounded-[3px] border-2 border-[#F6A704] bg-black px-7 py-2.5 text-[15px] font-medium text-white transition hover:bg-[#F6A704] hover:text-black"
            >
              {HOME_CONTENT.story.ctaLabel}
            </Link>
          </div>
        </div>
      </section>

      {/* 4. Three Story Images with Scroll Animations + White Glass Shine */}
      <section className="bg-black px-[10px] pb-[50px]">
        <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-5 md:grid-cols-3">
          {/* Image 1: fadeInUp + image-glass */}
          <RevealOnScroll animation="fadeInUp">
            <div className="image-glass rounded-[4px] bg-[#111]">
              <img
                {...getResponsiveImgProps(
                  HOME_CONTENT.story.images[0].src,
                  "(max-width: 768px) 100vw, 33vw"
                )}
                alt={HOME_CONTENT.story.images[0].alt}
                loading="lazy"
                decoding="async"
                className="h-[240px] w-full object-cover object-center md:h-[435px]"
              />
            </div>
          </RevealOnScroll>

          {/* Image 2: image-glass */}
          <div className="image-glass rounded-[4px] bg-[#111]">
            <img
              {...getResponsiveImgProps(
                HOME_CONTENT.story.images[1].src,
                "(max-width: 768px) 100vw, 33vw"
              )}
              alt={HOME_CONTENT.story.images[1].alt}
              loading="lazy"
              decoding="async"
              className="h-[345px] w-full object-cover object-top md:h-[435px]"
            />
          </div>

          {/* Image 3: slideInUp + image-glass */}
          <RevealOnScroll animation="slideInUp">
            <div className="image-glass rounded-[4px] bg-[#111]">
              <img
                {...getResponsiveImgProps(
                  HOME_CONTENT.story.images[2].src,
                  "(max-width: 768px) 100vw, 33vw"
                )}
                alt={HOME_CONTENT.story.images[2].alt}
                loading="lazy"
                decoding="async"
                className="h-[381px] w-full object-cover object-center md:h-[435px]"
              />
            </div>
          </RevealOnScroll>
        </div>
      </section>

      {/* 5. Our Menu Showcase (slideInLeft + slideInRight) */}
      <section className="overflow-hidden bg-black px-[10px] py-[50px] md:pb-[80px] md:pt-[100px]">
        <div className="mx-auto grid max-w-[1250px] grid-cols-1 items-center gap-8 md:grid-cols-12">
          <RevealOnScroll
            animation="slideInLeft"
            className="md:col-span-7"
          >
            <div className="rounded-[10px] border border-[#F6A704] bg-black px-[25px] pb-[25px] pt-[25px] md:pb-[25px] md:pt-0">
              <p className="pt-[5px] text-[15px] font-semibold uppercase text-[#F6A704] md:pt-[50px] md:text-[20px]">
                {HOME_CONTENT.menuShowcase.eyebrow}
              </p>
              <h2 className="mt-2 text-[25px] font-semibold leading-[1.4] text-white md:text-[30px] md:leading-[48px]">
                {HOME_CONTENT.menuShowcase.heading}
              </h2>
              <div className="mt-4 space-y-4 text-left text-[16px] font-normal leading-relaxed text-white">
                {HOME_CONTENT.menuShowcase.paragraphs.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={HOME_CONTENT.menuShowcase.ctaHref}
                  className="inline-block rounded-[3px] border-2 border-[#F6A704] bg-black px-6 py-2.5 text-[15px] font-medium text-white transition hover:bg-[#F6A704] hover:text-black"
                >
                  {HOME_CONTENT.menuShowcase.ctaLabel}
                </Link>
              </div>
            </div>
          </RevealOnScroll>

          <RevealOnScroll
            animation="slideInRight"
            className="md:col-span-5"
          >
            <Link
              href="/our-menu"
              aria-label="Scan or click to view Blu Ginger Menu"
              className="block overflow-hidden rounded-[10px]"
            >
              <img
                {...getResponsiveImgProps(
                  HOME_CONTENT.menuShowcase.image,
                  "(max-width: 768px) 100vw, 42vw"
                )}
                alt={HOME_CONTENT.menuShowcase.imageAlt}
                loading="lazy"
                decoding="async"
                className="h-[460px] w-full rounded-[10px] object-contain transition-transform duration-300 hover:scale-[1.01] md:h-[750px] md:object-fill"
              />
            </Link>
          </RevealOnScroll>
        </div>
      </section>

      {/* 6. Canberra Corporate & Event Catering */}
      <section className="relative overflow-hidden bg-black px-[10px] py-[50px]">
        <img
          {...getResponsiveImgProps(
            HOME_CONTENT.catering.backgroundImage,
            "100vw"
          )}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
          className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-28"
        />
        <div className="absolute inset-0 bg-[#020202]/72" />

        <div className="relative mx-auto max-w-[900px] px-[10px] py-4 text-center">
          <p className="pt-[5px] text-[15px] font-semibold uppercase text-[#F6A704] md:pt-[50px] md:text-[20px]">
            {HOME_CONTENT.catering.eyebrow}
          </p>
          <h2 className="mt-2 text-[25px] font-semibold leading-[1.4] text-white md:text-[30px] md:leading-[48px]">
            {HOME_CONTENT.catering.heading}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-[16px] font-normal leading-relaxed text-white">
            {HOME_CONTENT.catering.description}
          </p>
          <div className="mt-7 pb-4">
            <Link
              href={HOME_CONTENT.catering.ctaHref}
              className="inline-block rounded-[3px] border-2 border-[#F6A704] bg-white px-7 py-2.5 text-[15px] font-medium text-black transition hover:bg-[#F6A704] hover:text-black"
            >
              {HOME_CONTENT.catering.ctaLabel}
            </Link>
          </div>
        </div>
      </section>

      {/* 7. Frequently Asked Questions */}
      <section id="faqs" className="scroll-mt-24 bg-black px-[10px] pb-[30px] pt-[50px] md:pt-[80px]">
        <div className="mx-auto max-w-[1250px]">
          <div className="mb-8 text-center">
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
          <div className="mx-auto max-w-[1000px]">
            <FaqAccordion items={faqs} />
          </div>
        </div>
      </section>

      {/* 8. Bottom Feature Image Banner (lazy-loaded responsive WebP) */}
      <section className="bg-black px-[10px] pt-[30px]">
        <div className="mx-auto max-w-[1350px] overflow-hidden rounded-[10px]">
          <img
            {...getResponsiveImgProps(
              "/media/2026/12/IMG_9371-scaled.webp",
              "(max-width: 768px) 100vw, 1350px"
            )}
            alt="Blu Ginger Canberra Indian dishes"
            loading="lazy"
            decoding="async"
            className="h-[250px] w-full object-cover object-top md:h-[650px]"
          />
        </div>
      </section>
    </>
  );
}
