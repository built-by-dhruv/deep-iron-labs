"use client";

import { MagicButton } from "@/components/MagicButton";

export function HeroActionLink({
  label,
  variant,
}: {
  label: string;
  variant: "mcp" | "private_ai";
}) {
  return <MagicButton label={label} variant={variant} />;
}
