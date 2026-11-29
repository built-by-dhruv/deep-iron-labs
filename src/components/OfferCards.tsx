"use client";

import { WhatsappLogo } from "@phosphor-icons/react";
import { OFFERS } from "@/lib/content";
import { GoldButton } from "@/components/MagicButton";
import {
  StaggerParent,
  StaggerChild,
  ScaleIn,
  SlideIn,
  SplitReveal,
  FadeUp,
} from "@/components/MotionProvider";
import { PlateBg, VoidBg } from "@/components/BackgroundLayers";
import {
  LottieOrbitalBackground,
  LottieSparkBadge,
} from "@/components/LottieBackground";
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
            className={`relative scroll-mt-24 overflow-hidden border-t border-[var(--border-dim)] py-14 sm:py-28 ${
              isSecond ? "bg-[var(--bg-plate)]" : "bg-[var(--bg-void)]"
            }`}
          >
            {/* Per-section background */}
            {isSecond ? <PlateBg /> : <VoidBg />}
            <LottieOrbitalBackground opacity={isSecond ? 0.55 : 0.7} />

            <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-12 sm:px-8 lg:grid-cols-12">
              {/* Illustration — scales in with blur */}
              <ScaleIn
                delay={0.1}
                className={isSecond ? "lg:order-2 lg:col-span-5" : "lg:col-span-5"}
              >
                {offer.id === "private-ai" ? (
                  <PrivateAiIllustration />
                ) : (
                  <McpBridgeIllustration />
                )}
              </ScaleIn>

              {/* Text — stagger children */}
              <StaggerParent
                delay={0.15}
                className={`space-y-6 ${
                  isSecond ? "lg:order-1 lg:col-span-7" : "lg:col-span-7"
                }`}
              >
                <StaggerChild>
                  <div className="space-y-4">
                    <p className="caption-4 inline-flex items-center gap-2 uppercase tracking-widest text-[var(--accent)]">
                      <LottieSparkBadge className="h-4 w-4" />
                      <span>{offer.eyebrow}</span>
                    </p>
                    <h2 className="heading-3 text-[var(--text-primary)]">
                      {offer.title}
                    </h2>
                  </div>
                </StaggerChild>

                <StaggerChild>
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
                </StaggerChild>

                <StaggerChild className="pt-2">
                  <GoldButton
                    label={offer.buttonLabel}
                    variant={offer.whatsappVariant}
                    icon={
                      <WhatsappLogo
                        weight="fill"
                        aria-hidden
                        className="h-5 w-5 shrink-0"
                      />
                    }
                    className="w-full sm:w-auto"
                  />
                </StaggerChild>
              </StaggerParent>
            </div>
          </section>
        );
      })}
    </>
  );
}
