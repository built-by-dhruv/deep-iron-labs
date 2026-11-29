export function SoftwareIntegrationVisual() {
  return (
    <div aria-hidden="true" className="w-full select-none">
      <svg
        viewBox="12 12 518 188"
        className="h-auto w-full"
        role="img"
        aria-label="2D illustration of a person chatting to AI while the AI operates company stock, order, and customer software"
      >
        <defs>
          <radialGradient id="story-glow-1" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c9a24e" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#c9a24e" stopOpacity="0" />
          </radialGradient>
          <path id="v1-person-ai" d="M108 106 H 146" />
          <path id="v1-ai-person" d="M146 120 H 108" />
          <path id="curve-to-box" d="M262 90 C 296 90, 304 46, 336 46" />
          <path id="curve-to-inv" d="M262 106 L 336 106" />
          <path id="curve-to-usr" d="M262 122 C 296 122, 304 162, 336 162" />
        </defs>

        <circle cx="204" cy="108" r="70" fill="url(#story-glow-1)" />

        {/* Left: Person just chatting (no software screen in front of them) */}
        <g transform="translate(24, 62)">
          <rect x="0" y="12" width="84" height="82" rx="10" fill="#141414" stroke="#2a2a2a" strokeWidth="1.25" />
          <rect x="14" y="0" width="56" height="18" rx="6" fill="#1c1910" stroke="#c9a24e" strokeWidth="1.15" />
          <circle cx="32" cy="9" r="1.8" fill="#c9a24e" />
          <circle cx="42" cy="9" r="1.8" fill="#ffffff" />
          <circle cx="52" cy="9" r="1.8" fill="#c9a24e" />
          <circle cx="42" cy="42" r="10.5" fill="#1f1f1f" stroke="#ffffff" strokeWidth="1.5" />
          <path d="M24 72 C24 58, 60 58, 60 72" fill="#1f1f1f" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
          <text x="42" y="88" textAnchor="middle" fill="#8a8a8a" fontSize="8" fontFamily="var(--font-mono)">
            YOU (CHAT)
          </text>
        </g>

        {/* Bidirectional chat flow Person <-> AI */}
        <use href="#v1-person-ai" fill="none" stroke="#2a2a2a" strokeWidth="2" />
        <use href="#v1-ai-person" fill="none" stroke="#2a2a2a" strokeWidth="1.5" />
        <circle r="2.8" fill="#c9a24e">
          <animateMotion dur="1.5s" repeatCount="indefinite">
            <mpath href="#v1-person-ai" />
          </animateMotion>
        </circle>
        <circle r="2.5" fill="#ffffff">
          <animateMotion dur="1.7s" begin="0.7s" repeatCount="indefinite">
            <mpath href="#v1-ai-person" />
          </animateMotion>
        </circle>

        {/* Center: Recognizable AI Chat UI */}
        <g transform="translate(146, 62)">
          <rect x="0" y="0" width="116" height="92" rx="10" fill="#181818" stroke="#c9a24e" strokeWidth="1.5" />
          <rect x="0" y="0" width="116" height="22" rx="10" fill="#1f1a0f" />
          <line x1="0" y1="22" x2="116" y2="22" stroke="#2e2615" strokeWidth="1" />
          <g transform="translate(8, 4)" className="pulse-node">
            <rect width="14" height="14" rx="3.5" fill="#c9a24e" />
            <path d="M8.5 2.5 L4 8 H7.2 L5.8 11.5 L10 6 H6.8 Z" fill="#000000" />
          </g>
          <text x="26" y="14.5" fill="#c9a24e" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700">
            AI ASSISTANT
          </text>
          <rect x="38" y="30" width="68" height="16" rx="5" fill="#242424" />
          <line x1="46" y1="38" x2="96" y2="38" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <rect x="10" y="54" width="84" height="26" rx="5" fill="#131209" stroke="#c9a24e" strokeWidth="1" />
          <line x1="18" y1="63" x2="82" y2="63" stroke="#c9a24e" strokeWidth="2" strokeLinecap="round" />
          <line x1="18" y1="72" x2="62" y2="72" stroke="#b4b4b4" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Smooth animated connections AI -> Software */}
        <use href="#curve-to-box" fill="none" stroke="#272727" strokeWidth="1.75" />
        <use href="#curve-to-inv" fill="none" stroke="#c9a24e" strokeOpacity="0.45" strokeWidth="1.75" />
        <use href="#curve-to-usr" fill="none" stroke="#272727" strokeWidth="1.75" />

        <circle r="3" fill="#c9a24e">
          <animateMotion dur="2s" repeatCount="indefinite">
            <mpath href="#curve-to-box" />
          </animateMotion>
        </circle>
        <circle r="3" fill="#ffffff">
          <animateMotion dur="1.6s" begin="0.4s" repeatCount="indefinite">
            <mpath href="#curve-to-inv" />
          </animateMotion>
        </circle>
        <circle r="3" fill="#c9a24e">
          <animateMotion dur="2.2s" begin="0.8s" repeatCount="indefinite">
            <mpath href="#curve-to-usr" />
          </animateMotion>
        </circle>

        {/* Right: Labeled COMPANY SOFTWARE container operated by AI */}
        <g transform="translate(328, 18)">
          <rect x="0" y="0" width="196" height="174" rx="12" fill="#111111" stroke="#2a2a2a" strokeWidth="1.25" />
          <text x="14" y="19" fill="#8a8a8a" fontSize="8.5" fontFamily="var(--font-mono)" fontWeight="600">
            COMPANY SOFTWARE
          </text>
          <rect x="122" y="7" width="62" height="16" rx="4" fill="#1c1910" stroke="#c9a24e" strokeWidth="1" />
          <text x="153" y="18" textAnchor="middle" fill="#c9a24e" fontSize="7.5" fontFamily="var(--font-mono)" fontWeight="600">
            AI USES
          </text>

          <g transform="translate(12, 30)">
            <rect x="0" y="0" width="172" height="40" rx="8" fill="#181818" stroke="#2a2a2a" strokeWidth="1.25" />
            <g transform="translate(12, 8)" fill="none" stroke="#c9a24e" strokeWidth="1.5" strokeLinejoin="round">
              <path d="M12 2 L22 7 V17 L12 22 L2 17 V7 Z" />
              <path d="M2 7 L12 12 L22 7 M12 12 V22" />
            </g>
            <line x1="46" y1="15" x2="116" y2="15" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="46" y1="25" x2="90" y2="25" stroke="#6e6e6e" strokeWidth="2" strokeLinecap="round" />
            <circle cx="154" cy="20" r="3.5" fill="#c9a24e" />
          </g>

          <g transform="translate(12, 78)">
            <rect x="0" y="0" width="172" height="42" rx="8" fill="#18150c" stroke="#c9a24e" strokeWidth="1.35" />
            <g transform="translate(12, 9)" fill="none" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
              <rect x="4" y="2" width="16" height="20" rx="2.5" />
              <line x1="8" y1="8" x2="16" y2="8" stroke="#c9a24e" />
              <line x1="8" y1="13" x2="16" y2="13" />
              <line x1="8" y1="18" x2="12" y2="18" />
            </g>
            <line x1="46" y1="16" x2="124" y2="16" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="46" y1="26" x2="98" y2="26" stroke="#c9a24e" strokeWidth="2" strokeLinecap="round" />
            <path d="M148 16 L150 28 L154 24 L160 24 Z" fill="#c9a24e" />
          </g>

          <g transform="translate(12, 128)">
            <rect x="0" y="0" width="172" height="40" rx="8" fill="#181818" stroke="#2a2a2a" strokeWidth="1.25" />
            <g transform="translate(12, 8)" fill="none" stroke="#b4b4b4" strokeWidth="1.5" strokeLinecap="round">
              <circle cx="12" cy="8" r="4" />
              <path d="M4 20 C4 15.5, 20 15.5, 20 20" />
            </g>
            <line x1="46" y1="15" x2="118" y2="15" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="46" y1="25" x2="86" y2="25" stroke="#6e6e6e" strokeWidth="2" strokeLinecap="round" />
            <circle cx="154" cy="20" r="3.5" fill="#ffffff" fillOpacity="0.6" />
          </g>
        </g>
      </svg>
    </div>
  );
}

