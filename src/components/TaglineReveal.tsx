"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "framer-motion";

export function TaglineReveal({ text }: { text: string }) {
  const words = text.split(" ");
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useReducedMotion();
  const [revealedCount, setRevealedCount] = useState(
    prefersReduced ? words.length : 0
  );

  useEffect(() => {
    if (prefersReduced) {
      return;
    }

    let rafId: number | null = null;

    const updateProgress = () => {
      rafId = null;
      const el = containerRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      // Start revealing when section top enters bottom 85% of viewport,
      // finish by the time section top reaches 28% of viewport
      const start = viewportHeight * 0.85;
      const end = viewportHeight * 0.28;
      const progress = Math.min(
        1,
        Math.max(0, (start - rect.top) / (start - end))
      );

      const nextCount = Math.round(progress * words.length);
      setRevealedCount((prev) => (nextCount > prev ? nextCount : prev));
    };

    const onScroll = () => {
      if (rafId !== null) return;
      rafId = window.requestAnimationFrame(updateProgress);
    };

    rafId = window.requestAnimationFrame(updateProgress);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== null) window.cancelAnimationFrame(rafId);
    };
  }, [prefersReduced, words.length]);

  return (
    <section
      aria-label="Core promise"
      className="border-t border-[var(--border-dim)] bg-[var(--bg-warm)] py-14 sm:py-24"
    >
      <div ref={containerRef} className="mx-auto max-w-7xl px-4 sm:px-8">
        <p className="heading-3 max-w-[780px] leading-tight">
          {words.map((word, index) => {
            const isRevealed = prefersReduced || index < revealedCount;
            return (
              <span
                key={`${word}-${index}`}
                className={`inline-block transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isRevealed
                    ? "text-[var(--text-primary)] opacity-100"
                    : "text-[var(--text-primary)] opacity-25"
                }`}
              >
                {word}
                {index < words.length - 1 ? "\u00A0" : ""}
              </span>
            );
          })}
        </p>
      </div>
    </section>
  );
}
