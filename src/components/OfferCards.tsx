"use client";

import { WhatsappLogo } from "@phosphor-icons/react";
import { OFFERS } from "@/lib/content";
import { GoldButton } from "@/components/MagicButton";
import {
  StaggerParent,
  StaggerChild,
  ScaleIn,
} from "@/components/MotionProvider";
import { PlateBg, VoidBg } from "@/components/BackgroundLayers";
import {
  McpBridgeIllustration,
  PrivateAiIllustration,
} from "./OfferIllustrations";

export function OfferCards() {
  return (
    <>
      {OFFERS.map((offer, idx) => {
        const isSecond = idx === 1;
        const leadLine = offer.lines[0];
        const bulletLines = offer.lines.slice(1, -1);
        const outcomeLine = offer.lines[offer.lines.length - 1];

        return (
          <section
            key={offer.id}
            id={idx === 0 ? "offers" : "private-ai"}
            className="relative overflow-clip border-t border-[var(--border-dim)] bg-[var(--bg-void)] py-10 sm:py-28"
          >
            {/* Unified section background */}
            {isSecond ? <PlateBg /> : <VoidBg />}

            <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
              <div className="grid items-center gap-6 sm:gap-12 lg:grid-cols-12">
                  {/* Illustration — scales in with blur */}
                  <ScaleIn
                    delay={0.1}
                    className={`order-2 lg:col-span-5 ${
                      isSecond ? "lg:order-2" : "lg:order-1"
                    }`}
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
                    className={`order-1 space-y-4 sm:space-y-6 lg:col-span-7 ${
                      isSecond ? "lg:order-1" : "lg:order-2"
                    }`}
                  >
                    <StaggerChild>
                      <h2 className="heading-3 text-[var(--text-primary)]">
                        {offer.title}
                      </h2>
                    </StaggerChild>

                    <StaggerChild className="space-y-4">
                      {leadLine && (
                        <p className="body-2 max-w-[54ch] text-[var(--text-primary)]">
                          {leadLine}
                        </p>
                      )}

                      {bulletLines.length > 0 && (
                        <ul className="space-y-2.5">
                          {bulletLines.map((line, lineIdx) => (
                            <li
                              key={lineIdx}
                              className="flex items-start gap-3 body-3 max-w-[54ch] text-[var(--text-secondary)]"
                            >
                              <span
                                aria-hidden="true"
                                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                              />
                              <span>{line}</span>
                            </li>
                          ))}
                        </ul>
                      )}

                      {outcomeLine && (
                        <div className="flex max-w-[54ch] items-stretch gap-3 rounded-xl border border-[var(--border-mid)] bg-[var(--bg-raised)]/65 px-4 py-3">
                          <span
                            aria-hidden="true"
                            className="w-0.5 shrink-0 rounded-full bg-[var(--accent)]"
                          />
                          <p className="body-2 text-[var(--text-primary)]">
                            {outcomeLine}
                          </p>
                        </div>
                      )}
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
            </div>
          </section>
        );
      })}
    </>
  );
}
