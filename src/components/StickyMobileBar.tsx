"use client";

import { useEffect, useState } from "react";
import { Phone, WhatsappLogo } from "@phosphor-icons/react";
import { getCallHref, getWhatsAppHref, trackCtaEvent } from "@/lib/contact";

export function StickyMobileBar() {
  const [pastHero, setPastHero] = useState(false);
  const [finalCtaVisible, setFinalCtaVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setPastHero(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });

    const finalCta = document.getElementById("final-cta");
    let observer: IntersectionObserver | undefined;
    if (finalCta) {
      observer = new IntersectionObserver(
        ([entry]) => {
          setFinalCtaVisible(entry.isIntersecting);
        },
        { threshold: 0.05 }
      );
      observer.observe(finalCta);
    }

    return () => {
      window.removeEventListener("scroll", onScroll);
      observer?.disconnect();
    };
  }, []);

  const showDesktopPill = pastHero && !finalCtaVisible;

  return (
    <>
      <div
        role="region"
        aria-label="Quick contact actions"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-[var(--border-dim)] bg-[#181818]/95 px-3 py-3 shadow-[0_-8px_24px_rgba(0,0,0,0.45)] backdrop-blur-xl md:hidden"
      >
        <div className="mx-auto grid max-w-lg grid-cols-2 gap-2.5 pb-[env(safe-area-inset-bottom)] sm:gap-3">
          <a
            href={getWhatsAppHref("default")}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackCtaEvent("cta_whatsapp", "mobile_sticky_bar")}
            className="btn-primary button-sm inline-flex min-h-12 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg bg-[var(--accent)] px-2.5 py-2 text-[var(--accent-ink)] active:scale-[0.98] sm:gap-2 sm:px-3"
          >
            <WhatsappLogo weight="fill" aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span className="sm:hidden">WhatsApp</span>
            <span className="hidden sm:inline">WhatsApp me now</span>
          </a>

          <a
            href={getCallHref()}
            onClick={() => trackCtaEvent("cta_call", "mobile_sticky_bar")}
            className="btn-secondary button-sm inline-flex min-h-12 items-center justify-center gap-1.5 whitespace-nowrap rounded-lg border border-[var(--border-dim)] bg-[var(--bg-raised)] px-2.5 py-2 text-[var(--text-primary)] active:scale-[0.98] sm:gap-2 sm:px-3"
          >
            <Phone weight="regular" aria-hidden="true" className="h-4 w-4 shrink-0" />
            <span>Call Dhruv</span>
          </a>
        </div>
      </div>

      <div
        aria-hidden={!showDesktopPill}
        className={`fixed bottom-6 right-6 z-40 hidden transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] md:block ${
          showDesktopPill
            ? "pointer-events-auto translate-y-0 opacity-100"
            : "pointer-events-none translate-y-4 opacity-0"
        }`}
      >
        <a
          href={getWhatsAppHref("default")}
          target="_blank"
          rel="noopener noreferrer"
          tabIndex={showDesktopPill ? 0 : -1}
          onClick={() => trackCtaEvent("cta_whatsapp", "desktop_floating")}
          className="btn-primary button-sm inline-flex min-h-12 items-center gap-2 rounded-full bg-[var(--accent)] px-4 py-3 text-[var(--accent-ink)] shadow-[0_8px_24px_rgba(0,0,0,0.65)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--accent-hover)] active:scale-[0.98]"
        >
          <WhatsappLogo weight="fill" aria-hidden="true" className="h-5 w-5 shrink-0" />
          <span>WhatsApp me now</span>
        </a>
      </div>
    </>
  );
}
