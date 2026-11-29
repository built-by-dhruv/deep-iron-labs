"use client";

import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
  type MotionValue,
} from "framer-motion";
import { WarmBg } from "@/components/BackgroundLayers";

export function TaglineReveal({ text }: { text: string }) {
  const words = text.split(" ");
  const containerRef = useRef<HTMLElement>(null);
  const reduced = useReducedMotion();

  /* Scroll-linked progress: 0 → 1 as the section crosses the viewport */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "end 0.3"],
  });

  if (reduced) {
    return (
      <section
        ref={containerRef}
        aria-label="Core promise"
        className="relative overflow-hidden border-t border-[var(--border-dim)] bg-[var(--bg-warm)] py-16 sm:py-28"
      >
        <WarmBg />
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <p className="heading-2 max-w-[820px] text-[var(--text-primary)]">{text}</p>
        </div>
      </section>
    );
  }

  return (
    <section
      ref={containerRef}
      aria-label="Core promise"
      className="relative overflow-hidden border-t border-[var(--border-dim)] bg-[var(--bg-warm)] py-16 sm:py-28"
    >
      <WarmBg />

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
        <p className="heading-2 max-w-[820px] leading-[1.15]" aria-label={text}>
          {words.map((word, i) => (
            <TaglineWord
              key={i}
              word={word}
              index={i}
              total={words.length}
              progress={scrollYProgress}
            />
          ))}
        </p>
      </div>
    </section>
  );
}

function TaglineWord({
  word,
  index,
  total,
  progress,
}: {
  word: string;
  index: number;
  total: number;
  progress: MotionValue<number>;
}) {
  /* Each word reveals across its own slice of the scroll range */
  const start = index / total;
  const end = Math.min((index + 1.2) / total, 1);

  const opacity = useTransform(progress, [start, end], [0.12, 1]);
  const blurPx = useTransform(progress, [start, end], [8, 0]);
  const y = useTransform(progress, [start, end], [20, 0]);
  const color = useTransform(
    progress,
    [start, end],
    ["#8b6a2a", "#ffffff"]
  );

  return (
    <motion.span
      aria-hidden="true"
      className="inline-block"
      style={{ opacity, y, color }}
    >
      <motion.span
        style={{
          display: "inline-block",
          filter: useTransform(blurPx, (v: number) => `blur(${v}px)`),
        }}
      >
        {word}
        {index < total - 1 ? "\u00A0" : ""}
      </motion.span>
    </motion.span>
  );
}
