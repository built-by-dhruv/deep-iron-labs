export function PrivateAiIllustration() {
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[260px] select-none sm:max-w-[320px] lg:max-w-[400px]">
      <svg
        viewBox="48 4 224 152"
        className="h-auto w-full"
        role="img"
        aria-label="Abstract 2D illustration of protected company documents"
      >
        <defs>
          <radialGradient id="offer-glow-1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c9a24e" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#c9a24e" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="80" r="74" fill="url(#offer-glow-1)" />

        {/* Concentric vault rings */}
        <circle cx="160" cy="80" r="64" fill="none" stroke="#2a2a2a" strokeWidth="1.25" />
        <circle cx="160" cy="80" r="50" fill="none" stroke="#c9a24e" strokeWidth="1.25" strokeDasharray="6 6" className="flow-line-slow" />

        {/* Layered document */}
        <g transform="translate(132, 46)">
          <rect x="10" y="-5" width="44" height="58" rx="6" fill="#181818" stroke="#313131" strokeWidth="1.25" />
          <path
            d="M0 6 A6 6 0 0 1 6 0 H34 L46 12 V56 A6 6 0 0 1 40 62 H6 A6 6 0 0 1 0 56 Z"
            fill="#131209"
            stroke="#ffffff"
            strokeWidth="1.5"
          />
          <path d="M34 0 V12 H46" fill="none" stroke="#ffffff" strokeWidth="1.25" />
          <line x1="10" y1="26" x2="34" y2="26" stroke="#c9a24e" strokeWidth="2.2" strokeLinecap="round" />
          <line x1="10" y1="37" x2="28" y2="37" stroke="#8a8a8a" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Gold lock */}
        <g transform="translate(176, 94)">
          <circle cx="12" cy="12" r="12" fill="#c9a24e" />
          <path
            d="M8.5 12 V10 A3.5 3.5 0 0 1 15.5 10 V12 M7 12 H17 V17.5 H7 Z"
            fill="none"
            stroke="#000000"
            strokeWidth="1.6"
            strokeLinejoin="round"
          />
        </g>
      </svg>
    </div>
  );
}

export function McpBridgeIllustration() {
  return (
    <div aria-hidden="true" className="mx-auto w-full max-w-[260px] select-none sm:max-w-[320px] lg:max-w-none">
      <svg
        viewBox="48 16 224 128"
        className="h-auto w-full"
        role="img"
        aria-label="Abstract 2D illustration of AI linking with software modules"
      >
        <defs>
          <radialGradient id="offer-glow-2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c9a24e" stopOpacity="0.22" />
            <stop offset="100%" stopColor="#c9a24e" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="80" r="62" fill="url(#offer-glow-2)" />

        {/* Left orbit (AI) */}
        <g transform="translate(104, 80)">
          <circle r="44" fill="none" stroke="#c9a24e" strokeWidth="1.5" strokeDasharray="10 8" className="flow-line-slow" />
          <circle r="20" fill="#131209" stroke="#c9a24e" strokeWidth="1.5" />
          <g transform="translate(-10, -10)" className="pulse-node">
            <rect width="20" height="20" rx="5" fill="#c9a24e" />
            <path d="M12 3.5 L6 11.2 H10.2 L8.2 16.5 L14 8.8 H9.8 Z" fill="#000000" />
          </g>
        </g>

        {/* Right orbit (Software grid) */}
        <g transform="translate(216, 80)">
          <circle r="44" fill="none" stroke="#ffffff" strokeOpacity="0.4" strokeWidth="1.5" strokeDasharray="6 10" className="flow-line" />
          <rect x="-17" y="-17" width="14" height="14" rx="3" fill="#181818" stroke="#ffffff" strokeWidth="1.25" />
          <rect x="3" y="-17" width="14" height="14" rx="3" fill="#1c1910" stroke="#c9a24e" strokeWidth="1.25" />
          <rect x="-17" y="3" width="14" height="14" rx="3" fill="#1c1910" stroke="#c9a24e" strokeWidth="1.25" />
          <rect x="3" y="3" width="14" height="14" rx="3" fill="#181818" stroke="#ffffff" strokeWidth="1.25" />
        </g>

        <circle cx="160" cy="80" r="4.5" fill="#c9a24e" className="pulse-node" />
      </svg>
    </div>
  );
}
