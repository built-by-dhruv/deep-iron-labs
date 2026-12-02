"use client";

import dynamic from "next/dynamic";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

const Lottie = dynamic(() => import("lottie-react").then((m) => m.Lottie), {
  ssr: false,
});

/**
 * Valid Bodymovin/Lottie v5.7.4 JSON:
 * Animated orbital constellation & pulsing energy rings in Deep Iron Labs gold (#c9a24e).
 */
const ORBITAL_BG_ANIMATION = {
  v: "5.7.4",
  fr: 60,
  ip: 0,
  op: 360,
  w: 1200,
  h: 600,
  nm: "DeepIronOrbitalBg",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "OuterRing",
      sr: 1,
      ks: {
        o: { a: 0, k: 22 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [360] },
            { t: 360, s: [360] },
          ],
        },
        p: { a: 0, k: [600, 300, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [520, 520] },
          nm: "Ellipse",
        },
        {
          ty: "st",
          c: { a: 0, k: [0.788, 0.635, 0.306, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 1.5 },
          lc: 2,
          lj: 1,
          d: [
            { n: "d", nm: "dash", v: { a: 0, k: 14 } },
            { n: "g", nm: "gap", v: { a: 0, k: 22 } },
          ],
          nm: "Stroke",
        },
      ],
      ip: 0,
      op: 360,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "MiddleRing",
      sr: 1,
      ks: {
        o: { a: 0, k: 28 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [360], e: [0] },
            { t: 360, s: [0] },
          ],
        },
        p: { a: 0, k: [600, 300, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [96, 96, 100], e: [104, 104, 100] },
            { t: 180, s: [104, 104, 100], e: [96, 96, 100] },
            { t: 360, s: [96, 96, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [360, 360] },
          nm: "Ellipse",
        },
        {
          ty: "st",
          c: { a: 0, k: [0.886, 0.788, 0.49, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 1.2 },
          lc: 2,
          lj: 1,
          d: [
            { n: "d", nm: "dash", v: { a: 0, k: 6 } },
            { n: "g", nm: "gap", v: { a: 0, k: 14 } },
          ],
          nm: "Stroke",
        },
      ],
      ip: 0,
      op: 360,
      st: 0,
    },
    {
      ddd: 0,
      ind: 3,
      ty: 4,
      nm: "PulseWave",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [35], e: [0] },
            { t: 180, s: [0], e: [0] },
            { t: 181, s: [35], e: [0] },
            { t: 360, s: [0] },
          ],
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [600, 300, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [40, 40, 100], e: [165, 165, 100] },
            { t: 180, s: [165, 165, 100], e: [40, 40, 100] },
            { t: 181, s: [40, 40, 100], e: [165, 165, 100] },
            { t: 360, s: [165, 165, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [320, 320] },
          nm: "Wave",
        },
        {
          ty: "st",
          c: { a: 0, k: [0.788, 0.635, 0.306, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 1.5 },
          nm: "Stroke",
        },
      ],
      ip: 0,
      op: 360,
      st: 0,
    },
    {
      ddd: 0,
      ind: 4,
      ty: 4,
      nm: "FloatingNodeA",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [20], e: [65] },
            { t: 180, s: [65], e: [20] },
            { t: 360, s: [20] },
          ],
        },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [360] },
            { t: 360, s: [360] },
          ],
        },
        p: { a: 0, k: [600, 300, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [260, 0] },
          s: { a: 0, k: [10, 10] },
          nm: "Orbiter1",
        },
        {
          ty: "el",
          p: { a: 0, k: [-260, 0] },
          s: { a: 0, k: [7, 7] },
          nm: "Orbiter2",
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.886, 0.788, 0.49, 1] },
          o: { a: 0, k: 100 },
          nm: "Fill",
        },
      ],
      ip: 0,
      op: 360,
      st: 0,
    },
    {
      ddd: 0,
      ind: 5,
      ty: 4,
      nm: "FloatingNodeB",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [55], e: [20] },
            { t: 180, s: [20], e: [55] },
            { t: 360, s: [55] },
          ],
        },
        r: {
          a: 1,
          k: [
            { t: 0, s: [360], e: [0] },
            { t: 360, s: [0] },
          ],
        },
        p: { a: 0, k: [600, 300, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: { a: 0, k: [100, 100, 100] },
      },
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 180] },
          s: { a: 0, k: [8, 8] },
          nm: "Orbiter3",
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.788, 0.635, 0.306, 1] },
          o: { a: 0, k: 100 },
          nm: "Fill",
        },
      ],
      ip: 0,
      op: 360,
      st: 0,
    },
  ],
};

