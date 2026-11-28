# Deep Iron Labs — Website Architecture & Content Map

Complete map of every section, component, illustration, and copy location in this repository so any AI or developer can immediately find what is written where.

---

## 1. Visual Page Flow (Top to Bottom)

```text
+-------------------------------------------------------------------------+
| [FloatingNav]  Deep Iron Labs | Services | Watch | FAQ | [Talk to Dhruv]  |
+-------------------------------------------------------------------------+
| HERO 1: Software Integration (#000000 + AmbientParticles)               |
|  Left (5 cols): HERO_COPY.headlineA + subhead + "Connect my software ->"|
|  Right (7 cols): SoftwareIntegrationVisual (YOU -> AI -> SOFTWARE)      |
+-------------------------------------------------------------------------+
| HERO 2: Private AI (#181818)                                            |
|  Left (7 cols): PrivateAiBuildingVisual (STAFF -> AI -> DOCS | X GPT/Cl)|
|  Right (5 cols): SECONDARY_HERO_COPY.headline + subhead + "Build..."    |
+-------------------------------------------------------------------------+
| TAGLINE REVEAL (#131209)                                                |
|  Word-by-word scroll reveal: TAGLINE_REVEAL                             |
+-------------------------------------------------------------------------+
| 01 / SOFTWARE INTEGRATION (#offers, #000000)                            |
|  Left: McpBridgeIllustration | Right: OFFERS[0] (MCP copy + CTA)        |
+-------------------------------------------------------------------------+
| 02 / PRIVATE AI (#private-ai, #181818)                                  |
|  Left: OFFERS[1] (Private AI copy + CTA) | Right: PrivateAiIllustration |
+-------------------------------------------------------------------------+
| 03 / CONTEXT (#proof, #000000)                                          |
|  "Why sovereign AI and MCP" + VideoTheatre (3 VIDEO_EMBEDS)               |
+-------------------------------------------------------------------------+
| 04 / FAQ (#faq, #181818)                                                |
|  "Common questions" + FaqAccordion (FAQ_ITEMS)                          |
+-------------------------------------------------------------------------+
| FINAL CTA (#final-cta, #131209)                                         |
|  Headline + CtaStrip (WhatsApp / Call / Email + copyable Phone & Email) |
+-------------------------------------------------------------------------+
| FOOTER (#000000)                                                        |
|  "Deep Iron Labs" + privacy note (padded right for floating button)     |
+-------------------------------------------------------------------------+
| [StickyMobileBar] Mobile: WhatsApp + Call | Desktop: Floating WhatsApp  |
+-------------------------------------------------------------------------+
```

```mermaid
flowchart TD
  Nav["FloatingNav (src/components/FloatingNav.tsx)"] --> Hero1["Hero 1: Software Integration (#000000)"]
  Hero1 --> Hero2["Hero 2: Private AI (#181818)"]
  Hero2 --> Problems["01 / THE PROBLEM (#problems)"]
  Problems --> Tagline["TaglineReveal (Word-by-word scroll reveal)"]
  Tagline --> Offer1["02 / PRIVATE AI (#offers)"]
  Offer1 --> Offer2["03 / SOFTWARE INTEGRATION (#mcp)"]
  Offer2 --> Proof["04 / CONTEXT (#proof — VideoTheatre & Links)"]
  Proof --> Process["05 / PROCESS (#how-it-works)"]
  Process --> FAQ["06 / FAQ (#faq)"]
  FAQ --> FinalCTA["Final CTA (#final-cta — CtaStrip)"]
  FinalCTA --> Footer["Footer"]
```

---

## 2. Section-by-Section Content & File Map

