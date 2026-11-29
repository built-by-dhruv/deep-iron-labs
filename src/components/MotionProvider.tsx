/**
 * MagicMotion — rich Framer Motion animation primitives:
 *  • FadeUp        – scroll-triggered fade + rise with spring
 *  • StaggerParent – stagger children on scroll entry
 *  • StaggerChild  – individual stagger target
 *  • SplitReveal   – word-by-word text reveal on scroll
 *  • CountUp       – animated number counter on entry
 *  • ScaleIn       – scale + fade on entry (for illustrations)
 *  • SlideIn       – directional slide on entry
 */
"use client";

import {
  motion,
  useReducedMotion,
  useInView,
  useSpring,
  useTransform,
  MotionValue,
} from "framer-motion";
import { useRef, useEffect, useState, type ReactNode } from "react";

/* ─── Shared easing ─── */
const SPRING = { type: "spring" as const, damping: 28, stiffness: 220 };
const EASE_OUT = [0.22, 1, 0.36, 1] as const;

/* ═══════════════════════════════════════════════════════════════
   FadeUp — scroll-triggered fade + translateY with spring physics
   Usage: wrap any element, fires once on entry
═══════════════════════════════════════════════════════════════ */
export function FadeUp({
  children,
  className,
  delay = 0,
  distance = 48,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  distance?: number;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: distance }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ ...SPRING, delay, opacity: { duration: 0.5, ease: EASE_OUT, delay } }}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   StaggerParent + StaggerChild — cascading children on entry
═══════════════════════════════════════════════════════════════ */
const staggerContainer = {
  hidden: {},
  show: {
    transition: { staggerChildren: 0.1, delayChildren: 0.05 },
  },
};
const staggerItem = {
  hidden: { opacity: 0, y: 36, filter: "blur(4px)" },
  show: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { ...SPRING, opacity: { duration: 0.4, ease: EASE_OUT } },
  },
};

export function StaggerParent({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      variants={{ ...staggerContainer, show: { ...staggerContainer.show, transition: { ...staggerContainer.show.transition, delayChildren: delay } } }}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.12 }}
    >
      {children}
    </motion.div>
  );
}

export function StaggerChild({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div className={className} variants={staggerItem}>
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SplitReveal — each word fades + rises on scroll
   Gives the "words materialising" cinematic effect
═══════════════════════════════════════════════════════════════ */
export function SplitReveal({
  text,
  className,
  delay = 0,
  stagger = 0.065,
}: {
  text: string;
  className?: string;
  delay?: number;
  stagger?: number;
}) {
  const reduced = useReducedMotion();
  const words = text.split(" ");

  if (reduced) return <span className={className}>{text}</span>;

  return (
    <motion.span
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.3 }}
      style={{ display: "inline" }}
    >
      {words.map((word, i) => (
        <motion.span
          key={i}
          className="inline-block"
          variants={{
            hidden: { opacity: 0, y: 24, filter: "blur(6px)" },
            show: {
              opacity: 1,
              y: 0,
              filter: "blur(0px)",
              transition: {
                ...SPRING,
                delay: delay + i * stagger,
                opacity: { duration: 0.35, ease: EASE_OUT, delay: delay + i * stagger },
              },
            },
          }}
        >
          {word}
          {i < words.length - 1 ? "\u00A0" : ""}
        </motion.span>
      ))}
    </motion.span>
  );
}

/* ═══════════════════════════════════════════════════════════════
   ScaleIn — scale + fade, great for illustrations and cards
═══════════════════════════════════════════════════════════════ */
export function ScaleIn({
  children,
  className,
  delay = 0,
  scale = 0.88,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
  scale?: number;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, scale, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        ...SPRING,
        delay,
        opacity: { duration: 0.5, ease: EASE_OUT, delay },
        filter: { duration: 0.6, ease: EASE_OUT, delay },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   SlideIn — directional entry for side content
═══════════════════════════════════════════════════════════════ */
export function SlideIn({
  children,
  className,
  direction = "left",
  delay = 0,
  distance = 60,
}: {
  children: ReactNode;
  className?: string;
  direction?: "left" | "right" | "up" | "down";
  delay?: number;
  distance?: number;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  const axis = direction === "left" || direction === "right" ? "x" : "y";
  const sign = direction === "left" || direction === "up" ? -1 : 1;

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, [axis]: sign * distance, filter: "blur(6px)" }}
      whileInView={{ opacity: 1, [axis]: 0, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        ...SPRING,
        delay,
        opacity: { duration: 0.45, ease: EASE_OUT, delay },
        filter: { duration: 0.55, ease: EASE_OUT, delay },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   GlowCard — hover glow + lift for cards
═══════════════════════════════════════════════════════════════ */
export function GlowCard({
  children,
  className,
}: {
  children: ReactNode;
  className?: string;
}) {
  const reduced = useReducedMotion();
  if (reduced) return <div className={className}>{children}</div>;

  return (
    <motion.div
      className={className}
      whileHover={{ y: -4, boxShadow: "0 0 40px 0 rgba(201,162,78,0.18), 0 0 0 1px rgba(201,162,78,0.25)" }}
      whileTap={{ scale: 0.98 }}
      transition={{ ...SPRING }}
    >
      {children}
    </motion.div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   MotionProvider — global MotionConfig wrapper (used by layout.tsx)
═══════════════════════════════════════════════════════════════ */
import { MotionConfig } from "framer-motion";

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/* ═══════════════════════════════════════════════════════════════
   SubtleReveal — backward-compat replacement (keeps page.tsx clean)
═══════════════════════════════════════════════════════════════ */
export function SubtleReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  return (
    <FadeUp className={className} delay={delay}>
      {children}
    </FadeUp>
  );
}
