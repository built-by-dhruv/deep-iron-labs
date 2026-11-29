/**
 * BackgroundLayers — cinematic, layered backgrounds with blur orbs, mesh grids,
 * animated noise, and floating geometry. All CSS/SVG, no JS rAF.
 */
"use client";

/* ═══════════════════════════════════════════════════════════════
   HERO BACKGROUND — Full cinematic backdrop:
   • 3 large blurred radial orbs (CSS blur = soft 3D depth)
   • Animated dot-matrix grid
   • Floating hexagonal geometry
   • Edge-to-edge top-fade gradient
═══════════════════════════════════════════════════════════════ */
export function HeroBg() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      {/* ── Layer 1: Large glowing orbs with CSS blur ── */}
      <div
        className="absolute"
        style={{
          inset: 0,
          background: `
            radial-gradient(ellipse 900px 700px at 70% 20%, rgba(201,162,78,0.13) 0%, transparent 65%),
            radial-gradient(ellipse 600px 500px at 10% 80%, rgba(139,106,42,0.10) 0%, transparent 60%),
            radial-gradient(ellipse 400px 400px at 85% 85%, rgba(201,162,78,0.06) 0%, transparent 55%)
          `,
        }}
      />

      {/* ── Layer 2: Animated SVG scene ── */}
      <svg
        className="absolute inset-0 h-full w-full"
        viewBox="0 0 1440 700"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Soft blur filter for orb depth */}
          <filter id="orb-blur" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="80" />
          </filter>
          <filter id="orb-blur-sm" x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="40" />
          </filter>

          {/* Grid pattern */}
          <pattern id="hbg-grid" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
            <path d="M 60 0 L 0 0 0 60" fill="none" stroke="#c9a24e" strokeOpacity="0.065" strokeWidth="0.75" />
          </pattern>
          <pattern id="hbg-dots" x="0" y="0" width="60" height="60" patternUnits="userSpaceOnUse">
            <circle cx="30" cy="30" r="1.2" fill="#c9a24e" fillOpacity="0.18" />
          </pattern>

          {/* Clip */}
          <clipPath id="hbg-clip"><rect width="1440" height="700" /></clipPath>

          {/* Bottom mask */}
          <linearGradient id="hbg-fade" x1="0" y1="0" x2="0" y2="1">
            <stop offset="55%" stopColor="#000000" stopOpacity="0" />
            <stop offset="100%" stopColor="#000000" stopOpacity="1" />
          </linearGradient>
          {/* Left edge mask */}
          <linearGradient id="hbg-fade-left" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#000000" stopOpacity="1" />
            <stop offset="30%" stopColor="#000000" stopOpacity="0" />
          </linearGradient>
        </defs>

        {/* Soft blurred orbs — give a 3-D glow sense */}
        <ellipse cx="1020" cy="200" rx="420" ry="320" fill="#c9a24e" fillOpacity="0.09" filter="url(#orb-blur)">
          <animateTransform attributeName="transform" type="translate"
            values="0,0; 30,-20; -15,25; 0,0" dur="20s" repeatCount="indefinite"
            calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1" />
        </ellipse>
        <ellipse cx="200" cy="520" rx="300" ry="240" fill="#8b6a2a" fillOpacity="0.1" filter="url(#orb-blur)">
          <animateTransform attributeName="transform" type="translate"
            values="0,0; -20,15; 25,-10; 0,0" dur="25s" repeatCount="indefinite"
            calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1" />
        </ellipse>
        <ellipse cx="1300" cy="580" rx="200" ry="160" fill="#c9a24e" fillOpacity="0.07" filter="url(#orb-blur-sm)">
          <animateTransform attributeName="transform" type="translate"
            values="0,0; -25,10; 10,-20; 0,0" dur="18s" repeatCount="indefinite"
            calcMode="spline" keySplines="0.4 0 0.6 1;0.4 0 0.6 1;0.4 0 0.6 1" />
        </ellipse>

        {/* Grid texture */}
        <rect width="1440" height="700" fill="url(#hbg-grid)" />
        <rect width="1440" height="700" fill="url(#hbg-dots)" />

        {/* Floating circuit elements (right side) */}
        <g clipPath="url(#hbg-clip)" opacity="0.65">
          {/* Animated dashed rails — horizontal */}
          {[150, 240, 330, 420, 510, 600].map((y, i) => (
            <line key={`rh${i}`} x1="680" y1={y} x2="1430" y2={y}
              stroke="#c9a24e" strokeOpacity="0.08" strokeWidth="1"
              strokeDasharray="8 24">
              <animate attributeName="stroke-dashoffset"
                values="0;-128" dur={`${8 + i * 1.6}s`} repeatCount="indefinite" />
            </line>
          ))}
          {/* Vertical rails */}
          {[740, 860, 980, 1100, 1220, 1340].map((x, i) => (
            <line key={`rv${i}`} x1={x} y1="80" x2={x} y2="650"
              stroke="#ffffff" strokeOpacity="0.03" strokeWidth="1"
              strokeDasharray="5 25">
              <animate attributeName="stroke-dashoffset"
                values="0;120" dur={`${10 + i * 1.4}s`} repeatCount="indefinite" />
            </line>
          ))}
          {/* Pulsing nodes at intersections */}
          {[
            [740,150],[860,240],[980,150],[1100,330],[1220,240],[1340,150],
            [740,330],[860,420],[980,330],[1100,510],[1220,420],[740,510],
            [980,510],[1100,420],[1340,330],
          ].map(([x,y], i) => (
            <g key={`nd${i}`}>
              {/* outer ring — pulses */}
              <circle cx={x} cy={y} r="6" fill="none" stroke="#c9a24e"
                strokeOpacity="0" strokeWidth="1.5">
                <animate attributeName="r" values="4;12;4"
                  dur={`${3 + (i%5)*0.7}s`} repeatCount="indefinite"
                  begin={`${(i*0.3).toFixed(1)}s`} />
                <animate attributeName="stroke-opacity" values="0.3;0;0.3"
                  dur={`${3 + (i%5)*0.7}s`} repeatCount="indefinite"
                  begin={`${(i*0.3).toFixed(1)}s`} />
              </circle>
              {/* inner dot */}
              <circle cx={x} cy={y} r="2" fill="#c9a24e" fillOpacity="0.5">
                <animate attributeName="fill-opacity"
                  values="0.25;0.9;0.25" dur={`${2.5+(i%4)*0.6}s`}
                  repeatCount="indefinite" begin={`${(i*0.25).toFixed(1)}s`} />
              </circle>
            </g>
          ))}

          {/* Floating hexagons */}
          {[
            { cx: 760, cy: 180, r: 22, delay: 0 },
            { cx: 1180, cy: 310, r: 16, delay: 1.2 },
            { cx: 980, cy: 480, r: 28, delay: 2.1 },
            { cx: 1350, cy: 200, r: 14, delay: 0.6 },
          ].map(({ cx, cy, r, delay }, i) => {
            const pts = Array.from({length:6}).map((_,j)=>{
              const a = (j*60-30)*Math.PI/180;
              return `${cx+r*Math.cos(a)},${cy+r*Math.sin(a)}`;
            }).join(' ');
            return (
              <polygon key={`hex${i}`} points={pts}
                fill="none" stroke="#c9a24e" strokeOpacity="0.18" strokeWidth="1">
                <animateTransform attributeName="transform" type="rotate"
                  from={`0 ${cx} ${cy}`} to={`360 ${cx} ${cy}`}
                  dur={`${18+i*4}s`} repeatCount="indefinite" begin={`${delay}s`} />
                <animate attributeName="stroke-opacity"
                  values="0.08;0.28;0.08" dur={`${5+i*1.5}s`}
                  repeatCount="indefinite" begin={`${delay}s`} />
              </polygon>
            );
          })}

          {/* Data-flow signal dots along rails */}
          {[
            { path:"M 740 150 L 1340 150", dur:"6s", begin:"0s" },
            { path:"M 740 330 L 1340 330", dur:"7s", begin:"1.5s" },
            { path:"M 740 510 L 1340 510", dur:"5.5s", begin:"0.8s" },
            { path:"M 860 150 L 860 510",  dur:"8s", begin:"2s" },
            { path:"M 1100 150 L 1100 510", dur:"9s", begin:"0.4s" },
          ].map(({path, dur, begin}, i) => (
            <circle key={`sig${i}`} r="3.5" fill="#c9a24e" fillOpacity="0.7">
              <animateMotion path={path} dur={dur} repeatCount="indefinite" begin={begin} />
              <animate attributeName="fill-opacity" values="0;0.9;0.9;0"
                dur={dur} repeatCount="indefinite" begin={begin} />
            </circle>
          ))}
        </g>

        {/* Edge fades */}
        <rect width="1440" height="700" fill="url(#hbg-fade)" />
        <rect width="1440" height="700" fill="url(#hbg-fade-left)" />
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   PLATE BACKGROUND — diagonal weave + side aurora
═══════════════════════════════════════════════════════════════ */
export function PlateBg({ flip = false }: { flip?: boolean }) {
  const id = flip ? "pb-flip" : "pb-norm";
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Soft orb */}
      <div className="absolute inset-0" style={{
        background: flip
          ? "radial-gradient(ellipse 700px 500px at 90% 50%, rgba(201,162,78,0.07) 0%, transparent 65%)"
          : "radial-gradient(ellipse 700px 500px at 10% 50%, rgba(201,162,78,0.07) 0%, transparent 65%)"
      }} />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 600"
        preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id={`${id}-stripe`} x="0" y="0" width="40" height="40"
            patternUnits="userSpaceOnUse" patternTransform={flip ? "rotate(135)" : "rotate(45)"}>
            <line x1="0" y1="20" x2="40" y2="20"
              stroke="#c9a24e" strokeOpacity="0.045" strokeWidth="0.75" />
          </pattern>
          <pattern id={`${id}-dot`} x="0" y="0" width="36" height="36" patternUnits="userSpaceOnUse">
            <circle cx="0" cy="0" r="1" fill="#ffffff" fillOpacity="0.04" />
            <circle cx="18" cy="18" r="1" fill="#c9a24e" fillOpacity="0.07" />
          </pattern>
        </defs>
        <rect width="1440" height="600" fill={`url(#${id}-stripe)`} />
        <rect width="1440" height="600" fill={`url(#${id}-dot)`} />
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   VOID BACKGROUND — precise dot matrix + accent glow
═══════════════════════════════════════════════════════════════ */
export function VoidBg() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{
        background:"radial-gradient(ellipse 900px 400px at 50% 50%, rgba(201,162,78,0.05) 0%, transparent 70%)"
      }} />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 500"
        preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="vbg-dots" x="0" y="0" width="48" height="48" patternUnits="userSpaceOnUse">
            <circle cx="0" cy="0" r="1.1" fill="#2a2a2a" />
            <circle cx="24" cy="24" r="0.8" fill="#c9a24e" fillOpacity="0.25" />
          </pattern>
        </defs>
        <rect width="1440" height="500" fill="url(#vbg-dots)" />
      </svg>
    </div>
  );
}

