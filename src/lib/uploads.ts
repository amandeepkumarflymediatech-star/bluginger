import fs from "node:fs/promises";
import path from "node:path";

export const MAX_UPLOAD_BYTES = 10 * 1024 * 1024;

const MIME_TO_EXT: Record<string, string> = {
  "image/webp": ".webp",
  "image/jpeg": ".jpg",
  "image/jpg": ".jpg",
  "image/pjpeg": ".jpg",
  "image/png": ".png",
  "image/x-png": ".png",
  "image/gif": ".gif",
  "image/svg+xml": ".svg",
};

const EXT_TO_MIME: Record<string, string> = {
  ".webp": "image/webp",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".gif": "image/gif",
  ".svg": "image/svg+xml",
};

export function getPrimaryUploadRoot(): string {
  const custom = process.env.UPLOAD_DIR?.trim();
  return custom ? path.resolve(custom) : path.join(process.cwd(), "uploads");
}

export function getUploadRoots(): string[] {
  const primary = getPrimaryUploadRoot();
  const legacyPublic = path.join(process.cwd(), "public", "uploads");
  return primary === legacyPublic ? [primary] : [primary, legacyPublic];
}

export function resolveUploadExtension(
  mimeType: string | undefined,
  fileName: string
): string | null {
  const normalizedMime = String(mimeType || "").trim().toLowerCase();
  if (normalizedMime && MIME_TO_EXT[normalizedMime]) {
    return MIME_TO_EXT[normalizedMime];
  }
  const ext = path.extname(fileName || "").toLowerCase();
  if (ext && EXT_TO_MIME[ext]) {
    return ext === ".jpeg" ? ".jpg" : ext;
  }
  return null;
}

export async function resolveSafeUploadFile(
  segments: string[]
): Promise<{ filePath: string; contentType: string; ext: string } | null> {
  if (!Array.isArray(segments) || segments.length === 0) return null;

  for (const seg of segments) {
    if (
      !seg ||
      seg === "." ||
      seg === ".." ||
      seg.includes("\0") ||
      seg.includes("\\") ||
      seg.includes("/")
    ) {
      return null;
    }
  }

  for (const root of getUploadRoots()) {
    const resolvedRoot = path.resolve(root);
    const candidate = path.resolve(resolvedRoot, ...segments);
    if (!candidate.startsWith(`${resolvedRoot}${path.sep}`)) {
      continue;
    }
    try {
      const stat = await fs.stat(candidate);
      if (!stat.isFile()) continue;
      const ext = path.extname(candidate).toLowerCase();
      const contentType = EXT_TO_MIME[ext];
      if (!contentType) continue;
      return { filePath: candidate, contentType, ext };
    } catch {
      // Try next upload root
    }
  }

  return null;
}
