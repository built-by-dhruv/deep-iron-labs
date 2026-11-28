export interface VideoEmbedItem {
  id: string;
  youtubeId: string;
  title: string;
  speaker: string;
  source: string;
  useFor: string;
  isShort?: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const HERO_COPY = {
  headlineA:
    "What If ChatGPT Could Use Your Business Software?",
  subhead:
    "Your stock, orders, customers and business records — accessible through a simple conversation with AI.",
  microline: "No forms. Direct WhatsApp, call, or email.",
} as const;

export const SECONDARY_HERO_COPY = {
  headline:
    "Use AI Without Putting Your Company Data at Risk",
  subhead:
    "Give your employees an AI assistant that can read company documents and answer questions while keeping your data under your control.",
} as const;

export const TAGLINE_REVEAL =
  "Bringing AI into the way you work.";

export const OFFERS = [
  {
    id: "mcp-connections",
    eyebrow: "01 / SOFTWARE INTEGRATION",
    title:
      "Your business software couldn't talk to ChatGPT or Claude. Now it can.",
    lines: [
      "We connect them using MCP.",
      "Check stock. Find orders. Track sales. Create purchase orders.",
      "All by simply asking ChatGPT or Claude. No need to open your business software.",
    ],
    buttonLabel: "Ask about MCP",
    whatsappVariant: "mcp" as const,
  },
  {
    id: "private-ai",
    eyebrow: "02 / PRIVATE AI",
    title:
      "Your company documents weren't safe to use with ChatGPT or Claude. Now they are.",
    lines: [
      "We build private AI that runs on your servers or private cloud.",
      "Ask questions. Find answers. Search thousands of documents.",
      "Get answers with links to the exact source document.",
      "Your company data stays yours.",
    ],
    buttonLabel: "Ask about Private AI",
    whatsappVariant: "private_ai" as const,
  },
] as const;

export const VIDEO_EMBEDS: readonly VideoEmbedItem[] = [
  {
    id: "satya-build-2025",
    youtubeId: "ceV3RsG946s",
    title: "Microsoft Build 2025 Opening Keynote: Agentic web and MCP",
    speaker: "Satya Nadella, Microsoft CEO",
    source: "Microsoft (YouTube)",
    useFor: "MCP",
  },
  {
    id: "theodora-chu-mcp",
    youtubeId: "x-8pBqWiTzk",
    title: "MCP: Origins and Requests for Startups",
    speaker: "Theodora Chu, Anthropic MCP Product Manager",
    source: "AI Engineer",
    useFor: "MCP",
  },
  {
    id: "jensen-wgs-sovereign",
    youtubeId: "Y1pHXV7E4xY",
    title: "Every country needs its own AI (World Governments Summit)",
    speaker: "Jensen Huang, NVIDIA CEO",
    source: "World Governments Summit",
    useFor: "Private AI",
  },
];

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    id: "see-data",
    question: "Will you see our data?",
    answer:
      "The system is built to run inside an environment you control. Confidentiality terms are agreed before anything is shared.",
  },
  {
    id: "compliant",
    question: "Is it compliant?",
    answer:
      "Hosting location, access controls, retention, and contracts all matter. The architecture is designed for your compliance advisor to sign off.",
  },
  {
    id: "chatgpt-enterprise",
    question: "Why not just buy ChatGPT Enterprise?",
    answer:
      "For many teams that is enough. Private AI makes sense when documents cannot leave your network, or when you need direct connections to internal software.",
  },
  {
    id: "cost",
    question: "What does it cost?",
    answer:
      "Depends on scope. Price is fixed in writing after the first call.",
  },
];
