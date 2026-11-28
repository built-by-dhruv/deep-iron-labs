"use client";

import { ArrowRight } from "@phosphor-icons/react";
import { getWhatsAppHref, trackCtaEvent } from "@/lib/contact";

export function HeroActionLink({
  label,
  variant,
}: {
  label: string;
  variant: "mcp" | "private_ai";
}) {
  return (
    <a
      href={getWhatsAppHref(variant)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackCtaEvent("cta_whatsapp", `hero_${variant}`)}
      className="button-sm inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-mid)] bg-[var(--bg-plate)] px-4 py-2.5 text-[var(--text-primary)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--accent)] hover:bg-[var(--bg-raised)] hover:text-[var(--accent-soft)] active:scale-[0.98] sm:w-auto"
    >
      <span>{label}</span>
      <ArrowRight weight="bold" aria-hidden="true" className="h-3.5 w-3.5" />
    </a>
  );
}
