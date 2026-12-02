"use client";

import { useEffect, useRef } from "react";
import {
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { WarmBg } from "@/components/BackgroundLayers";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

export function TaglineReveal({ text }: { text: string }) {
  const words = text.split(" ");
  const containerRef = useRef<HTMLElement>(null);
  const reduced = useSafeReducedMotion();

  /* Scroll-linked progress: 0 → 1 as the section enters the center of the viewport */
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.9", "start 0.45"],
  });

  /* Latch progress to its maximum reached value so words stay lit once revealed */
  const latchedProgress = useMotionValue(0);

  useEffect(() => {
    const initial = scrollYProgress.get();
    if (initial > latchedProgress.get()) {
      latchedProgress.set(initial);
    }
  }, [scrollYProgress, latchedProgress]);

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (latest > latchedProgress.get()) {
      latchedProgress.set(latest);
    }
  });

  if (reduced) {
    return (
      <section
        ref={containerRef}
        aria-label="Core promise"
        className="relative overflow-clip border-t border-[var(--border-dim)] bg-[var(--bg-void)] py-10 sm:py-28"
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
      className="relative overflow-clip border-t border-[var(--border-dim)] bg-[var(--bg-void)] py-10 sm:py-28"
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
              progress={latchedProgress}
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

  const opacity = useTransform(progress, [start, end], [0.22, 1]);
  const color = useTransform(
    progress,
    [start, end],
    ["#8b6a2a", "#ffffff"]
  );

  return (
    <motion.span
      aria-hidden="true"
      className="inline-block"
      style={{ opacity, color }}
    >
      {word}
      {index < total - 1 ? "\u00A0" : ""}
    </motion.span>
  );
}
