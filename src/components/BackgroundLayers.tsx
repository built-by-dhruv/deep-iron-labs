/**
 * BackgroundLayers — one unified architectural grid + soft gold ambient glow
 * across every section, so the entire page feels like one cohesive canvas.
 */
"use client";

function UnifiedGridLayer({
  id,
  glowX = "50%",
  glowY = "50%",
  glowOpacity = 0.055,
}: {
  id: string;
  glowX?: string;
  glowY?: string;
  glowOpacity?: number;
}) {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* Soft radial gold ambient glow */}
      <div
        className="absolute inset-0"
        style={{
          background: `radial-gradient(ellipse 75% 60% at ${glowX} ${glowY}, rgba(201,162,78,${glowOpacity}) 0%, transparent 70%)`,
        }}
      />

      {/* Unified 48px architectural grid + intersection dots */}
      <svg
        className="absolute inset-0 h-full w-full"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <pattern
            id={`grid-${id}`}
            width="48"
            height="48"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 48 0 L 0 0 0 48"
              fill="none"
              stroke="#c9a24e"
              strokeOpacity="0.04"
              strokeWidth="0.75"
            />
            <circle cx="0" cy="0" r="1" fill="#c9a24e" fillOpacity="0.11" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill={`url(#grid-${id})`} />
      </svg>
    </div>
  );
}

export function HeroBg() {
  return <UnifiedGridLayer id="hero" glowX="65%" glowY="35%" glowOpacity={0.09} />;
}

export function PlateBg({ flip = false }: { flip?: boolean }) {
  return (
    <UnifiedGridLayer
      id={flip ? "plate-flip" : "plate"}
      glowX={flip ? "80%" : "20%"}
      glowY="50%"
      glowOpacity={0.055}
    />
  );
}

export function VoidBg() {
  return <UnifiedGridLayer id="void" glowX="50%" glowY="50%" glowOpacity={0.045} />;
}

export function WarmBg() {
  return <UnifiedGridLayer id="warm" glowX="50%" glowY="50%" glowOpacity={0.08} />;
}