export function PrivateAiBuildingVisual() {
  return (
    <div aria-hidden="true" className="w-full select-none">
      <svg
        viewBox="12 12 518 188"
        className="h-auto w-full"
        role="img"
        aria-label="2D illustration of an employee chatting with AI and getting company documents inside a secure locked building, while ChatGPT and Claude are blocked outside"
      >
        <defs>
          <radialGradient id="story-glow-2" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#c9a24e" stopOpacity="0.2" />
            <stop offset="100%" stopColor="#c9a24e" stopOpacity="0" />
          </radialGradient>
          <path id="bld-emp-ai" d="M114 118 H 146" />
          <path id="bld-ai-docs" d="M254 110 H 286" />
          <path id="bld-docs-ai" d="M286 128 H 254" />
        </defs>

        {/* Secure Office Building Silhouette */}
        <rect x="114" y="22" width="160" height="16" rx="4" fill="#18150c" stroke="#c9a24e" strokeWidth="1.35" />
        <rect x="20" y="38" width="344" height="152" rx="10" fill="#12100a" stroke="#c9a24e" strokeWidth="1.5" />
        <line x1="20" y1="58" x2="364" y2="58" stroke="#2a2414" strokeWidth="1" />
        <line x1="20" y1="178" x2="364" y2="178" stroke="#2a2414" strokeWidth="1" />

        {/* Padlock seal centered on penthouse */}
        <circle cx="194" cy="28" r="12" fill="#c9a24e" />
        <path
          d="M190.5 28 V25.8 A3.5 3.5 0 0 1 197.5 25.8 V28 M189 28 H199 V33.5 H189 Z"
          fill="none"
          stroke="#000000"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />

        {/* Inside Building Left: Employee */}
        <g transform="translate(34, 74)">
          <rect x="0" y="12" width="80" height="82" rx="9" fill="#181818" stroke="#313131" strokeWidth="1.25" />
          <circle cx="40" cy="36" r="9.5" fill="#1f1f1f" stroke="#ffffff" strokeWidth="1.5" />
          <path d="M24 63 C24 51, 56 51, 56 63" fill="#1f1f1f" stroke="#ffffff" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M24 67 H56 L60 74 H20 Z" fill="#272727" stroke="#b4b4b4" strokeWidth="1" />
          <text x="40" y="87" textAnchor="middle" fill="#8a8a8a" fontSize="8" fontFamily="var(--font-mono)">
            STAFF
          </text>
        </g>

        {/* Chat flow Employee <-> Private AI UI */}
        <use href="#bld-emp-ai" fill="none" stroke="#2a2a2a" strokeWidth="2" />
        <circle r="2.8" fill="#c9a24e">
          <animateMotion dur="1.5s" repeatCount="indefinite">
            <mpath href="#bld-emp-ai" />
          </animateMotion>
        </circle>

        {/* Inside Building Center: Recognizable AI Chat UI */}
        <circle cx="200" cy="118" r="52" fill="url(#story-glow-2)" />
        <g transform="translate(146, 74)">
          <rect x="0" y="0" width="108" height="88" rx="10" fill="#181818" stroke="#c9a24e" strokeWidth="1.5" />
          <rect x="0" y="0" width="108" height="22" rx="10" fill="#1f1a0f" />
          <line x1="0" y1="22" x2="108" y2="22" stroke="#2e2615" strokeWidth="1" />
          <g transform="translate(8, 4)" className="pulse-node">
            <rect width="14" height="14" rx="3.5" fill="#c9a24e" />
            <path d="M8.5 2.5 L4 8 H7.2 L5.8 11.5 L10 6 H6.8 Z" fill="#000000" />
          </g>
          <text x="25" y="14.5" fill="#c9a24e" fontSize="9.5" fontFamily="var(--font-mono)" fontWeight="700">
            PRIVATE AI
          </text>
          <rect x="34" y="30" width="64" height="16" rx="5" fill="#242424" />
          <line x1="42" y1="38" x2="88" y2="38" stroke="#ffffff" strokeWidth="2" strokeLinecap="round" />
          <rect x="10" y="52" width="76" height="26" rx="5" fill="#131209" stroke="#c9a24e" strokeWidth="1" />
          <line x1="18" y1="61" x2="76" y2="61" stroke="#c9a24e" strokeWidth="2" strokeLinecap="round" />
          <line x1="18" y1="70" x2="58" y2="70" stroke="#b4b4b4" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Private AI <-> Docs flow */}
        <use href="#bld-ai-docs" fill="none" stroke="#2a2a2a" strokeWidth="2" />
        <use href="#bld-docs-ai" fill="none" stroke="#2a2a2a" strokeWidth="1.5" />
        <circle r="2.8" fill="#c9a24e">
          <animateMotion dur="1.5s" repeatCount="indefinite">
            <mpath href="#bld-ai-docs" />
          </animateMotion>
        </circle>
        <circle r="2.5" fill="#ffffff">
          <animateMotion dur="1.7s" begin="0.6s" repeatCount="indefinite">
            <mpath href="#bld-docs-ai" />
          </animateMotion>
        </circle>

        {/* Inside Building Right: Company Docs */}
        <g transform="translate(286, 78)">
          <rect x="10" y="-6" width="52" height="72" rx="7" fill="#181818" stroke="#313131" strokeWidth="1.25" />
          <path
            d="M0 7 A7 7 0 0 1 7 0 H38 L52 14 V68 A7 7 0 0 1 45 75 H7 A7 7 0 0 1 0 68 Z"
            fill="#18150c"
            stroke="#ffffff"
            strokeWidth="1.5"
          />
          <path d="M38 0 V14 H52" fill="none" stroke="#ffffff" strokeWidth="1.25" />
          <line x1="11" y1="30" x2="38" y2="30" stroke="#c9a24e" strokeWidth="2.5" strokeLinecap="round" />
          <line x1="11" y1="42" x2="34" y2="42" stroke="#b4b4b4" strokeWidth="2" strokeLinecap="round" />
          <line x1="11" y1="54" x2="26" y2="54" stroke="#6e6e6e" strokeWidth="2" strokeLinecap="round" />
        </g>

        {/* Red Cross blocking external public AI */}
        <line x1="364" y1="114" x2="418" y2="114" stroke="#313131" strokeWidth="1.5" strokeDasharray="4 4" />
        <circle cx="391" cy="114" r="13" fill="#0a0a0a" stroke="#ff6b6b" strokeWidth="1.75" />
        <path d="M386 109 L396 119 M396 109 L386 119" stroke="#ff6b6b" strokeWidth="1.75" strokeLinecap="round" />

        {/* External Blocked Apps: ChatGPT & Claude */}
        <g transform="translate(418, 48)" opacity="0.68">
          <rect x="0" y="0" width="104" height="58" rx="10" fill="#111111" stroke="#272727" strokeWidth="1.25" />
          <g transform="translate(52, 22)" fill="none" stroke="#8a8a8a" strokeWidth="1.35">
            <circle r="5" />
            <ellipse rx="11" ry="4.2" transform="rotate(0)" />
            <ellipse rx="11" ry="4.2" transform="rotate(60)" />
            <ellipse rx="11" ry="4.2" transform="rotate(120)" />
          </g>
          <text x="52" y="48" textAnchor="middle" fill="#8a8a8a" fontSize="9.5" fontFamily="var(--font-mono)">
            ChatGPT
          </text>

          <rect x="0" y="70" width="104" height="58" rx="10" fill="#111111" stroke="#272727" strokeWidth="1.25" />
          <g transform="translate(52, 92)" stroke="#8a8a8a" strokeWidth="1.6" strokeLinecap="round">
            <line x1="0" y1="-10" x2="0" y2="10" />
            <line x1="-10" y1="0" x2="10" y2="0" />
            <line x1="-7" y1="-7" x2="7" y2="7" />
            <line x1="7" y1="-7" x2="-7" y2="7" />
          </g>
          <text x="52" y="118" textAnchor="middle" fill="#8a8a8a" fontSize="9.5" fontFamily="var(--font-mono)">
            Claude
          </text>
        </g>
      </svg>
    </div>
  );
}
