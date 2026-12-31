import fs from "node:fs/promises";
import path from "node:path";
import { NextResponse } from "next/server";
import { getAdminSession } from "@/lib/auth";
import {
  getPrimaryUploadRoot,
  getUploadRoots,
  MAX_UPLOAD_BYTES,
  resolveUploadExtension,
} from "@/lib/uploads";

export const dynamic = "force-dynamic";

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
  const uploadRoots = getUploadRoots();
  const [uploadLists, media] = await Promise.all([
    Promise.all(uploadRoots.map((root) => listImagesInDir(root, "/uploads"))),
    listImagesInDir(path.join(publicDir, "media"), "/media"),
  ]);

  const uploaded = Array.from(new Set(uploadLists.flat())).sort().reverse();

  return NextResponse.json(
    { images: [...uploaded, ...media] },
    { headers: { "Cache-Control": "no-store" } }
  );
}

function errorJson(message: string, status: number, isCkEditor: boolean) {
  return NextResponse.json(
    isCkEditor ? { error: { message } } : { error: message },
    { status }
  );
}

export async function POST(request: Request) {
  const session = await getAdminSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  let isCkEditor = false;
  try {
    const formData = await request.formData();
    const fieldFile = formData.get("file");
    const ckFile = formData.get("upload");
    isCkEditor = !(fieldFile instanceof File) && ckFile instanceof File;
    const file = fieldFile instanceof File ? fieldFile : ckFile;

    if (!(file instanceof File)) {
      return errorJson("No image file provided.", 400, isCkEditor);
    }

    const ext = resolveUploadExtension(file.type, file.name);
    if (!ext) {
      return errorJson(
        "Unsupported image format. Use WebP, JPG, PNG, GIF, or SVG.",
        400,
        isCkEditor
      );
    }

    if (file.size > MAX_UPLOAD_BYTES) {
      return errorJson("File exceeds 10 MB limit.", 400, isCkEditor);
    }

    const now = new Date();
    const yyyy = String(now.getFullYear());
    const mm = String(now.getMonth() + 1).padStart(2, "0");

    const baseName =
      file.name
        .replace(/\.[^.]+$/, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "")
        .slice(0, 60) || "image";
    const fileName = `${baseName}-${Date.now()}${ext}`;

    const relUrl = `/uploads/${yyyy}/${mm}/${fileName}`;
    const destDir = path.join(getPrimaryUploadRoot(), yyyy, mm);
    await fs.mkdir(destDir, { recursive: true });

    const buf = Buffer.from(await file.arrayBuffer());
    await fs.writeFile(path.join(destDir, fileName), buf);

    return NextResponse.json({ ok: true, url: relUrl, bytes: buf.length });
  } catch (err) {
    return errorJson(
      err instanceof Error ? err.message : "Upload failed",
      500,
      isCkEditor
    );
  }
}
