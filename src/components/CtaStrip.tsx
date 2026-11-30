"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, EnvelopeSimple, Phone } from "@phosphor-icons/react";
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

function legacyCopy(text: string): boolean {
  const previousFocus = document.activeElement as HTMLElement | null;
  const field = Object.assign(document.createElement("textarea"), { value: text });
  field.setAttribute("readonly", "");
  field.style.cssText =
    "position:fixed;inset-block-start:0;opacity:0;pointer-events:none;";
  document.body.append(field);
  field.select();
  try {
    return document.execCommand("copy");
  } catch {
    return false;
  } finally {
    field.remove();
    previousFocus?.focus({ preventScroll: true });
  }
}

function CopyableChip({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current !== null) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, []);

  async function handleCopy() {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
    }

    let ok = false;
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(value);
        ok = true;
      } else {
        ok = legacyCopy(value);
      }
    } catch {
      ok = legacyCopy(value);
    }

    if (ok) {
      setCopied(true);
      timerRef.current = window.setTimeout(() => {
        setCopied(false);
      }, 2000);
    }
  }

  return (
    <button
      type="button"
      onClick={handleCopy}
      aria-label={`Copy ${label}: ${value}`}
      data-copied={copied ? "" : undefined}
      className="group inline-flex min-h-10 items-center gap-2 rounded-lg border border-[var(--border-dim)] bg-[var(--bg-plate)] px-3 py-1.5 font-[family-name:var(--font-mono)] caption-2 text-[var(--text-secondary)] transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-mid)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)] active:scale-[0.98]"
    >
      <span className="break-all sm:break-normal">{value}</span>
      {copied ? (
        <span className="inline-flex items-center gap-1 text-[var(--accent-soft)]">
          <Check weight="bold" aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
          <span className="font-[family-name:var(--font-sans)] caption-4">
            Copied
          </span>
        </span>
      ) : (
        <Copy
          weight="regular"
          aria-hidden="true"
          className="h-3.5 w-3.5 shrink-0 text-[var(--text-muted)] transition-colors duration-200 group-hover:text-[var(--text-primary)]"
        />
      )}
      <span className="sr-only" aria-live="polite">
        {copied ? `Copied ${label}` : ""}
      </span>
    </button>
  );
}

export function CtaStrip({
  section,
  showCopyables = true,
  centered = false,
  className = "",
}: CtaStripProps) {
  return (
    <div
      className={`flex flex-col gap-4 sm:gap-5 ${
        centered ? "items-center text-center" : "items-start"
      } ${className}`}
    >
      <div
        className={`flex w-full flex-col items-stretch gap-3 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center ${
          centered ? "sm:justify-center" : "sm:justify-start"
        }`}
      >
        <a
          href={getCallHref()}
          onClick={() => trackCtaEvent("cta_call", section)}
          className="btn-primary button-md inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-[var(--accent-ink)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--accent-hover)] active:scale-[0.98] sm:w-auto"
        >
          <Phone weight="fill" aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span>Call</span>
        </a>

        <a
          href={getEmailHref()}
          onClick={() => trackCtaEvent("cta_email", section)}
          className="btn-secondary button-md inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-dim)] bg-[var(--bg-raised)] px-5 py-3 text-[var(--text-primary)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-mid)] hover:bg-[var(--bg-elevated)] active:scale-[0.98] sm:w-auto"
        >
          <EnvelopeSimple weight="regular" aria-hidden="true" className="h-4 w-4 shrink-0" />
          <span>Email</span>
        </a>
      </div>

      {showCopyables && (
        <div
          className={`flex flex-wrap items-center gap-2 ${
            centered ? "justify-center" : "justify-start"
          }`}
        >
          <CopyableChip label="phone" value={CONTACT.phoneE164} />
          <CopyableChip label="email" value={CONTACT.email} />
        </div>
      )}
    </div>
  );
}
