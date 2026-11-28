"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Copy, WarningCircle } from "@phosphor-icons/react";

let lastAnnouncedMessage = "";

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

export function CopyTextChip({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");
  const [announcement, setAnnouncement] = useState("");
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

    let message = ok ? `Copied ${label}` : "Copy failed";
    if (message === lastAnnouncedMessage) {
      message += "\u00A0";
    }
    lastAnnouncedMessage = message;

    setStatus(ok ? "copied" : "failed");
    setAnnouncement("");
    requestAnimationFrame(() => {
      setAnnouncement(message);
    });

    timerRef.current = window.setTimeout(() => {
      setStatus("idle");
      setAnnouncement("");
    }, 2200);
  }

  return (
    <span className="relative inline-flex items-center">
      <button
        type="button"
        onClick={handleCopy}
        aria-label={`Copy ${label}: ${value}`}
        data-copied={status === "copied" ? "" : undefined}
        data-failed={status === "failed" ? "" : undefined}
        className="group inline-flex min-h-12 items-center gap-2 rounded-lg border border-[var(--border-dim)] bg-[var(--bg-plate)] px-3 py-2 caption-2 text-[var(--text-secondary)] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:border-[var(--border-mid)] hover:bg-[var(--bg-raised)] hover:text-[var(--text-primary)] active:scale-[0.98]"
      >
        <span className="caption-4 text-[var(--text-muted)]">{label}:</span>
        <span className="font-[family-name:var(--font-mono)] caption-2 text-[var(--text-primary)] select-all">
          {value}
        </span>
        {status === "copied" ? (
          <Check
            weight="bold"
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[var(--accent-soft)]"
          />
        ) : status === "failed" ? (
          <WarningCircle
            weight="fill"
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[var(--accent)]"
          />
        ) : (
          <Copy
            weight="regular"
            aria-hidden="true"
            className="h-4 w-4 shrink-0 text-[var(--text-muted)] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:text-[var(--text-primary)]"
          />
        )}
      </button>
      <span
        role="status"
        className={`pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-md border border-[var(--border-mid)] bg-[var(--bg-raised)] px-3 py-1 caption-4 text-[var(--text-primary)] transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          status === "idle" ? "opacity-0" : "opacity-100"
        }`}
      >
        {announcement}
      </span>
    </span>
  );
}
