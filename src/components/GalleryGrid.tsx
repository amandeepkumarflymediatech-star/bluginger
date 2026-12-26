"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { getResponsiveImgProps } from "@/lib/images";

export interface GalleryImageItem {
  src: string;
  alt: string;
  caption: string;
}

export function GalleryGrid({ images }: { images: GalleryImageItem[] }) {
  const [activeIdx, setActiveIdx] = useState<number | null>(null);

  useEffect(() => {
    if (activeIdx === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveIdx(null);
      if (e.key === "ArrowRight")
        setActiveIdx((i) => (i === null ? null : (i + 1) % images.length));
      if (e.key === "ArrowLeft")
        setActiveIdx((i) =>
          i === null ? null : (i - 1 + images.length) % images.length
        );
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [activeIdx, images.length]);

  return (
    <>
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {images.map((img, idx) => (
          <button
            key={img.src}
            type="button"
            onClick={() => setActiveIdx(idx)}
            className="group relative overflow-hidden rounded-xl border border-white/10 bg-[#111] text-left focus:outline-none focus:ring-2 focus:ring-[#F6A704]"
          >
            <div className="aspect-[3/2] overflow-hidden">
              <img
                {...getResponsiveImgProps(
                  img.src,
                  "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                )}
                alt={img.alt}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent p-4">
              <p className="text-sm font-semibold text-white">{img.caption}</p>
            </div>
          </button>
        ))}
      </div>

      {activeIdx !== null && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 p-4"
          onClick={() => setActiveIdx(null)}
        >
          <button
            type="button"
            aria-label="Close lightbox"
            onClick={() => setActiveIdx(null)}
            className="absolute right-5 top-5 rounded-full border border-white/20 bg-black/70 p-2 text-white hover:border-[#F6A704] hover:text-[#F6A704]"
          >
            <X className="h-6 w-6" />
          </button>

          <button
            type="button"
            aria-label="Previous image"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((activeIdx - 1 + images.length) % images.length);
            }}
            className="absolute left-4 rounded-full border border-white/20 bg-black/70 p-2.5 text-white hover:border-[#F6A704] hover:text-[#F6A704]"
          >
            <ChevronLeft className="h-6 w-6" />
          </button>

          <div
            className="max-h-[85vh] max-w-5xl"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={images[activeIdx].src}
              alt={images[activeIdx].alt}
              className="max-h-[78vh] w-auto rounded-lg object-contain"
            />
            <p className="mt-3 text-center text-sm font-medium text-neutral-300">
              {images[activeIdx].caption} ({activeIdx + 1} / {images.length})
            </p>
          </div>

          <button
            type="button"
            aria-label="Next image"
            onClick={(e) => {
              e.stopPropagation();
              setActiveIdx((activeIdx + 1) % images.length);
            }}
            className="absolute right-4 rounded-full border border-white/20 bg-black/70 p-2.5 text-white hover:border-[#F6A704] hover:text-[#F6A704]"
          >
            <ChevronRight className="h-6 w-6" />
          </button>
        </div>
      )}
    </>
  );
}
