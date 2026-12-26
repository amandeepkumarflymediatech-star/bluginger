"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronDown, Menu, X } from "lucide-react";
import {
  HEADER_NAV,
  ORDER_ONLINE_URL,
  SITE_INFO,
} from "@/data/site";

export function SiteHeader() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileMenuExpanded, setMobileMenuExpanded] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(href + "/");
  };

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-4 px-4 py-4 md:px-6">
        {/* Brand Logo */}
        <Link href="/" className="shrink-0" aria-label={SITE_INFO.name}>
          <img
            src={SITE_INFO.logo}
            alt={SITE_INFO.name}
            width={262}
            height={43}
            decoding="sync"
            fetchPriority="high"
            className="h-9 w-auto object-contain sm:h-10"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-6 lg:flex">
          {HEADER_NAV.map((item) => {
            if (item.children) {
              const menuActive =
                isActive(item.href) ||
                item.children.some((c) => isActive(c.href));
              return (
                <div key={item.label} className="group relative py-2">
                  <Link
                    href={item.href}
                    className={`inline-flex items-center gap-1 text-sm font-semibold transition-colors ${
                      menuActive
                        ? "text-[#F6A704]"
                        : "text-white/90 hover:text-[#F6A704]"
                    }`}
                  >
                    {item.label}
                    <ChevronDown className="h-3.5 w-3.5 transition-transform group-hover:rotate-180" />
                  </Link>

                  <div className="invisible absolute left-1/2 top-full z-50 w-60 -translate-x-1/2 pt-2 opacity-0 transition-all duration-150 group-hover:visible group-hover:opacity-100">
                    <div className="overflow-hidden rounded-lg border border-[#F6A704]/30 bg-[#0d0d0d] py-1.5 shadow-2xl">
                      {item.children.map((sub) => (
                        <Link
                          key={sub.href}
                          href={sub.href}
                          className={`block px-4 py-2.5 text-sm font-medium transition-colors ${
                            isActive(sub.href)
                              ? "bg-[#F6A704]/15 text-[#F6A704]"
                              : "text-neutral-200 hover:bg-white/5 hover:text-[#F6A704]"
                          }`}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              );
            }

            if (item.external) {
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm font-semibold text-white/90 transition-colors hover:text-[#F6A704]"
                >
                  {item.label}
                </a>
              );
            }

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-semibold transition-colors ${
                  isActive(item.href)
                    ? "text-[#F6A704]"
                    : "text-white/90 hover:text-[#F6A704]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href={ORDER_ONLINE_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="rounded-lg border border-transparent bg-[#F6A704] px-6 py-3 text-[15px] font-semibold text-black shadow-md transition hover:border-[#ffd36b] hover:shadow-[0_6px_25px_rgba(246,167,4,0.5)]"
          >
            Order Online
          </a>
          <Link
            href="/book-a-table"
            className="rounded-lg border border-[#C43A31] bg-[#C43A31] px-6 py-3 text-[15px] font-semibold text-white shadow-md transition hover:border-[#e47b73] hover:shadow-[0_6px_25px_rgba(196,58,49,0.45)]"
          >
            Book a Table
          </Link>
        </div>

        {/* Mobile Toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label="Toggle Menu"
          aria-expanded={mobileOpen}
          className="inline-flex items-center justify-center rounded-md border border-white/15 p-2 text-white transition hover:border-[#F6A704] hover:text-[#F6A704] lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#0a0a0a] px-4 pb-6 pt-3 lg:hidden">
          <nav aria-label="Mobile navigation" className="flex flex-col space-y-1">
            {HEADER_NAV.map((item) => {
              if (item.children) {
                return (
                  <div key={item.label} className="border-b border-white/5 pb-1">
                    <div className="flex items-center justify-between">
                      <Link
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className={`py-2.5 text-sm font-semibold ${
                          isActive(item.href) ? "text-[#F6A704]" : "text-white"
                        }`}
                      >
                        {item.label}
                      </Link>
                      <button
                        type="button"
                        onClick={() => setMobileMenuExpanded((v) => !v)}
                        aria-label="Expand menu categories"
                        className="p-2 text-neutral-400 hover:text-[#F6A704]"
                      >
                        <ChevronDown
                          className={`h-4 w-4 transition-transform ${
                            mobileMenuExpanded ? "rotate-180" : ""
                          }`}
                        />
                      </button>
                    </div>
                    {mobileMenuExpanded && (
                      <div className="mb-2 ml-3 flex flex-col space-y-1 border-l border-[#F6A704]/30 pl-3">
                        {item.children.map((sub) => (
                          <Link
                            key={sub.href}
                            href={sub.href}
                            onClick={() => setMobileOpen(false)}
                            className={`py-1.5 text-sm ${
                              isActive(sub.href)
                                ? "font-semibold text-[#F6A704]"
                                : "text-neutral-300"
                            }`}
                          >
                            {sub.label}
                          </Link>
                        ))}
                      </div>
                    )}
                  </div>
                );
              }

              if (item.external) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="border-b border-white/5 py-2.5 text-sm font-semibold text-white"
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`border-b border-white/5 py-2.5 text-sm font-semibold ${
                    isActive(item.href) ? "text-[#F6A704]" : "text-white"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          <div className="mt-4 grid grid-cols-2 gap-3">
            <a
              href={ORDER_ONLINE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-[#F6A704] px-3 py-2.5 text-center text-sm font-semibold text-black"
            >
              Order Online
            </a>
            <Link
              href="/book-a-table"
              onClick={() => setMobileOpen(false)}
              className="rounded-lg bg-[#C43A31] px-3 py-2.5 text-center text-sm font-semibold text-white"
            >
              Book a Table
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
