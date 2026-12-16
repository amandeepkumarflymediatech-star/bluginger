import Link from "next/link";
import { MapPin, Phone, Clock } from "lucide-react";
import { FOOTER_NAV, ORDER_ONLINE_URL, SITE_INFO } from "@/data/site";

function SocialIcon({ name }: { name: string }) {
  switch (name) {
    case "Facebook":
      return (
        <svg viewBox="0 0 512 512" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M504 256C504 119 393 8 256 8S8 119 8 256c0 123.78 90.69 226.38 209.25 245V327.69h-63V256h63v-54.64c0-62.15 37-96.48 93.67-96.48 27.14 0 55.52 4.84 55.52 4.84v61h-31.28c-30.8 0-40.41 19.12-40.41 38.73V256h68.78l-11 71.69h-57.78V501C413.31 482.38 504 379.78 504 256z" />
        </svg>
      );
    case "Instagram":
      return (
        <svg viewBox="0 0 448 512" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M224.1 141c-63.6 0-114.9 51.3-114.9 114.9s51.3 114.9 114.9 114.9S339 319.5 339 255.9 287.7 141 224.1 141zm0 189.6c-41.1 0-74.7-33.5-74.7-74.7s33.5-74.7 74.7-74.7 74.7 33.5 74.7 74.7-33.6 74.7-74.7 74.7zm146.4-194.3c0 14.9-12 26.8-26.8 26.8-14.9 0-26.8-12-26.8-26.8s12-26.8 26.8-26.8 26.8 12 26.8 26.8zm76.1 27.2c-1.7-35.9-9.9-67.7-36.2-93.9-26.2-26.2-58-34.4-93.9-36.2-37-2.1-147.9-2.1-184.9 0-35.8 1.7-67.6 9.9-93.9 36.1s-34.4 58-36.2 93.9c-2.1 37-2.1 147.9 0 184.9 1.7 35.9 9.9 67.7 36.2 93.9s58 34.4 93.9 36.2c37 2.1 147.9 2.1 184.9 0 35.9-1.7 67.7-9.9 93.9-36.2 26.2-26.2 34.4-58 36.2-93.9 2.1-37 2.1-147.8 0-184.8zM398.8 388c-7.8 19.6-22.9 34.7-42.6 42.6-29.5 11.7-99.5 9-132.1 9s-102.7 2.6-132.1-9c-19.6-7.8-34.7-22.9-42.6-42.6-11.7-29.5-9-99.5-9-132.1s-2.6-102.7 9-132.1c7.8-19.6 22.9-34.7 42.6-42.6 29.5-11.7 99.5-9 132.1-9s102.7-2.6 132.1 9c19.6 7.8 34.7 22.9 42.6 42.6 11.7 29.5 9 99.5 9 132.1s2.7 102.7-9 132.1z" />
        </svg>
      );
    case "TikTok":
      return (
        <svg viewBox="0 0 32 32" className="h-5 w-5 fill-current" aria-hidden="true">
          <path d="M16.656 1.029c1.637-0.025 3.262-0.012 4.886-0.025 0.054 2.031 0.878 3.859 2.189 5.213l-0.002-0.002c1.411 1.271 3.247 2.095 5.271 2.235l0.028 0.002v5.036c-1.912-0.048-3.71-0.489-5.331-1.247l0.082 0.034c-0.784-0.377-1.447-0.764-2.077-1.196l0.052 0.034c-0.012 3.649 0.012 7.298-0.025 10.934-0.103 1.853-0.719 3.543-1.707 4.954l0.020-0.031c-1.652 2.366-4.328 3.919-7.371 4.011l-0.014 0c-0.123 0.006-0.268 0.009-0.414 0.009-1.73 0-3.347-0.482-4.725-1.319l0.040 0.023c-2.508-1.509-4.238-4.091-4.558-7.094l-0.004-0.041c-0.025-0.625-0.037-1.25-0.012-1.862 0.49-4.779 4.494-8.476 9.361-8.476 0.547 0 1.083 0.047 1.604 0.136l-0.056-0.008c0.025 1.849-0.050 3.699-0.050 5.548-0.423-0.153-0.911-0.242-1.42-0.242-1.868 0-3.457 1.194-4.045 2.861l-0.009 0.030c-0.133 0.427-0.21 0.918-0.21 1.426 0 0.206 0.013 0.41 0.037 0.61l-0.002-0.024c0.332 2.046 2.086 3.59 4.201 3.59 0.061 0 0.121-0.001 0.181-0.004l-0.009 0c1.463-0.044 2.733-0.831 3.451-1.994l0.010-0.018c0.267-0.372 0.45-0.822 0.511-1.311l0.001-0.014c0.125-2.237 0.075-4.461 0.087-6.698 0.012-5.036-0.012-10.060 0.025-15.083z" />
        </svg>
      );
    default:
      return <MapPin className="h-5 w-5" aria-hidden="true" />;
  }
}

export function SiteFooter() {
  return (
    <>
      <footer className="border-t border-white/10 bg-black px-4 py-16 text-center">
        <div className="mx-auto flex max-w-[1140px] flex-col items-center gap-7">
          {/* Quick Info Row */}
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-xs text-neutral-400">
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-3.5 w-3.5 text-[#F6A704]" />
              {SITE_INFO.address}
            </span>
            <a
              href={SITE_INFO.phoneHref}
              className="inline-flex items-center gap-1.5 transition hover:text-[#F6A704]"
            >
              <Phone className="h-3.5 w-3.5 text-[#F6A704]" />
              {SITE_INFO.phone}
            </a>
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5 text-[#F6A704]" />
              {SITE_INFO.hours}
            </span>
          </div>

          {/* Social Icons */}
          <div className="flex items-center justify-center gap-3">
            {SITE_INFO.socials.map((s) => (
              <a
                key={s.name}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.name}
                className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/15 bg-black text-white transition hover:border-[#F6A704] hover:text-[#F6A704]"
              >
                <SocialIcon name={s.name} />
              </a>
            ))}
          </div>

          {/* Primary Footer Links */}
          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm font-semibold text-white"
          >
            {FOOTER_NAV.map((item) =>
              item.external ? (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-[#F6A704]"
                >
                  {item.label}
                </a>
              ) : (
                <Link
                  key={item.href}
                  href={item.href}
                  className="transition hover:text-[#F6A704]"
                >
                  {item.label}
                </Link>
              )
            )}
            <Link href="/gallery" className="transition hover:text-[#F6A704]">
              Gallery
            </Link>
            <Link
              href="/sister-concerns"
              className="transition hover:text-[#F6A704]"
            >
              Sister Concerns
            </Link>
            <Link href="/admin" className="transition hover:text-[#F6A704]">
              Admin
            </Link>
          </nav>

          {/* Copyright */}
          <p className="text-sm text-neutral-400">
            © 2026 <strong className="text-white">{SITE_INFO.name}</strong>. All
            Rights Reserved. &nbsp;|&nbsp; Designed &amp; Developed by{" "}
            <a
              href="https://flymediatech.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#F6A704] hover:underline"
            >
              Flymedia Technology
            </a>
          </p>
        </div>
      </footer>

      {/* Floating Order Online Badge (from original footer) */}
      <a
        href={ORDER_ONLINE_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Order Online from Blu Ginger"
        className="fixed bottom-4 right-4 z-40 block w-36 drop-shadow-2xl transition-transform hover:scale-105 sm:w-44"
      >
        <img
          src={SITE_INFO.floatingOrderBadge}
          alt="Order Online"
          width={1600}
          height={555}
          className="h-auto w-full object-contain"
        />
      </a>
    </>
  );
}
