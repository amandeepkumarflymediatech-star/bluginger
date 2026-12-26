import { Clock, ExternalLink, MapPin, Phone } from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { JsonLd } from "@/components/JsonLd";
import { BOOKING_URL, OPENING_HOURS, SITE_INFO } from "@/data/site";
import { getTurnstileConfig } from "@/lib/cms";
import { getResponsiveImgProps } from "@/lib/images";
import { buildDynamicPageMetadata } from "@/lib/seo";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  return buildDynamicPageMetadata("/book-a-table");
}

export default async function BookATablePage() {
  const turnstile = await getTurnstileConfig();
  return (
    <>
      <JsonLd route="/book-a-table" />

      <section className="border-b border-white/10 bg-gradient-to-b from-[#111] to-black px-4 py-16 text-center md:py-20">
        <div className="mx-auto max-w-[900px]">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#F6A704]">
            {SITE_INFO.name}
          </p>
          <h1 className="mt-3 text-[28px] font-semibold text-white md:text-[34px]">
            Book a Table
          </h1>
          <p className="mt-4 text-sm text-neutral-300 md:text-base">
            Request an indoor or patio table in Canberra City. Our team confirms
            requests by email and phone, or use Now Book It below for instant
            live seating confirmation.
          </p>
        </div>
      </section>

      <section className="bg-black px-4 py-14">
        <div className="mx-auto grid max-w-[1140px] gap-8 lg:grid-cols-12">
          <div className="space-y-6 lg:col-span-5">
            <div className="overflow-hidden rounded-2xl border border-white/10">
              <img
                {...getResponsiveImgProps(
                  "/media/2026/12/IMG_9273-scaled-e1796641640140.webp",
                  "(max-width: 1024px) 100vw, 42vw"
                )}
                alt="Blu Ginger Canberra dining table"
                decoding="async"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#111] p-6 space-y-4 text-sm text-neutral-200">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#F6A704]" />
                <span>{SITE_INFO.address}</span>
              </div>
              <div className="flex items-start gap-3">
                <Clock className="mt-0.5 h-5 w-5 shrink-0 text-[#F6A704]" />
                <div className="w-full space-y-1 text-xs">
                  <div className="font-semibold text-white">
                    Trading Hours (7 Days) ·{" "}
                    <span className="text-[#F6A704]">
                      Lunch 12 PM to 3 PM All Days
                    </span>
                  </div>
                  {OPENING_HOURS.map((row) => (
                    <div
                      key={row.day}
                      className="flex flex-wrap items-baseline justify-between gap-2 text-neutral-300"
                    >
                      <span>
                        {row.day}
                        {row.holidayLabel && (
                          <span className="ml-1 text-[#F6A704]">
                            ({row.holidayLabel})
                          </span>
                        )}
                      </span>
                      <span className="text-right">
                        {row.hours}
                        {row.note && (
                          <span className="ml-1 italic text-neutral-400">
                            · {row.note}
                          </span>
                        )}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-5 w-5 shrink-0 text-[#F6A704]" />
                <a href={SITE_INFO.phoneHref} className="hover:text-[#F6A704]">
                  {SITE_INFO.phone}
                </a>
              </div>

              <div className="border-t border-white/10 pt-4">
                <p className="mb-3 text-xs text-neutral-400">
                  Prefer instant online seating via Now Book It?
                </p>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#F6A704]/40 px-4 py-2 text-xs font-semibold text-[#F6A704] transition hover:bg-[#F6A704] hover:text-black"
                >
                  Open Now Book It Widget
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="rounded-2xl border border-white/10 bg-[#111] p-6 md:p-8 lg:col-span-7">
            <h2 className="text-2xl font-semibold text-white">
              Reservation Request Details
            </h2>
            <p className="mt-2 text-sm text-neutral-400">
              Submit your booking request below — we will email an acknowledgement
              right away and confirm table availability with you shortly.
            </p>
            <div className="mt-6">
              <BookingForm
                turnstileSiteKey={turnstile.enabled ? turnstile.siteKey : ""}
              />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
