export const CONTACT = {
  phoneE164: "+918209482609",
  phoneWa: "918209482609",
  email: "builtbydhruv@gmail.com",
} as const;

const WA_DEFAULT_TEXT =
  "Hi%20Dhruv%2C%20I%20saw%20Deep%20Iron%20Labs.%20I%27m%20interested%20in%20%5Bprivate%20AI%20%2F%20MCP%5D.%20My%20situation%3A%20";

const WA_PRIVATE_AI_TEXT =
  "Hi%20Dhruv%2C%20I%20saw%20Deep%20Iron%20Labs.%20I%27m%20interested%20in%20private%20AI%20for%20our%20company%20documents.%20My%20situation%3A%20";

const WA_MCP_TEXT =
  "Hi%20Dhruv%2C%20I%20saw%20Deep%20Iron%20Labs.%20I%27m%20interested%20in%20MCP%20connections%20for%20our%20software.%20My%20situation%3A%20";

export function getWhatsAppHref(variant: "default" | "private_ai" | "mcp" = "default"): string {
  const text =
    variant === "private_ai"
      ? WA_PRIVATE_AI_TEXT
      : variant === "mcp"
        ? WA_MCP_TEXT
        : WA_DEFAULT_TEXT;
  return `https://wa.me/${CONTACT.phoneWa}?text=${text}`;
}

export function getCallHref(): string {
  return `tel:${CONTACT.phoneE164}`;
}

export function getEmailHref(): string {
  return `mailto:${CONTACT.email}?subject=Deep%20Iron%20Labs%20enquiry&body=Hi%20Dhruv%2C%0A%0AMy%20company%3A%0AWhat%20I%27m%20trying%20to%20solve%3A%0A`;
}

export type CtaEventName = "cta_whatsapp" | "cta_call" | "cta_email";

declare global {
  interface Window {
    plausible?: (
      eventName: string,
      options?: { props?: Record<string, string> }
    ) => void;
    gtag?: (
      command: string,
      eventName: string,
      params?: Record<string, string>
    ) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackCtaEvent(eventName: CtaEventName, section: string): void {
  if (typeof window === "undefined") return;

  window.plausible?.(eventName, { props: { section } });
  window.gtag?.("event", eventName, { section });
  window.dataLayer?.push({ event: eventName, section });

  window.dispatchEvent(
    new CustomEvent("dil:analytics", {
      detail: { event: eventName, section },
    })
  );
}
