import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

// Mirrors the Nginx URL validation rules while bypassing Next.js internals,
// API routes, static/media folders (/media/, /uploads/, /assets/, /css/, /js/), and standard root files.
const VALID_REQUEST_URI_RE =
  /^\/(?:_next\/|api\/|media\/|uploads\/|assets\/|css\/|js\/|\.well-known\/|(?:favicon\.ico|favicon\.png|robots\.txt|sitemap\.xml|llms\.txt|llms\.text)(?:\?|$)|(?:[a-zA-Z0-9-]+(?:\/[a-zA-Z0-9-]+)*\/?)?(?:\?|$))/i;

const TRAILING_QUESTION_RE =
  /^\/(?!_next\/|api\/|media\/|uploads\/|assets\/|css\/|js\/|\.well-known\/).*\?$/;

const BAD_QUERY_CHARS_RE =
  /^\/(?!_next\/|api\/|media\/|uploads\/|assets\/|css\/|js\/|\.well-known\/)[^?]*\?.*([\x22\x27\x7b\x7d\[\]<>()*!$^|;:\x5c\x60?@#]|%22|%27|%7B|%7D|%3C|%3E|%28|%29|%2A|%21|%24|%5E|%7C|%3B|%3A|%5C|%60|%3F|%40|%23|%5B|%5D)/i;

// Permanent 301 redirects for legacy WordPress/PHP URLs, outdated PDFs, and retired /demo test page
const LEGACY_301_REDIRECTS: Record<string, string> = {
  "/contact": "/contact-us",
  "/about": "/about-us",
  "/home": "/",
  "/menu": "/our-menu",
  "/demo": "/our-menu",
  "/faq-blu-ginger-indian-restaurant-canberra": "/#faqs",
  "/media/2026/12/a-la-carte-12.pdf": "/dinner-a-la-carte",
  "/media/2026/12/lunch-19-1.pdf": "/lunch-specials",
  "/media/2026/12/wine-list-20-1.pdf": "/wine-cocktails-drinks",
  "/media/2026/12/dessert-21-1.pdf": "/desserts-coffee",
  "/blog/best-authentic-indian-dine-in-experience-in-canberra-cbd-for-families-and-professionals":
    "/blog",
  "/blog/delve-into-the-irresistible-world-of-biryani": "/blog",
  "/blog/best-indian-restaurant-in-canberra-why-canberra-locals-love-blu-ginger":
    "/blog",
  "/blog/irresistible-delight-of-butter-chicken-at-blu-ginger-indian-restaurant":
    "/blog",
  "/blog/exploring-the-irresistible-delight-of-chicken-tikka-masala-a-culinary-journey-through-spice-and-flavor":
    "/blog",
  "/best-indian-restaurant-in-canberra-why-canberra-locals-love-blu-ginger/blog/ref":
    "/blog",
  "/irresistible-delight-of-butter-chicken-at-blu-ginger-indian-restaurant/blog/ref":
    "/blog",
  "/public/irresistible-delight-of-butter-chicken-at-blu-ginger-indian-restaurant/blog/ref":
    "/blog",
};

function getRawRequestUri(request: NextRequest): string {
  const match = request.url.match(/^https?:\/\/[^/]+(.*)$/);
  if (match) {
    return match[1] || "/";
  }
  return `${request.nextUrl.pathname}${request.nextUrl.search}`;
}

function getExternalOrigin(request: NextRequest): {
  proto: string;
  host: string;
} {
  const forwardedHost = request.headers.get("x-forwarded-host")?.split(",")[0]?.trim();
  const host = forwardedHost || request.headers.get("host") || request.nextUrl.host;
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim();
  const proto = forwardedProto || request.nextUrl.protocol.replace(":", "") || "https";
  return { proto, host };
}

function isLocalHost(host: string): boolean {
  const hostname = host.split(":")[0]?.toLowerCase() || "";
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "[::1]" ||
    hostname === "::1"
  );
}

function isInvalidRequestUri(rawUri: string): boolean {
  if (!VALID_REQUEST_URI_RE.test(rawUri)) return true;
  if (TRAILING_QUESTION_RE.test(rawUri)) return true;
  if (BAD_QUERY_CHARS_RE.test(rawUri)) return true;
  return false;
}

export function proxy(request: NextRequest) {
  const rawUri = getRawRequestUri(request);
  const { proto, host } = getExternalOrigin(request);

  // Enforce HTTPS in production when a proxy explicitly forwards plain HTTP.
  const forwardedProto = request.headers.get("x-forwarded-proto")?.split(",")[0]?.trim().toLowerCase();
  if (forwardedProto === "http" && host && !isLocalHost(host)) {
    return NextResponse.redirect(`https://${host}${rawUri}`, {
      status: 301,
    });
  }

  // Handle permanent 301 redirects for legacy URLs, outdated PDFs, and retired /demo page
  const pathname = request.nextUrl.pathname;
  const normalizedPath =
    pathname.length > 1 ? pathname.replace(/\/+$/, "").toLowerCase() : pathname;
  const redirectTarget = LEGACY_301_REDIRECTS[normalizedPath];
  if (redirectTarget) {
    const base = host ? `${proto}://${host}` : request.nextUrl.origin;
    return NextResponse.redirect(`${base}${redirectTarget}`, {
      status: 301,
    });
  }

  // Canonical single-hop 301 removal of trailing slashes on non-root page URLs
  if (
    pathname.length > 1 &&
    pathname.endsWith("/") &&
    !pathname.startsWith("/_next/") &&
    !pathname.startsWith("/api/")
  ) {
    const base = host ? `${proto}://${host}` : request.nextUrl.origin;
    const trimmed = pathname.replace(/\/+$/, "");
    const search = request.nextUrl.search || "";
    return NextResponse.redirect(`${base}${trimmed}${search}`, {
      status: 301,
    });
  }

  // Redirect malformed paths, trailing "?", or special characters in query strings to /404.
  if (isInvalidRequestUri(rawUri)) {
    const targetUrl = host ? `${proto}://${host}/404` : new URL("/404", request.url);
    return NextResponse.redirect(targetUrl, {
      status: 302,
      headers: {
        "Cache-Control": "no-store",
      },
    });
  }

  const requestHeaders = new Headers(request.headers);
  requestHeaders.set("x-pathname", request.nextUrl.pathname);

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  });
}

export const config = {
  matcher: ["/((?!_next/static|_next/image|favicon.ico).*)"],
};
