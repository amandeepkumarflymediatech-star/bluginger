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
