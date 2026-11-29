"use client";

import { useEffect, useRef, useState, type HTMLAttributes, type ReactNode } from "react";

interface SpotlightCardProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
  className?: string;
}

export function SpotlightCard({
  children,
  className = "",
  onPointerMove,
  onPointerLeave,
  ...rest
}: SpotlightCardProps) {
  const overlayRef = useRef<HTMLDivElement>(null);
  const [canSpotlight, setCanSpotlight] = useState(false);
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    const pointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");

    const update = () => {
      setCanSpotlight(!motionQuery.matches && pointerQuery.matches);
    };

    update();
    motionQuery.addEventListener("change", update);
    pointerQuery.addEventListener("change", update);

    return () => {
      motionQuery.removeEventListener("change", update);
      pointerQuery.removeEventListener("change", update);
    };
  }, []);

  function handlePointerMove(e: React.PointerEvent<HTMLDivElement>) {
    onPointerMove?.(e);
    if (!canSpotlight || e.pointerType !== "mouse" || !overlayRef.current) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    overlayRef.current.style.background = `radial-gradient(520px circle at ${x}px ${y}px, rgba(201, 162, 78, 0.08), transparent 65%)`;
    if (!isHovered) {
      setIsHovered(true);
    }
  }

  function handlePointerLeave(e: React.PointerEvent<HTMLDivElement>) {
    onPointerLeave?.(e);
    if (isHovered) {
      setIsHovered(false);
    }
  }

  return (
    <div
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className={`relative overflow-hidden rounded-2xl border border-[var(--border-dim)] bg-[var(--bg-plate)]/75 ${className}`}
      {...rest}
    >
      {canSpotlight && (
        <div
          ref={overlayRef}
          aria-hidden="true"
          className={`pointer-events-none absolute inset-0 z-0 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
            isHovered ? "opacity-100" : "opacity-0"
          }`}
        />
      )}
      <div className="relative z-10">{children}</div>
    </div>
  );
}
