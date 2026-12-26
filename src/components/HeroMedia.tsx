"use client";

import { useEffect, useState } from "react";
import { getResponsiveImgProps } from "@/lib/images";

export function HeroMedia({
  videoSrc,
  posterSrc,
  posterAlt = "Blu Ginger Indian Restaurant in Canberra",
}: {
  videoSrc: string;
  posterSrc: string;
  posterAlt?: string;
}) {
  const [mountVideo, setMountVideo] = useState(false);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (!mq.matches || reduceMotion.matches) return;

    let cancelled = false;
    let timerId: number | undefined;
    let idleId: number | undefined;

    const win = window as Window & typeof globalThis;
    const scheduleVideo = () => {
      if (cancelled) return;
      if (typeof win.requestIdleCallback === "function") {
        idleId = win.requestIdleCallback(
          () => {
            if (!cancelled) setMountVideo(true);
          },
          { timeout: 1200 }
        );
      } else {
        timerId = win.setTimeout(() => {
          if (!cancelled) setMountVideo(true);
        }, 700);
      }
    };

    if (document.readyState === "complete") {
      scheduleVideo();
    } else {
      win.addEventListener("load", scheduleVideo, { once: true });
    }

    const onChange = (e: MediaQueryListEvent) => {
      if (!e.matches) {
        setMountVideo(false);
        setVideoReady(false);
      }
    };
    mq.addEventListener("change", onChange);

    return () => {
      cancelled = true;
      win.removeEventListener("load", scheduleVideo);
      mq.removeEventListener("change", onChange);
      if (timerId !== undefined) win.clearTimeout(timerId);
      if (idleId !== undefined && typeof win.cancelIdleCallback === "function") {
        win.cancelIdleCallback(idleId);
      }
    };
  }, []);

  const posterProps = getResponsiveImgProps(
    posterSrc,
    "(max-width: 768px) 100vw, 1350px"
  );

  return (
    <div className="relative mx-auto min-h-[250px] max-w-[1350px] overflow-hidden rounded-[5px] md:min-h-[650px]">
      <img
        {...posterProps}
        alt={posterAlt}
        loading="eager"
        decoding="sync"
        fetchPriority="high"
        className="absolute inset-0 h-full w-full object-cover"
      />
      {mountVideo && (
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          onCanPlay={() => setVideoReady(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-500 ${
            videoReady ? "opacity-100" : "opacity-0"
          }`}
        >
          <source src={videoSrc} type="video/mp4" />
        </video>
      )}
      <div className="absolute inset-0 bg-black/30" />
    </div>
  );
}
