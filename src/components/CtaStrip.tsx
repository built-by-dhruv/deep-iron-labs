"use client";

import { EnvelopeSimple, Phone } from "@phosphor-icons/react";
import {
  CONTACT,
  getCallHref,
  getEmailHref,
  trackCtaEvent,
} from "@/lib/contact";

interface CtaStripProps {
  section: string;
  showCopyables?: boolean;
  centered?: boolean;
  className?: string;
}

export function CtaStrip({
  section,
  showCopyables = true,
  centered = false,
  className = "",
}: CtaStripProps) {
  return (
    <div
      className={`flex flex-col gap-5 ${
        centered ? "items-center text-center" : "items-start"
      } ${className}`}
    >
      <div
        className={`flex flex-wrap items-center gap-3 ${
          centered ? "justify-center" : "justify-start"
        }`}
      >
        <a
          href={getCallHref()}
          onClick={() => trackCtaEvent("cta_call", section)}
          className="btn-primary button-md inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-[var(--accent-ink)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--accent-hover)] active:scale-[0.98]"
        >
          <Phone weight="fill" aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span>Call Dhruv</span>
        </a>

        <a
          href={getEmailHref()}
          onClick={() => trackCtaEvent("cta_email", section)}
          className="btn-secondary button-md inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-[var(--border-dim)] bg-[var(--bg-raised)] px-5 py-3 text-[var(--text-primary)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-mid)] hover:bg-[var(--bg-elevated)] active:scale-[0.98]"
        >
          <EnvelopeSimple weight="regular" aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span>Email me</span>
        </a>
      </div>

      {showCopyables && (
        <p className="caption-2 font-[family-name:var(--font-mono)] text-[var(--text-muted)]">
          <span className="select-all text-[var(--text-secondary)]">
            {CONTACT.phoneE164}
          </span>
          <span className="mx-3 text-[var(--border-mid)]">/</span>
          <span className="select-all text-[var(--text-secondary)]">
            {CONTACT.email}
          </span>
        </p>
      )}
    </div>
  );
}
