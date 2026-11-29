import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";
import { SmoothScrollProvider } from "@/components/SmoothScrollProvider";
import { StickyMobileBar } from "@/components/StickyMobileBar";
import { AnalyticsScripts } from "@/components/AnalyticsScripts";
import { HERO_COPY } from "@/lib/content";

const geist = Geist({
  variable: "--font-geist",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://deepironlabs.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "Deep Iron Labs — Private AI & MCP Connections by Dhruv",
  description:
    "Private AI systems for company documents and MCP connections for business software. Built by Dhruv to run where you control it, without sending confidential data to outside AI services.",
  openGraph: {
    type: "website",
    locale: "en_IN",
    siteName: "Deep Iron Labs",
    title: HERO_COPY.headlineA,
    description:
      "Private AI systems and MCP connections built by Dhruv for companies that can't gamble with confidential information.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Deep Iron Labs — Private AI & MCP Connections",
    description:
      "Private AI for company knowledge and MCP connections for business software. Message Dhruv directly.",
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#000000",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geist.variable} ${geistMono.variable} dark`}
    >
      <head>
        <meta name="color-scheme" content="dark" />
      </head>
      <body className="min-h-screen bg-[var(--bg-void)] text-[var(--text-primary)] antialiased pb-24 md:pb-0">
        <MotionProvider>
          <SmoothScrollProvider>
            {children}
            <StickyMobileBar />
          </SmoothScrollProvider>
        </MotionProvider>
        <AnalyticsScripts />
      </body>
    </html>
  );
}
