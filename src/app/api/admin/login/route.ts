import { NextResponse } from "next/server";
import {
  ADMIN_COOKIE_NAME,
  createSessionToken,
  verifyAdminCredentials,
} from "@/lib/auth";

interface AttemptRecord {
  count: number;
  resetAt: number;
}

declare global {
  var __bluGingerLoginAttempts: Map<string, AttemptRecord> | undefined;
}

const MAX_ATTEMPTS = 5;
const WINDOW_MS = 15 * 60 * 1000;

function getAttemptStore(): Map<string, AttemptRecord> {
  if (!global.__bluGingerLoginAttempts) {
    global.__bluGingerLoginAttempts = new Map();
  }
  return global.__bluGingerLoginAttempts;
}

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const password = typeof body?.password === "string" ? body.password : "";

    const store = getAttemptStore();
    const key = `${getClientIp(request)}::${email.toLowerCase() || "*"}`;
    const now = Date.now();
    const existing = store.get(key);

    if (existing && now < existing.resetAt && existing.count >= MAX_ATTEMPTS) {
      const retrySeconds = Math.ceil((existing.resetAt - now) / 1000);
      const retryMinutes = Math.ceil(retrySeconds / 60);
      return NextResponse.json(
        {
          error: `Too many failed login attempts. Try again in ${retryMinutes} minute${retryMinutes === 1 ? "" : "s"}.`,
        },
        {
          status: 429,
          headers: { "Retry-After": String(retrySeconds) },
        }
      );
    }

    if (existing && now >= existing.resetAt) {
      store.delete(key);
    }

    if (!verifyAdminCredentials(email, password)) {
      const current = store.get(key);
      const nextCount = current && now < current.resetAt ? current.count + 1 : 1;
      const resetAt = current && now < current.resetAt ? current.resetAt : now + WINDOW_MS;
      store.set(key, { count: nextCount, resetAt });
      const remaining = Math.max(0, MAX_ATTEMPTS - nextCount);

      return NextResponse.json(
        {
          error:
            remaining > 0
              ? `Invalid email or password. (${remaining} attempt${remaining === 1 ? "" : "s"} remaining)`
              : "Too many failed login attempts. Account sign-in temporarily locked for 15 minutes.",
        },
        { status: remaining > 0 ? 401 : 429 }
      );
    }

    store.delete(key);

    const token = createSessionToken(email);
    const isHttps =
      request.headers.get("x-forwarded-proto") === "https" ||
      request.url.startsWith("https://");

    const res = NextResponse.json({ ok: true, email });
    res.cookies.set(ADMIN_COOKIE_NAME, token, {
      httpOnly: true,
      sameSite: "lax",
      secure: isHttps,
      path: "/",
      maxAge: 60 * 60 * 24 * 7,
    });
    return res;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }
}
