import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";

const ALLOWED_EXT: Record<string, string> = {
  "image/webp": ".webp",
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/png": ".png",
  "image/gif": ".gif",
  "image/svg+xml": ".svg",
};

const MAX_BYTES = 10 * 1024 * 1024;

async function listImagesInDir(dirAbs: string, urlPrefix: string): Promise<string[]> {
  const out: string[] = [];
  try {
    const entries = await fs.readdir(dirAbs, { withFileTypes: true });
    for (const e of entries) {
      const full = path.join(dirAbs, e.name);
      const url = `${urlPrefix}/${e.name}`;
      if (e.isDirectory()) {
        out.push(...(await listImagesInDir(full, url)));
      } else if (/\.(webp|jpe?g|png|gif|svg)$/i.test(e.name) && !/-\d+x\d+\./i.test(e.name)) {
        out.push(url);
      }
    }
  } catch {}
  return out;
}

export async function GET() {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const publicDir = path.join(process.cwd(), "public");
  const [uploaded, media] = await Promise.all([
    listImagesInDir(path.join(publicDir, "uploads"), "/uploads"),
    listImagesInDir(path.join(publicDir, "media"), "/media"),
  ]);

  return NextResponse.json({ images: [...uploaded.reverse(), ...media] });
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get("file");

    if (!(file instanceof File)) {
      return NextResponse.json({ error: "No image file provided." }, { status: 400 });
    }

    const ext = ALLOWED_EXT[file.type];
    if (!ext) {
      return NextResponse.json(
        { error: "Unsupported image format. Use WebP, JPG, PNG, GIF, or SVG." },
        { status: 400 }
      );
    }

    if (file.size > MAX_BYTES) {
      return NextResponse.json(
        { error: "File exceeds 10 MB limit." },
        { status: 400 }
      );
    }

    const now = new Date();
    const yyyy = String(now.getFullYear());
    const mm = String(now.getMonth() + 1).padStart(2, "0");

    const baseName = file.name
      .replace(/\.[^.]+$/, "")
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "")
      .slice(0, 60) || "image";
    const fileName = `${baseName}-${Date.now()}${ext}`;

    const relUrl = `/uploads/${yyyy}/${mm}/${fileName}`;
    const destDir = path.join(process.cwd(), "public", "uploads", yyyy, mm);
    await fs.mkdir(destDir, { recursive: true });

    const buf = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(destDir, fileName), buf);

    return NextResponse.json({ ok: true, url: relUrl, bytes: buf.length });
  } catch (err) {
    return NextResponse.json(
      { error: err instanceof Error ? err.message : "Upload failed" },
      { status: 500 }
    );
  }
}
