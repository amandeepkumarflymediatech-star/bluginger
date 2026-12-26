"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";

export type RevealAnimation =
  | "fadeInUp"
  | "slideInUp"
  | "slideInLeft"
  | "slideInRight";

const ANIMATION_CLASS: Record<RevealAnimation, string> = {
  fadeInUp: "animate-bg-fadeInUp",
  slideInUp: "animate-bg-slideInUp",
  slideInLeft: "animate-bg-slideInLeft",
  slideInRight: "animate-bg-slideInRight",
};

export function RevealOnScroll({
  animation,
  delayMs = 0,
  className = "",
  children,
}: {
  animation: RevealAnimation;
  delayMs?: number;
  className?: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDivElement | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setVisible(true);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={visible && delayMs > 0 ? { animationDelay: `${delayMs}ms` } : undefined}
      className={`${className} ${
        visible ? ANIMATION_CLASS[animation] : "md:opacity-0"
      }`.trim()}
    >
      {children}
    </div>
  );
}
