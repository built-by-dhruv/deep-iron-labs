"use client";

import { WhatsappLogo } from "@phosphor-icons/react";
import { OFFERS } from "@/lib/content";
import { getWhatsAppHref, trackCtaEvent } from "@/lib/contact";
import { SubtleReveal } from "./MotionProvider";
import {
  McpBridgeIllustration,
  PrivateAiIllustration,
} from "./OfferIllustrations";

export function OfferCards() {
  return (
    <>
      {OFFERS.map((offer, idx) => {
        const isSecond = idx === 1;

        return (
          <section
            key={offer.id}
            id={idx === 0 ? "offers" : "private-ai"}
            className={`scroll-mt-24 border-t border-[var(--border-dim)] py-14 sm:py-28 ${
              isSecond ? "bg-[var(--bg-plate)]" : "bg-[var(--bg-void)]"
            }`}
          >
            <SubtleReveal className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-12 sm:px-8 lg:grid-cols-12">
              <div
                className={
                  isSecond ? "lg:order-2 lg:col-span-5" : "lg:col-span-5"
                }
              >
                {offer.id === "private-ai" ? (
                  <PrivateAiIllustration />
                ) : (
                  <McpBridgeIllustration />
                )}
              </div>

              <div
                className={`space-y-6 ${
                  isSecond ? "lg:order-1 lg:col-span-7" : "lg:col-span-7"
                }`}
              >
                <div className="space-y-4">
                  <p className="caption-4 uppercase tracking-wider text-[var(--text-muted)]">
                    {offer.eyebrow}
                  </p>
                  <h2 className="heading-3 text-[var(--text-primary)]">
                    {offer.title}
                  </h2>
                </div>

                <ul className="space-y-3">
                  {offer.lines.map((line, lineIdx) => (
                    <li
                      key={lineIdx}
                      className={`flex items-start gap-3 body-3 max-w-[54ch] ${
                        lineIdx === offer.lines.length - 1
                          ? "text-[var(--text-primary)]"
                          : "text-[var(--text-secondary)]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                      />
                      <span>{line}</span>
                    </li>
                  ))}
                </ul>

                <div className="pt-2">
                  <a
                    href={getWhatsAppHref(offer.whatsappVariant)}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() =>
                      trackCtaEvent("cta_whatsapp", `offer_${offer.id}`)
                    }
                    className="btn-primary button-md inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-3 text-[var(--accent-ink)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--accent-hover)] active:scale-[0.98] sm:w-auto"
                  >
                    <WhatsappLogo
                      weight="fill"
                      aria-hidden="true"
                      className="h-5 w-5 shrink-0"
                    />
                    <span>{offer.buttonLabel}</span>
                  </a>
                </div>
              </div>
            </SubtleReveal>
          </section>
        );
      })}
    </>
  );
}
