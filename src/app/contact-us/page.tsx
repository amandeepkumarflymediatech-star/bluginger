import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { JsonLd } from "@/components/JsonLd";
import { ContactForm } from "@/components/ContactForm";
import { CONTACT_CONTENT } from "@/data/pages";
import { GOOGLE_MAPS_EMBED_URL, OPENING_HOURS, SITE_INFO } from "@/data/site";
import { getTurnstileConfig } from "@/lib/cms";
import { getResponsiveImgProps } from "@/lib/images";
import { buildDynamicPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildDynamicPageMetadata("/contact-us");
}

export default async function ContactUsPage() {
  const turnstile = await getTurnstileConfig();
  return (
    <>
      <JsonLd route="/contact-us" />

      {/* 1. Full-Width Hero Photo with Smooth Ken Burns Zoom */}
      <section className="bg-black px-[10px]">
        <div className="mx-auto max-w-[1350px]">
          <div className="overflow-hidden rounded-[10px]">
            <img
              {...getResponsiveImgProps(CONTACT_CONTENT.images[0].src, "100vw")}
              alt={CONTACT_CONTENT.images[0].alt}
              fetchPriority="high"
              decoding="async"
              className="animate-smooth-zoom h-[225px] w-full object-cover md:h-[800px]"
            />
          </div>
        </div>
      </section>

      {/* 2. Two-Column Info & Enquiry Form */}
      <section className="bg-black px-[10px] py-[50px] md:py-[100px]">
        <div className="mx-auto grid max-w-[1250px] grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-14">
          {/* Left Column: Photo + Visit Our Restaurant + Icon List */}
          <div className="flex flex-col">
            <div className="mb-6 w-full overflow-hidden rounded-[5px] md:w-[90.038%]">
              <img
                {...getResponsiveImgProps(
                  CONTACT_CONTENT.images[1].src,
                  "(max-width: 768px) 100vw, 45vw"
                )}
                alt={CONTACT_CONTENT.images[1].alt}
                loading="lazy"
                decoding="async"
                className="h-[150px] w-full object-cover object-center md:h-[220px]"
              />
            </div>

            <h1 className="mb-4 text-left font-[family-name:var(--font-dm-sans)] text-[24px] font-semibold text-white md:text-[28px]">
              Contact Blu Ginger Indian Restaurant Canberra
            </h1>

            <ul className="space-y-3 text-[15px] font-medium text-[#F3F3F3]">
              <li>
                <a
                  href="https://maps.app.goo.gl/dmnB7aQyXsgYNemN8"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-start gap-3 transition-colors hover:text-[#F6A704]"
                >
                  <MapPin className="mt-1 h-[14px] w-[14px] shrink-0 text-[#F6A704]" />
                  <span>{SITE_INFO.address}</span>
                </a>
              </li>

              <li className="flex items-start gap-3">
                <Clock className="mt-1 h-[14px] w-[14px] shrink-0 text-[#F6A704]" />
                <div className="w-full">
                  <div className="mb-1.5">
                    Trading Hours (7 Days):{" "}
                    <span className="text-[#F6A704]">
                      Lunch 12 PM to 3 PM (All Days)
                    </span>
                  </div>
                  <div className="space-y-1 text-[13.5px] font-normal text-neutral-200">
                    {OPENING_HOURS.map((row) => (
                      <div
                        key={row.day}
                        className="flex flex-wrap items-baseline justify-between gap-x-4 border-b border-white/5 pb-1 last:border-b-0"
                      >
                        <span className="font-medium text-white">
                          {row.day}
                          {row.holidayLabel && (
                            <span className="ml-1.5 text-xs text-[#F6A704]">
                              ({row.holidayLabel})
                            </span>
                          )}
                        </span>
                        <span className="text-right">
                          {row.hours}
                          {row.note && (
                            <span className="ml-1.5 text-[11px] italic text-neutral-400">
                              · {row.note}
                            </span>
                          )}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </li>

              <li>
                <a
                  href={SITE_INFO.phoneHref}
                  className="inline-flex items-start gap-3 transition-colors hover:text-[#F6A704]"
                >
                  <Phone className="mt-1 h-[14px] w-[14px] shrink-0 text-[#F6A704]" />
                  <span>Direct Line: {SITE_INFO.phone}</span>
                </a>
              </li>

              <li>
                <a
                  href={SITE_INFO.emailHref}
                  className="inline-flex items-start gap-3 transition-colors hover:text-[#F6A704]"
                >
                  <Mail className="mt-1 h-[14px] w-[14px] shrink-0 text-[#F6A704]" />
                  <span>Email: {SITE_INFO.email}</span>
                </a>
              </li>
            </ul>
          </div>

          {/* Right Column: Enquiry Form */}
          <div className="flex flex-col justify-center">
            <p className="font-[family-name:var(--font-dm-sans)] text-[15px] font-semibold uppercase text-[#F6A704] md:text-[17px]">
              {CONTACT_CONTENT.formEyebrow}
            </p>
            <h2 className="mt-1 font-[family-name:var(--font-dm-sans)] text-[20px] font-semibold text-white">
              {CONTACT_CONTENT.formHeading}
            </h2>
            <p className="mt-2 mb-6 font-[family-name:var(--font-dm-sans)] text-[16px] font-normal text-white">
              {CONTACT_CONTENT.formSubtitle}
            </p>
            <ContactForm
              turnstileSiteKey={turnstile.enabled ? turnstile.siteKey : ""}
            />
          </div>
        </div>
      </section>

      {/* 3. Full-Bleed Google Maps Embed */}
      <section className="w-full bg-black">
        <iframe
          src={GOOGLE_MAPS_EMBED_URL}
          title="Blu Ginger Indian Restaurant Canberra Map"
          width="100%"
          height="450"
          loading="lazy"
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
          className="block w-full border-0"
        />
      </section>
    </>
  );
}
