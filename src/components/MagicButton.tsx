/**
 * MagicButton — premium animated CTA button
 * Features:
 *  • Shimmer sweep on hover (light beam crossing the button)
 *  • Soft glow ring that expands on hover
 *  • Spring scale on press
 *  • Arrow icon that slides right on hover
 */
"use client";

import { motion } from "framer-motion";
import { ArrowRight } from "@phosphor-icons/react";
import { getWhatsAppHref, trackCtaEvent } from "@/lib/contact";
import { useSafeReducedMotion } from "@/lib/useSafeReducedMotion";

export function MagicButton({
  label,
  variant,
  size = "md",
  className = "",
}: {
  label: string;
  variant: "mcp" | "private_ai";
  size?: "md" | "lg";
  className?: string;
}) {
  const reduced = useSafeReducedMotion();
  const href = getWhatsAppHref(variant);

  const base =
    size === "lg"
      ? "button-md min-h-14 px-7 py-4 text-base"
      : "button-sm min-h-11 px-5 py-2.5 text-sm";

  if (reduced) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackCtaEvent("cta_whatsapp", `hero_${variant}`)}
        className={`inline-flex items-center justify-center gap-2.5 rounded-lg border border-[var(--border-mid)] bg-[var(--bg-plate)] text-[var(--text-primary)] hover:border-[var(--accent)] hover:text-[var(--accent-soft)] ${base} ${className}`}
      >
        <span>{label}</span>
        <ArrowRight weight="bold" aria-hidden className="h-3.5 w-3.5" />
      </a>
    );
  }

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackCtaEvent("cta_whatsapp", `hero_${variant}`)}
      className={`group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-lg border border-[var(--border-mid)] bg-[var(--bg-plate)] text-[var(--text-primary)] ${base} ${className}`}
      whileHover={{ borderColor: "rgba(201,162,78,0.7)" }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", damping: 20, stiffness: 300 }}
    >
      {/* Shimmer sweep */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-20deg]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(201,162,78,0.18) 50%, transparent 100%)",
          width: "60%",
        }}
        initial={{ x: "-100%" }}
        whileHover={{ x: "280%" }}
        transition={{ duration: 0.55, ease: [0.4, 0, 0.2, 1] }}
      />

      {/* Glow halo */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-lg"
        initial={{ boxShadow: "0 0 0 0 rgba(201,162,78,0)" }}
        whileHover={{ boxShadow: "0 0 24px 2px rgba(201,162,78,0.22), inset 0 0 12px 0 rgba(201,162,78,0.06)" }}
        transition={{ duration: 0.3 }}
      />

      <span className="relative transition-colors duration-200 group-hover:text-[var(--accent-soft)]">
        {label}
      </span>
      <motion.span
        className="relative"
        initial={{ x: 0 }}
        whileHover={{ x: 3 }}
        transition={{ type: "spring", damping: 20, stiffness: 300 }}
      >
        <ArrowRight
          weight="bold"
          aria-hidden
          className="h-3.5 w-3.5 transition-colors duration-200 group-hover:text-[var(--accent-soft)]"
        />
      </motion.span>
    </motion.a>
  );
}

/* ─── Gold primary button (WhatsApp CTA) with animated glow ─── */
export function GoldButton({
  label,
  variant,
  icon,
  size = "md",
  className = "",
}: {
  label: string;
  variant: "mcp" | "private_ai";
  icon?: React.ReactNode;
  size?: "md" | "lg";
  className?: string;
}) {
  const reduced = useSafeReducedMotion();
  const href = getWhatsAppHref(variant);

  const base =
    size === "lg"
      ? "button-md min-h-14 px-7 py-4 text-base"
      : "button-sm min-h-12 px-5 py-3 text-sm";

  if (reduced) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackCtaEvent("cta_whatsapp", `offer_${variant}`)}
        className={`inline-flex items-center justify-center gap-2 rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] hover:bg-[var(--accent-hover)] ${base} ${className}`}
      >
        {icon}
        <span>{label}</span>
      </a>
    );
  }

  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackCtaEvent("cta_whatsapp", `offer_${variant}`)}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-lg bg-[var(--accent)] text-[var(--accent-ink)] ${base} ${className}`}
      whileHover={{ backgroundColor: "var(--accent-hover)" }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", damping: 20, stiffness: 300 }}
    >
      {/* Shimmer sweep */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -translate-x-full skew-x-[-15deg]"
        style={{
          background:
            "linear-gradient(90deg, transparent 0%, rgba(255,255,255,0.28) 50%, transparent 100%)",
          width: "50%",
        }}
        initial={{ x: "-100%" }}
        whileHover={{ x: "300%" }}
        transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
      />

      {/* Outer glow ring */}
      <motion.span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-lg"
        initial={{ boxShadow: "0 0 0 0 rgba(201,162,78,0)" }}
        whileHover={{ boxShadow: "0 0 32px 6px rgba(201,162,78,0.35)" }}
        transition={{ duration: 0.3 }}
      />

      {icon && <span className="relative shrink-0">{icon}</span>}
      <span className="relative font-semibold">{label}</span>
    </motion.a>
  );
}
