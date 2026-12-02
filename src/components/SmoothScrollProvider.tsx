"use client";

import { useSyncExternalStore, type ReactNode } from "react";
import { ReactLenis } from "lenis/react";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";
import "lenis/dist/lenis.css";

const subscribeCoarsePointer = (onChange: () => void) => {
  const mq = window.matchMedia("(pointer: coarse)");
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

const getCoarsePointerSnapshot = () =>
  window.matchMedia("(pointer: coarse)").matches;

const getServerCoarsePointerSnapshot = () => true;

export function SmoothScrollProvider({ children }: { children: ReactNode }) {
  const prefersReduced = useSafeReducedMotion();
  const isTouchDevice = useSyncExternalStore(
    subscribeCoarsePointer,
    getCoarsePointerSnapshot,
    getServerCoarsePointerSnapshot
  );

  const enableLenis = !prefersReduced && !isTouchDevice;

  return (
    <>
      {enableLenis && (
        <ReactLenis
          root
          options={{
            lerp: 0.085,
            duration: 1.2,
            smoothWheel: true,
            anchors: true,
            autoRaf: true,
          }}
        />
      )}
      {children}
    </>
  );
}
