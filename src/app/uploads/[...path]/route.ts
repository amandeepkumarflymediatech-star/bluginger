import fs from "node:fs/promises";
import { NextResponse } from "next/server";
import { resolveSafeUploadFile } from "@/lib/uploads";

export const dynamic = "force-dynamic";

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ path: string[] }> }
) {
  const { path: segments } = await params;
  const found = await resolveSafeUploadFile(segments);
  if (!found) {
    return NextResponse.json(
      { error: "File not found" },
      { status: 404, headers: { "Cache-Control": "no-store" } }
    );
  }

  const buf = await fs.readFile(found.filePath);
  const headers: Record<string, string> = {
    "Content-Type": found.contentType,
    "Content-Length": String(buf.length),
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "public, max-age=31536000, immutable",
  };

  if (found.ext === ".svg") {
    headers["Content-Security-Policy"] = "sandbox";
  }

  return new NextResponse(buf, { status: 200, headers });
}
