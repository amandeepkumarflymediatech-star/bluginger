import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import { getGlobalScripts, saveGlobalScripts } from "@/lib/cms";
import { isMysqlConfigured } from "@/lib/db";

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const scripts = await getGlobalScripts();
  return NextResponse.json(scripts);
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
    const headerScripts = String(body?.headerScripts ?? "");
    const footerScripts = String(body?.footerScripts ?? "");
    await saveGlobalScripts(headerScripts, footerScripts);
    return NextResponse.json({ ok: true });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Failed to save scripts" },
      { status: 500 }
    );
  }
}