/**
 * Valid Bodymovin/Lottie v5.7.4 JSON:
 * Compact animated 4-point AI spark + halo ring for eyebrow badges.
 */
const SPARK_BADGE_ANIMATION = {
  v: "5.7.4",
  fr: 60,
  ip: 0,
  op: 180,
  w: 48,
  h: 48,
  nm: "DeepIronSpark",
  ddd: 0,
  assets: [],
  layers: [
    {
      ddd: 0,
      ind: 1,
      ty: 4,
      nm: "Halo",
      sr: 1,
      ks: {
        o: {
          a: 1,
          k: [
            { t: 0, s: [70], e: [15] },
            { t: 90, s: [15], e: [70] },
            { t: 180, s: [70] },
          ],
        },
        r: { a: 0, k: 0 },
        p: { a: 0, k: [24, 24, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [70, 70, 100], e: [115, 115, 100] },
            { t: 90, s: [115, 115, 100], e: [70, 70, 100] },
            { t: 180, s: [70, 70, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: "el",
          p: { a: 0, k: [0, 0] },
          s: { a: 0, k: [34, 34] },
          nm: "Ring",
        },
        {
          ty: "st",
          c: { a: 0, k: [0.788, 0.635, 0.306, 1] },
          o: { a: 0, k: 100 },
          w: { a: 0, k: 1.5 },
          nm: "Stroke",
        },
      ],
      ip: 0,
      op: 180,
      st: 0,
    },
    {
      ddd: 0,
      ind: 2,
      ty: 4,
      nm: "CoreStar",
      sr: 1,
      ks: {
        o: { a: 0, k: 100 },
        r: {
          a: 1,
          k: [
            { t: 0, s: [0], e: [180] },
            { t: 180, s: [180] },
          ],
        },
        p: { a: 0, k: [24, 24, 0] },
        a: { a: 0, k: [0, 0, 0] },
        s: {
          a: 1,
          k: [
            { t: 0, s: [90, 90, 100], e: [112, 112, 100] },
            { t: 90, s: [112, 112, 100], e: [90, 90, 100] },
            { t: 180, s: [90, 90, 100] },
          ],
        },
      },
      shapes: [
        {
          ty: "sr",
          sy: 1,
          d: 1,
          pt: { a: 0, k: 4 },
          p: { a: 0, k: [0, 0] },
          r: { a: 0, k: 0 },
          ir: { a: 0, k: 4 },
          is: { a: 0, k: 0 },
          or: { a: 0, k: 12 },
          os: { a: 0, k: 0 },
          nm: "Star",
        },
        {
          ty: "fl",
          c: { a: 0, k: [0.886, 0.788, 0.49, 1] },
          o: { a: 0, k: 100 },
          nm: "Fill",
        },
      ],
      ip: 0,
      op: 180,
      st: 0,
    },
  ],
};

export function LottieOrbitalBackground({
  className = "",
  opacity = 0.65,
}: {
  className?: string;
  opacity?: number;
}) {
  const prefersReduced = useSafeReducedMotion();
  if (prefersReduced) return null;

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 flex items-center justify-center overflow-hidden ${className}`}
      style={{ opacity }}
    >
      <Lottie
        src={ORBITAL_BG_ANIMATION}
        loop
        autoplay
        className="h-full w-full min-w-[900px] object-cover"
      />
    </div>
  );
}

export function LottieSparkBadge({ className = "h-5 w-5" }: { className?: string }) {
  const prefersReduced = useSafeReducedMotion();

  if (prefersReduced) {
    return (
      <span
        aria-hidden="true"
        className={`inline-block rounded-full bg-[var(--accent)] ${className}`}
      />
    );
  }

  return (
    <span aria-hidden="true" className={`inline-flex shrink-0 ${className}`}>
      <Lottie src={SPARK_BADGE_ANIMATION} loop autoplay className="h-full w-full" />
    </span>
  );
}
