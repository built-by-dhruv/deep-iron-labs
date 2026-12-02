"use client";

import { useEffect, useRef } from "react";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

export type VantaVariant = "net" | "fog" | "halo" | "dots";

interface VantaInstance {
  destroy: () => void;
  resize?: () => void;
}

export function VantaBackground({
  variant,
  className = "",
  opacity = 0.75,
}: {
  variant: VantaVariant;
  className?: string;
  opacity?: number;
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const prefersReduced = useSafeReducedMotion();

  useEffect(() => {
    if (prefersReduced) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (window.matchMedia("(max-width: 767px), (pointer: coarse)").matches) return;
    const el = containerRef.current;
    if (!el) return;

    let cancelled = false;
    let instance: VantaInstance | null = null;

    async function initVanta() {
      try {
        const THREE = await import("three");
        // Vanta NET references THREE.VertexColors which was replaced by boolean true in newer Three.js
        const threeShim = { ...THREE, VertexColors: true };

        if (cancelled || !el) return;

        if (variant === "net") {
          // @ts-expect-error vanta dist modules do not ship type declarations
          const mod = await import("vanta/dist/vanta.net.min");
          const NET = mod.default ?? mod;
          if (cancelled) return;
          instance = NET({
            el,
            THREE: threeShim,
            mouseControls: true,
            touchControls: false,
            gyroControls: false,
            minHeight: 200,
            minWidth: 200,
            scale: 1.0,
            scaleMobile: 1.0,
            color: 0xc9a24e,
            backgroundColor: 0x000000,
            points: 11,
            maxDistance: 21,
            spacing: 17,
            showDots: true,
          });
        } else if (variant === "halo") {
          // @ts-expect-error vanta dist modules do not ship type declarations
          const mod = await import("vanta/dist/vanta.halo.min");
          const HALO = mod.default ?? mod;
          if (cancelled) return;
          instance = HALO({
            el,
            THREE: threeShim,
            mouseControls: true,
            touchControls: false,
            gyroControls: false,
            minHeight: 200,
            minWidth: 200,
            baseColor: 0xc9a24e,
            backgroundColor: 0x181818,
            amplitudeFactor: 1.4,
            xOffset: 0.12,
            yOffset: 0.04,
            size: 1.35,
          });
        } else if (variant === "fog") {
          // @ts-expect-error vanta dist modules do not ship type declarations
          const mod = await import("vanta/dist/vanta.fog.min");
          const FOG = mod.default ?? mod;
          if (cancelled) return;
          instance = FOG({
            el,
            THREE: threeShim,
            mouseControls: true,
            touchControls: false,
            gyroControls: false,
            minHeight: 200,
            minWidth: 200,
            highlightColor: 0xe2c97d,
            midtoneColor: 0xc9a24e,
            lowlightColor: 0x261d09,
            baseColor: 0x131209,
            blurFactor: 0.68,
            speed: 1.25,
            zoom: 1.1,
          });
        } else {
          // @ts-expect-error vanta dist modules do not ship type declarations
          const mod = await import("vanta/dist/vanta.dots.min");
          const DOTS = mod.default ?? mod;
          if (cancelled) return;
          instance = DOTS({
            el,
            THREE: threeShim,
            mouseControls: true,
            touchControls: false,
            gyroControls: false,
            minHeight: 200,
            minWidth: 200,
            color: 0xc9a24e,
            color2: 0x8b6a2a,
            backgroundColor: 0x000000,
            size: 2.8,
            spacing: 32,
            showLines: true,
          });
        }
      } catch {
        // Gracefully fall back to underlying CSS/SVG background if WebGL is unavailable
      }
    }

    initVanta();

    return () => {
      cancelled = true;
      if (instance && typeof instance.destroy === "function") {
        try {
          instance.destroy();
        } catch {
          // ignore cleanup errors
        }
      }
    };
  }, [variant, prefersReduced]);

  if (prefersReduced) return null;

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      style={{ opacity }}
    />
  );
}
