import type { ImgHTMLAttributes } from "react";

interface VariantSpec {
  suffix: string;
  width: number;
}

interface ImageEntry {
  base: string;
  variants: VariantSpec[];
  width: number;
  height: number;
}

const STANDARD_VARIANTS: VariantSpec[] = [
  { suffix: "-300x200.webp", width: 300 },
  { suffix: "-768x511.webp", width: 768 },
  { suffix: "-1024x682.webp", width: 1024 },
  { suffix: "-1536x1023.webp", width: 1536 },
];

const PORTRAIT_VARIANTS: VariantSpec[] = [
  { suffix: "-200x300.webp", width: 200 },
  { suffix: "-768x1153.webp", width: 768 },
  { suffix: "-682x1024.webp", width: 682 },
  { suffix: "-1023x1536.webp", width: 1023 },
];

const TABLE_CARD_VARIANTS: VariantSpec[] = [
  { suffix: "-213x300.webp", width: 213 },
  { suffix: "-726x1024.webp", width: 726 },
  { suffix: "-768x1083.webp", width: 768 },
  { suffix: "-1090x1536.webp", width: 1090 },
];

const RESPONSIVE_MAP: Record<string, ImageEntry> = {
  "/media/2026/12/awadi-korma-scaled.webp": {
    base: "/media/2026/12/awadi-korma",
    variants: STANDARD_VARIANTS,
    width: 1536,
    height: 1023,
  },
  "/media/2026/12/IMG_9213-scaled.webp": {
    base: "/media/2026/12/IMG_9213",
    variants: STANDARD_VARIANTS,
    width: 1536,
    height: 1023,
  },
  "/media/2026/12/IMG_9320-scaled.webp": {
    base: "/media/2026/12/IMG_9320",
    variants: STANDARD_VARIANTS,
    width: 1536,
    height: 1023,
  },
  "/media/2026/12/IMG_9320-1-scaled.webp": {
    base: "/media/2026/12/IMG_9320-1",
    variants: STANDARD_VARIANTS,
    width: 1536,
    height: 1023,
  },
  "/media/2026/12/IMG_9322-scaled.webp": {
    base: "/media/2026/12/IMG_9322",
    variants: STANDARD_VARIANTS,
    width: 1536,
    height: 1023,
  },
  "/media/2026/12/IMG_9324-scaled.webp": {
    base: "/media/2026/12/IMG_9324",
    variants: STANDARD_VARIANTS,
    width: 1536,
    height: 1023,
  },
  "/media/2026/12/IMG_9324-1-scaled.webp": {
    base: "/media/2026/12/IMG_9324-1",
    variants: STANDARD_VARIANTS,
    width: 1536,
    height: 1023,
  },
  "/media/2026/12/IMG_9362-scaled.webp": {
    base: "/media/2026/12/IMG_9362",
    variants: STANDARD_VARIANTS,
    width: 1536,
    height: 1023,
  },
  "/media/2026/12/IMG_9371-scaled.webp": {
    base: "/media/2026/12/IMG_9371",
    variants: STANDARD_VARIANTS,
    width: 1536,
    height: 1023,
  },
  "/media/2026/12/IMG_9373-scaled.webp": {
    base: "/media/2026/12/IMG_9373",
    variants: STANDARD_VARIANTS,
    width: 1536,
    height: 1023,
  },
  "/media/2026/12/IMG_9379-scaled.webp": {
    base: "/media/2026/12/IMG_9379",
    variants: STANDARD_VARIANTS,
    width: 1536,
    height: 1023,
  },
  "/media/2026/12/IMG_9387-scaled.webp": {
    base: "/media/2026/12/IMG_9387",
    variants: STANDARD_VARIANTS,
    width: 1536,
    height: 1023,
  },
  "/media/2026/12/noodles-scaled.webp": {
    base: "/media/2026/12/noodles",
    variants: STANDARD_VARIANTS,
    width: 1536,
    height: 1023,
  },
  "/media/2026/12/IMG_9273-scaled-e1796641640140.webp": {
    base: "/media/2026/12/IMG_9273-scaled-e1796641640140",
    variants: PORTRAIT_VARIANTS,
    width: 1023,
    height: 1536,
  },
  "/media/2026/12/IMG_9349-1-scaled-e1796642093926.webp": {
    base: "/media/2026/12/IMG_9349-1-scaled-e1796642093926",
    variants: PORTRAIT_VARIANTS,
    width: 1023,
    height: 1536,
  },
  "/media/2026/12/TABLE-CARD-A6-scan-for-menu.webp": {
    base: "/media/2026/12/TABLE-CARD-A6-scan-for-menu",
    variants: TABLE_CARD_VARIANTS,
    width: 1090,
    height: 1536,
  },
};

const STATIC_SIZES: Record<
  string,
  { src?: string; srcSet?: string; width: number; height: number }
> = {
  "/media/2026/12/16638110730.webp": {
    src: "/media/2026/12/16638110730-thumb.webp",
    srcSet:
      "/media/2026/12/16638110730-thumb.webp 450w, /media/2026/12/16638110730.webp 1201w",
    width: 1201,
    height: 803,
  },
  "/media/2026/12/Blu-Ginger-33-1-scaled.webp": {
    width: 2560,
    height: 1565,
  },
  "/media/2026/12/p1edxz4qhsvior9qkaae-scaled.webp": {
    width: 2560,
    height: 1703,
  },
  "/media/2026/12/sister-express.webp": {
    src: "/media/2026/12/sister-express.webp",
    srcSet:
      "/media/2026/12/sister-express-300x300.webp 300w, /media/2026/12/sister-express.webp 500w",
    width: 500,
    height: 500,
  },
  "/media/2026/12/modern-diwali-party-with-hightech-lighting-wallpaper_1270829-80137.jpg":
    {
      width: 612,
      height: 740,
    },
};

/**
 * Returns phone-friendly src, srcSet, sizes, and intrinsic width/height attributes
 * capped at 1536px max so Retina desktops and high-DPR phones never fetch raw 2560px files.
 */
export function getResponsiveImgProps(
  src: string,
  sizes = "(max-width: 768px) 100vw, 50vw"
): Pick<
  ImgHTMLAttributes<HTMLImageElement>,
  "src" | "srcSet" | "sizes" | "width" | "height"
> {
  const entry = RESPONSIVE_MAP[src];
  if (entry) {
    const defaultVariant =
      entry.variants.find((v) => v.width >= 768) || entry.variants[0];
    const srcSet = entry.variants
      .map((v) => `${entry.base}${v.suffix} ${v.width}w`)
      .join(", ");

    return {
      src: `${entry.base}${defaultVariant.suffix}`,
      srcSet,
      sizes,
      width: entry.width,
      height: entry.height,
    };
  }

  const staticMeta = STATIC_SIZES[src];
  if (staticMeta) {
    return {
      src: staticMeta.src || src,
      ...(staticMeta.srcSet ? { srcSet: staticMeta.srcSet, sizes } : {}),
      width: staticMeta.width,
      height: staticMeta.height,
    };
  }

  return { src };
}