/* ═══════════════════════════════════════════════════════════════
   WARM CTA BACKGROUND — concentric rings + warm radial core
═══════════════════════════════════════════════════════════════ */
export function WarmBg() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0" style={{
        background:`
          radial-gradient(ellipse 800px 600px at 50% 50%, rgba(201,162,78,0.12) 0%, rgba(139,106,42,0.05) 50%, transparent 70%)
        `
      }} />
      <svg className="absolute inset-0 h-full w-full" viewBox="0 0 1440 500"
        preserveAspectRatio="xMidYMid slice" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="wbg-dots" x="0" y="0" width="40" height="40" patternUnits="userSpaceOnUse">
            <circle cx="0" cy="0" r="0.9" fill="#c9a24e" fillOpacity="0.14" />
            <circle cx="20" cy="20" r="0.9" fill="#c9a24e" fillOpacity="0.07" />
          </pattern>
        </defs>
        <rect width="1440" height="500" fill="url(#wbg-dots)" />
        {[70,140,220,310,410].map((r,i)=>(
          <circle key={r} cx="720" cy="250" r={r}
            fill="none" stroke="#c9a24e"
            strokeOpacity={0.07 - i*0.011}
            strokeWidth="1">
            <animate attributeName="r" values={`${r};${r+8};${r}`}
              dur={`${6+i*1.5}s`} repeatCount="indefinite" />
            <animate attributeName="stroke-opacity"
              values={`${0.07-i*0.011};${0.14-i*0.011};${0.07-i*0.011}`}
              dur={`${6+i*1.5}s`} repeatCount="indefinite" />
          </circle>
        ))}
      </svg>
    </div>
  );
}