| Section / Element | Anchor ID | Background | Component / File | Copy Source (`src/lib/content.ts` or `contact.ts`) |
| --- | --- | --- | --- | --- |
| **Floating Top Nav** | — | `#181818/85` blur | `src/components/FloatingNav.tsx` | Hardcoded nav links (`#offers`, `#proof`, `#how-it-works`, `#faq`, `#final-cta`) |
| **Hero 1 (Software Integration)** | `#top` | `#000000` | `src/app/page.tsx`, `AmbientParticles.tsx`, `HeroActionLink.tsx`, `SoftwareIntegrationVisual` in `HeroStoryVisuals.tsx` | `HERO_COPY.headlineA`, `HERO_COPY.subhead` |
| **Hero 2 (Private AI)** | — | `#181818` | `src/app/page.tsx`, `HeroActionLink.tsx`, `PrivateAiBuildingVisual` in `HeroStoryVisuals.tsx` | `SECONDARY_HERO_COPY.headline`, `SECONDARY_HERO_COPY.subhead` |
| **Tagline Reveal** | — | `#131209` | `src/components/TaglineReveal.tsx` | `TAGLINE_REVEAL` |
| **01 / Software Integration** | `#offers` | `#000000` | `src/components/OfferCards.tsx`, `McpBridgeIllustration` in `OfferIllustrations.tsx` | `OFFERS[0]` |
| **02 / Private AI** | `#private-ai` | `#181818` | `src/components/OfferCards.tsx`, `PrivateAiIllustration` in `OfferIllustrations.tsx` | `OFFERS[1]` |
| **03 / Context (Videos)** | `#proof` | `#000000` | `src/components/VideoTheatre.tsx`, `src/app/page.tsx` | `VIDEO_EMBEDS` (3 YouTube embeds: Satya Nadella, Theodora Chu / Anthropic, Jensen Huang) |
| **04 / FAQ** | `#faq` | `#181818` | `src/components/FaqAccordion.tsx` | `FAQ_ITEMS` (4 questions) |
| **Final CTA** | `#final-cta` | `#131209` | `src/components/CtaStrip.tsx`, `src/components/CopyTextChip.tsx` | Headline in `src/app/page.tsx`; links/phone/email in `src/lib/contact.ts` |
| **Footer** | — | `#000000` | `src/app/page.tsx` | Brand name & analytics privacy note in `src/app/page.tsx` |
| **Sticky Bar / Floating WhatsApp** | — | `#181818/95` / `#C9A24E` | `src/components/StickyMobileBar.tsx` | `getWhatsAppHref`, `getCallHref` from `src/lib/contact.ts` |

---

## 3. Repository File Structure

```text
e:\Agency\Potfolio\Company_site
├── .github/workflows/deploy.yml       # GitHub Actions workflow to build & deploy ./out to GitHub Pages
├── next.config.ts                     # Static export config (output: "export", trailingSlash: true, unoptimized images)
├── eslint.config.mjs                  # ESLint config (ignores .next, out, .agents)
├── public/
│   └── .nojekyll                      # Prevents GitHub Pages Jekyll from ignoring _next/
└── src/
    ├── app/
    │   ├── globals.css                # Color palette, Geist typography classes, SVG flow keyframes, FAQ transitions
    │   ├── icon.svg                   # Site favicon
    │   ├── layout.tsx                 # Root HTML, Geist & Geist Mono fonts, metadata, StickyMobileBar, AnalyticsScripts
    │   ├── not-found.tsx              # Custom 404 page
    │   ├── opengraph-image.tsx        # Static-exported 1200x630 Open Graph PNG
    │   └── page.tsx                   # Main single-page layout assembling all sections
    ├── components/
    │   ├── AmbientParticles.tsx       # Bounded Hero background particle canvas (pauses off-screen & on reduced motion)
    │   ├── AnalyticsScripts.tsx       # Optional Plausible / cookie-light GA4 script loader
    │   ├── CopyTextChip.tsx           # Click-to-copy button for Phone & Email
    │   ├── CtaStrip.tsx               # WhatsApp + Call + Email button row + optional copy chips
    │   ├── FaqAccordion.tsx           # Native <details>/<summary> animated FAQ list
    │   ├── FloatingNav.tsx            # Centered floating navbar + full-height mobile drawer
    │   ├── HeroActionLink.tsx         # Hero action buttons ("Connect my software ->", "Build my private AI ->")
    │   ├── HeroStoryVisuals.tsx       # SoftwareIntegrationVisual & PrivateAiBuildingVisual 2D animated SVGs
    │   ├── MotionProvider.tsx         # Framer Motion reduced-motion wrapper & SubtleReveal scroll entrance
    │   ├── OfferCards.tsx             # Renders 02 / PRIVATE AI and 03 / SOFTWARE INTEGRATION sections
    │   ├── OfferIllustrations.tsx     # PrivateAiIllustration & McpBridgeIllustration 2D SVGs
    │   ├── StickyMobileBar.tsx        # Mobile sticky bottom bar (WhatsApp + Call) & desktop floating WhatsApp pill
    │   ├── TaglineReveal.tsx          # Word-by-word scroll-triggered opacity reveal section
    │   └── VideoTheatre.tsx           # Lazy click-to-play YouTube embed stage + playlist rail
    └── lib/
        ├── contact.ts                 # Phone placeholders (PHONE_E164 / PHONE_WA), email, CTA href builders, analytics events
        └── content.ts                 # All editable marketing copy, videos, links, steps, and FAQ items
```

---

## 4. Quick Edit Guide for Future AI Prompts

- **To change any text, headlines, offers, videos, or FAQs**: Edit `src/lib/content.ts`.
- **To update the phone number or email**: Edit `CONTACT` in `src/lib/contact.ts`.
- **To change colors or font scale classes**: Edit `src/app/globals.css` (`#000000`, `#131209`, `#181818`, `#1F1F1F`, `#272727`, `#313131`, accent `#C9A24E`).
- **To edit the two main 2D illustrations**: Edit `src/components/HeroStoryVisuals.tsx`.
- **To build for GitHub Pages**: Run `pnpm build` — static HTML/CSS/JS output is written to `out/`.
