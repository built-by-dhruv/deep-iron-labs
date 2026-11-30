"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowRight, Lightning, List, X } from "@phosphor-icons/react";
import { useLenis } from "lenis/react";

const NAV_LINKS = [
  { href: "#offers", label: "Services" },
  { href: "#private-ai", label: "Private AI" },
  { href: "#proof", label: "Watch" },
  { href: "#faq", label: "FAQ" },
] as const;

export function FloatingNav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeHref, setActiveHref] = useState<string | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const lenis = useLenis();

  const handleMobileNavClick = () => {
    document.body.style.overflow = "";
    lenis?.start();
    setMenuOpen(false);
  };

  useEffect(() => {
    const sectionIds = NAV_LINKS.map((item) => item.href.slice(1));
    const visibleMap = new Map<string, boolean>();

    const updateActive = () => {
      if (window.scrollY < 160) {
        setActiveHref(null);
        return;
      }
      const activeId = sectionIds.find((id) => visibleMap.get(id));
      if (activeId) {
        setActiveHref(`#${activeId}`);
      }
    };

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visibleMap.set(entry.target.id, entry.isIntersecting);
        }
        updateActive();
      },
      { rootMargin: "-25% 0px -55% 0px", threshold: 0 }
    );

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    }

    const onScroll = () => {
      if (window.scrollY < 160) setActiveHref(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) {
      lenis?.start();
      return;
    }
    lenis?.stop();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      lenis?.start();
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [menuOpen, lenis]);

  return (
    <>
      <header className="sticky top-3 z-50 mx-auto w-[calc(100%-1.5rem)] max-w-[calc(100vw-1.5rem)] sm:top-4 sm:w-fit sm:px-2">
        <div className="flex items-center justify-between gap-3 rounded-2xl border border-[var(--border-dim)] bg-[#181818]/85 px-3 py-2 backdrop-blur-xl sm:justify-start sm:gap-6 sm:px-4">
          <a
            href="#top"
            className="inline-flex min-h-11 items-center gap-2 title-3 text-[var(--text-primary)]"
          >
            <span
              aria-hidden="true"
              className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[var(--accent)] text-[var(--accent-ink)]"
            >
              <Lightning weight="fill" className="h-4 w-4" />
            </span>
            <span className="whitespace-nowrap font-semibold">
              Deep Iron Labs
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
            {NAV_LINKS.map((item) => {
              const isActive = activeHref === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`title-4 relative inline-flex min-h-11 items-center whitespace-nowrap rounded-lg px-2.5 transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    isActive
                      ? "text-[var(--text-primary)]"
                      : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute inset-x-2.5 bottom-1.5 h-[2px] rounded-full bg-[var(--accent)]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <a
              href="#final-cta"
              className="button-sm hidden min-h-11 items-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--accent)] px-3.5 py-2 text-[var(--accent-ink)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--accent-hover)] active:scale-[0.98] sm:inline-flex"
            >
              <span>Talk to Dhruv</span>
              <ArrowRight weight="bold" className="h-3.5 w-3.5" />
            </a>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-panel"
              aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border-dim)] bg-[var(--bg-raised)] text-[var(--text-primary)] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-mid)] md:hidden"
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
        role={menuOpen ? "dialog" : undefined}
        aria-modal={menuOpen ? "true" : undefined}
        aria-label={menuOpen ? "Mobile navigation" : undefined}
        aria-hidden={!menuOpen}
        inert={!menuOpen}
        className={`fixed inset-0 z-40 flex flex-col justify-center bg-[#181818]/95 px-8 backdrop-blur-2xl transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] md:hidden ${
          menuOpen
            ? "pointer-events-auto visible opacity-100"
            : "pointer-events-none invisible opacity-0"
        }`}
      >
        <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
          {NAV_LINKS.map((item, idx) => {
            const isActive = activeHref === item.href;
            return (
              <a
                key={item.href}
                href={item.href}
                aria-current={isActive ? "location" : undefined}
                onClick={handleMobileNavClick}
                style={{
                  transitionDelay: menuOpen ? `${Math.min(idx * 60, 240)}ms` : "0ms",
                }}
                className={`heading-3 flex min-h-12 items-center gap-3 transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                  isActive
                    ? "text-[var(--accent)]"
                    : "text-[var(--text-primary)]"
                } ${
                  menuOpen
                    ? "translate-y-0 opacity-100"
                    : "translate-y-6 opacity-0"
                }`}
              >
                {isActive && (
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full bg-[var(--accent)]"
                  />
                )}
                <span>{item.label}</span>
              </a>
            );
          })}

          <a
            href="#final-cta"
            onClick={handleMobileNavClick}
            style={{
              transitionDelay: menuOpen ? "180ms" : "0ms",
            }}
            className={`button-md mt-2 inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-3 text-[var(--accent-ink)] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] active:scale-[0.98] ${
              menuOpen
                ? "translate-y-0 opacity-100"
                : "translate-y-6 opacity-0"
            }`}
          >
            <span>Talk to Dhruv</span>
            <ArrowRight weight="bold" className="h-4 w-4" />
          </a>
        </nav>
      </div>
    </>
  );
}
