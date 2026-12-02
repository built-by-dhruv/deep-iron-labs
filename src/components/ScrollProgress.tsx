"use client";

import { motion, useScroll } from "framer-motion";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const reduced = useSafeReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[2.5px] bg-transparent sm:h-[3px]"
    >
      <motion.div
        className={`h-full w-full origin-left bg-[var(--accent)] ${
          reduced ? "" : "shadow-[0_0_8px_rgba(201,162,78,0.45)]"
        }`}
        style={{ scaleX: scrollYProgress }}
      />
    </div>
  );
}
