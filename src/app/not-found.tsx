import Link from "next/link";
import { CalendarCheck, Home, Phone, UtensilsCrossed } from "lucide-react";
import { SITE_INFO } from "@/data/site";

export default function NotFound() {
  return (
    <section className="relative overflow-hidden bg-black px-4 py-20 md:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(246,167,4,0.12),transparent_55%)]"
      />

      <div className="relative mx-auto max-w-[780px] rounded-2xl border border-white/10 bg-[#111] p-8 text-center shadow-2xl md:p-14">
        <p className="text-xs font-semibold uppercase tracking-[0.28em] text-[#F6A704]">
          Error 404
        </p>

        <h1 className="mt-3 font-[family-name:var(--font-roboto-slab)] text-5xl font-bold tracking-tight text-white md:text-6xl">
          Page Not Found
        </h1>

        <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-neutral-300 md:text-base">
          Sorry, the page or URL you requested could not be found or is no
          longer available. Explore our menus or return to the Blu Ginger
          homepage below.
        </p>

        <div className="mt-9 flex flex-wrap items-center justify-center gap-3.5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-md bg-[#F6A704] px-6 py-3 text-xs font-bold uppercase tracking-wider text-black transition hover:bg-[#ffd36b]"
          >
            <Home className="h-4 w-4" />
            Back to Home
          </Link>

          <Link
            href="/our-menu"
            className="inline-flex items-center gap-2 rounded-md border border-[#F6A704]/50 bg-black px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#F6A704] transition hover:border-[#F6A704] hover:bg-[#F6A704]/10"
          >
            <UtensilsCrossed className="h-4 w-4" />
            Our Menu
          </Link>

          <Link
            href="/book-a-table"
            className="inline-flex items-center gap-2 rounded-md border border-white/15 bg-black px-6 py-3 text-xs font-bold uppercase tracking-wider text-white transition hover:border-[#F6A704] hover:text-[#F6A704]"
          >
            <CalendarCheck className="h-4 w-4" />
            Book a Table
          </Link>
        </div>

        <div className="mt-10 border-t border-white/10 pt-6 text-xs text-neutral-400">
          Need assistance? Call us on{" "}
          <a
            href={SITE_INFO.phoneHref}
            className="inline-flex items-center gap-1 font-semibold text-[#F6A704] hover:underline"
          >
            <Phone className="h-3.5 w-3.5" />
            {SITE_INFO.phone}
          </a>{" "}
          or{" "}
          <Link href="/contact-us" className="font-semibold text-[#F6A704] hover:underline">
            contact our team
          </Link>
          .
        </div>
      </div>
    </section>
  );
}
