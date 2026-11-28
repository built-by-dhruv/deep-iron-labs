"use client";

import { useEffect, useState } from "react";
import { ArrowRight, Lightning, List, X } from "@phosphor-icons/react";

const NAV_LINKS = [
  { href: "#offers", label: "Services" },
  { href: "#proof", label: "Watch" },
  { href: "#faq", label: "FAQ" },
] as const;

export function FloatingNav() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMenuOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [menuOpen]);

  return (
    <>
      <header className="sticky top-4 z-40 mx-auto w-fit max-w-[calc(100vw-2rem)] px-2">
        <div className="flex items-center gap-4 rounded-2xl border border-[var(--border-dim)] bg-[#181818]/85 px-3 py-2 backdrop-blur-xl sm:gap-6 sm:px-4">
          <a
            href="#top"
            className="inline-flex min-h-10 items-center gap-2 title-3 text-[var(--text-primary)]"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-ink)]"
            >
              <Lightning weight="fill" className="h-4 w-4" />
            </span>
            <span className="whitespace-nowrap font-semibold">
              Deep Iron Labs
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-6 md:flex">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="title-4 whitespace-nowrap text-[var(--text-secondary)] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#final-cta"
              className="button-sm inline-flex min-h-10 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--accent)] px-3 py-2 text-[var(--accent-ink)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--accent-hover)] active:scale-[0.98]"
            >
              <span>Talk to Dhruv</span>
              <ArrowRight weight="bold" className="h-3.5 w-3.5" />
            </a>

            <button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[var(--border-dim)] bg-[var(--bg-raised)] text-[var(--text-primary)] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-mid)] md:hidden"
            >
              <span className="relative h-5 w-5">
                <List
                  weight="bold"
                  className={`absolute inset-0 h-5 w-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen ? "rotate-90 scale-75 opacity-0" : "rotate-0 scale-100 opacity-100"
                  }`}
                />
                <X
                  weight="bold"
                  className={`absolute inset-0 h-5 w-5 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    menuOpen ? "rotate-0 scale-100 opacity-100" : "-rotate-90 scale-75 opacity-0"
                  }`}
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* Mobile full-height menu panel */}
      <div
        id="mobile-nav-panel"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-30 flex flex-col justify-center bg-[#181818]/95 px-8 backdrop-blur-2xl transition-opacity duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          menuOpen
            ? "pointer-events-auto opacity-100"
            : "pointer-events-none opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-6">
          {NAV_LINKS.map((item, idx) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMenuOpen(false)}
              style={{
                transitionDelay: menuOpen ? `${Math.min(idx * 60, 240)}ms` : "0ms",
              }}
              className={`heading-3 text-[var(--text-primary)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                menuOpen
                  ? "translate-y-0 opacity-100"
                  : "translate-y-6 opacity-0"
              }`}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </>
  );
}
