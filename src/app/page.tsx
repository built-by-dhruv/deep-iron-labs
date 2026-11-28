import {
  FAQ_ITEMS,
  HERO_COPY,
  SECONDARY_HERO_COPY,
  TAGLINE_REVEAL,
  VIDEO_EMBEDS,
} from "@/lib/content";
import { CtaStrip } from "@/components/CtaStrip";
import { AmbientParticles } from "@/components/AmbientParticles";
import { FaqAccordion } from "@/components/FaqAccordion";
import { FloatingNav } from "@/components/FloatingNav";
import { HeroActionLink } from "@/components/HeroActionLink";
import {
  PrivateAiBuildingVisual,
  SoftwareIntegrationVisual,
} from "@/components/HeroStoryVisuals";
import { SubtleReveal } from "@/components/MotionProvider";
import { OfferCards } from "@/components/OfferCards";
import { TaglineReveal } from "@/components/TaglineReveal";
import { VideoTheatre } from "@/components/VideoTheatre";

export default function HomePage() {
  return (
    <div id="top" className="relative flex min-h-screen flex-col bg-[var(--bg-void)]">
      <a
        href="#main-content"
        className="button-sm sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-[var(--accent-ink)]"
      >
        Skip to content
      </a>

      <FloatingNav />

      <main id="main-content" tabIndex={-1} className="flex-1">
        {/* ── Hero 1: Software Integration ── */}
        <section className="relative overflow-hidden pb-14 pt-8 sm:pb-28 sm:pt-20">
          <AmbientParticles />
          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-10 sm:px-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-5">
              <h1 className="heading-2 hero-heading-gradient">
                {HERO_COPY.headlineA}
              </h1>
              <p className="body-3 max-w-[50ch] text-[var(--text-secondary)]">
                {HERO_COPY.subhead}
              </p>
              <div>
                <HeroActionLink label="Connect my software" variant="mcp" />
              </div>
            </div>

            <div className="lg:col-span-7">
              <SoftwareIntegrationVisual />
            </div>
          </div>
        </section>

        {/* ── Hero 2: Private AI ── */}
        <section className="border-t border-[var(--border-dim)] bg-[var(--bg-plate)] py-14 sm:py-28">
          <SubtleReveal className="mx-auto grid max-w-7xl items-center gap-8 px-4 sm:gap-10 sm:px-8 lg:grid-cols-12">
            <div className="lg:order-2 lg:col-span-5 space-y-6">
              <h2 className="heading-2 hero-heading-gradient">
                {SECONDARY_HERO_COPY.headline}
              </h2>
              <p className="body-3 max-w-[50ch] text-[var(--text-secondary)]">
                {SECONDARY_HERO_COPY.subhead}
              </p>
              <div>
                <HeroActionLink
                  label="Build my private AI"
                  variant="private_ai"
                />
              </div>
            </div>

            <div className="lg:order-1 lg:col-span-7">
              <PrivateAiBuildingVisual />
            </div>
          </SubtleReveal>
        </section>

        {/* ── Mandatory Tagline Reveal (B11) ── */}
        <TaglineReveal text={TAGLINE_REVEAL} />

        {/* ── Two Separate Capability Sections (01 Private AI, 02 Software Integration) ── */}
        <OfferCards />

        {/* ── Industry Context ── */}
        <section
          id="proof"
          className="scroll-mt-24 border-t border-[var(--border-dim)] bg-[var(--bg-void)] py-14 sm:py-24"
        >
          <SubtleReveal className="mx-auto max-w-7xl space-y-8 px-4 sm:space-y-12 sm:px-8">
            <div className="max-w-[680px] space-y-3">
              <p className="caption-4 uppercase tracking-wider text-[var(--text-muted)]">
                03 / CONTEXT
              </p>
              <h2 className="heading-3 text-[var(--text-primary)]">
                Why sovereign AI and MCP
              </h2>
            </div>

            <VideoTheatre videos={VIDEO_EMBEDS} />
          </SubtleReveal>
        </section>

        {/* ── FAQ ── */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="scroll-mt-24 border-t border-[var(--border-dim)] bg-[var(--bg-plate)] py-14 sm:py-24"
        >
          <SubtleReveal className="mx-auto grid max-w-7xl gap-8 px-4 sm:gap-12 sm:px-8 lg:grid-cols-12">
            <div className="space-y-3 lg:col-span-4">
              <p className="caption-4 uppercase tracking-wider text-[var(--text-muted)]">
                04 / FAQ
              </p>
              <h2 id="faq-heading" className="heading-3 text-[var(--text-primary)]">
                Common questions
              </h2>
            </div>

            <div className="lg:col-span-8">
              <FaqAccordion items={FAQ_ITEMS} />
            </div>
          </SubtleReveal>
        </section>

        {/* ── Final CTA ── */}
        <section
          id="final-cta"
          className="scroll-mt-24 border-t border-[var(--border-dim)] bg-[var(--bg-warm)] py-16 sm:py-24"
        >
          <SubtleReveal className="mx-auto flex max-w-3xl flex-col items-center space-y-8 px-4 text-center sm:px-8">
            <h2 className="heading-2 text-[var(--text-primary)]">
              It&apos;s time to put AI to work.
            </h2>

            <CtaStrip section="final_cta" showCopyables centered />
          </SubtleReveal>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-[var(--border-dim)] bg-[var(--bg-void)] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 px-6 text-center sm:flex-row sm:gap-4 sm:px-8">
          <p className="caption-1 text-[var(--text-secondary)]">
            Deep Iron Labs
          </p>
          <span aria-hidden="true" className="hidden text-[var(--border-mid)] sm:inline">
            &middot;
          </span>
          <p className="caption-2 text-[var(--text-muted)]">
            Private AI &amp; Business Software Integration
          </p>
          <span aria-hidden="true" className="hidden text-[var(--border-mid)] sm:inline">
            &middot;
          </span>
          <p className="caption-5 text-[var(--text-muted)]">&copy; 2026</p>
        </div>
      </footer>
    </div>
  );
}
