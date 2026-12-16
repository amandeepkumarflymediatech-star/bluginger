import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getSiteSettings, getTurnstileConfig, saveSiteSettings } from "@/lib/cms";
import { isMysqlConfigured } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const [settings, turnstile] = await Promise.all([
    getSiteSettings([
      "global_head_scripts",
      "global_footer_scripts",
      "robots_txt_allow",
      "robots_txt_disallow",
      "llms_txt",
    ]),
    getTurnstileConfig(),
  ]);

  return NextResponse.json({
    headerScripts: settings.global_head_scripts || "",
    footerScripts: settings.global_footer_scripts || "",
    robotsAllow: settings.robots_txt_allow || "/",
    robotsDisallow: settings.robots_txt_disallow || "/admin/\n/api/",
    llmsTxt: settings.llms_txt || "",
    turnstileEnabled: turnstile.enabled,
    turnstileSiteKey: turnstile.siteKey,
    turnstileSecretKey: turnstile.secretKey,
  });
}

export async function PUT(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  if (!isMysqlConfigured()) {
    return NextResponse.json({ error: "MySQL is not configured." }, { status: 503 });
  }

  try {
    const body = await request.json();
    const updates: Record<string, string> = {};

    if ("headerScripts" in body) updates.global_head_scripts = String(body.headerScripts ?? "");
    if ("footerScripts" in body) updates.global_footer_scripts = String(body.footerScripts ?? "");
    if ("robotsAllow" in body) updates.robots_txt_allow = String(body.robotsAllow ?? "/");
    if ("robotsDisallow" in body) updates.robots_txt_disallow = String(body.robotsDisallow ?? "");
    if ("llmsTxt" in body) updates.llms_txt = String(body.llmsTxt ?? "");
    if ("turnstileEnabled" in body) {
      updates.turnstile_enabled = body.turnstileEnabled ? "true" : "false";
    }
    if ("turnstileSiteKey" in body) {
      updates.turnstile_site_key = String(body.turnstileSiteKey ?? "").trim();
    }
    if ("turnstileSecretKey" in body) {
      updates.turnstile_secret_key = String(body.turnstileSecretKey ?? "").trim();
    }

    await saveSiteSettings(updates);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save settings" },
      { status: 500 }
    );
  }
}
