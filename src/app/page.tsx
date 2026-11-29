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
import {
  SubtleReveal,
  FadeUp,
  StaggerParent,
  StaggerChild,
  ScaleIn,
  SlideIn,
  SplitReveal,
} from "@/components/MotionProvider";
import { OfferCards } from "@/components/OfferCards";
import { ScrollProgress } from "@/components/ScrollProgress";
import { TaglineReveal } from "@/components/TaglineReveal";
import { VideoTheatre } from "@/components/VideoTheatre";
import {
  HeroBg,
  PlateBg,
  VoidBg,
  WarmBg,
} from "@/components/BackgroundLayers";
import { VantaBackground } from "@/components/VantaBackground";
import { LottieSparkBadge } from "@/components/LottieBackground";

export default function HomePage() {
  return (
    <div id="top" className="relative flex min-h-screen flex-col bg-[var(--bg-void)]">
      <a
        href="#main-content"
        className="button-sm sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-[var(--accent)] focus:px-4 focus:py-2 focus:text-[var(--accent-ink)]"
      >
        Skip to content
      </a>

      <ScrollProgress />
      <FloatingNav />

      <main id="main-content" tabIndex={-1} className="flex-1">

        {/* ── Hero 1: Software Integration ── */}
        <section className="relative overflow-hidden pb-16 pt-10 sm:pb-32 sm:pt-24">
          <HeroBg />
          <VantaBackground variant="net" opacity={0.65} />
          <AmbientParticles />

          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:gap-12 sm:px-8 lg:grid-cols-12">

            {/* Text side — staggered word + line reveals */}
            <StaggerParent className="space-y-7 lg:col-span-5" delay={0.1}>
              <StaggerChild>
                <p className="caption-4 inline-flex items-center gap-2 uppercase tracking-[0.2em] text-[var(--accent)]">
                  <LottieSparkBadge className="h-5 w-5" />
                  <span>Deep Iron Labs</span>
                </p>
              </StaggerChild>

              <StaggerChild>
                <h1 className="heading-2 hero-heading-gradient">
                  {HERO_COPY.headlineA}
                </h1>
              </StaggerChild>

              <StaggerChild>
                <p className="body-3 max-w-[50ch] text-[var(--text-secondary)]">
                  {HERO_COPY.subhead}
                </p>
              </StaggerChild>

              <StaggerChild>
                <div className="space-y-3">
                  <HeroActionLink label="Connect my software" variant="mcp" />
                  <p className="caption-2 text-[var(--text-muted)]">
                    {HERO_COPY.microline}
                  </p>
                </div>
              </StaggerChild>
            </StaggerParent>

            {/* Visual side — scales in with blur */}
            <ScaleIn className="lg:col-span-7" delay={0.25}>
              <SoftwareIntegrationVisual />
            </ScaleIn>
          </div>
        </section>

        {/* ── Hero 2: Private AI ── */}
        <section className="relative overflow-hidden border-t border-[var(--border-dim)] bg-[var(--bg-plate)] py-16 sm:py-32">
          <PlateBg flip />
          <VantaBackground variant="halo" opacity={0.48} />

          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-10 px-4 sm:gap-12 sm:px-8 lg:grid-cols-12">

            {/* Visual — slides in from left */}
            <ScaleIn className="lg:order-1 lg:col-span-7" delay={0.1}>
              <PrivateAiBuildingVisual />
            </ScaleIn>

            {/* Text — stagger from right */}
            <StaggerParent className="space-y-7 lg:order-2 lg:col-span-5" delay={0.2}>
              <StaggerChild>
                <p className="caption-4 inline-flex items-center gap-2 uppercase tracking-[0.2em] text-[var(--accent)]">
                  <LottieSparkBadge className="h-5 w-5" />
                  <span>Private AI</span>
                </p>
              </StaggerChild>

              <StaggerChild>
                <h2 className="heading-2 hero-heading-gradient">
                  {SECONDARY_HERO_COPY.headline}
                </h2>
              </StaggerChild>

              <StaggerChild>
                <p className="body-3 max-w-[50ch] text-[var(--text-secondary)]">
                  {SECONDARY_HERO_COPY.subhead}
                </p>
              </StaggerChild>

              <StaggerChild>
                <HeroActionLink label="Build my private AI" variant="private_ai" />
              </StaggerChild>
            </StaggerParent>
          </div>
        </section>

        {/* ── Tagline Reveal ── */}
        <TaglineReveal text={TAGLINE_REVEAL} />

        {/* ── Offer Cards ── */}
        <OfferCards />

        {/* ── Industry Context ── */}
        <section
          id="proof"
          className="relative scroll-mt-24 overflow-hidden border-t border-[var(--border-dim)] bg-[var(--bg-void)] py-14 sm:py-24"
        >
          <VoidBg />
          <VantaBackground variant="dots" opacity={0.42} />

          <div className="relative z-10 mx-auto max-w-7xl space-y-10 px-4 sm:space-y-14 sm:px-8">
            <StaggerParent className="max-w-[680px] space-y-3">
              <StaggerChild>
                <p className="caption-4 uppercase tracking-[0.2em] text-[var(--accent)]">
                  03 / CONTEXT
                </p>
              </StaggerChild>
              <StaggerChild>
                <h2 className="heading-3 text-[var(--text-primary)]">
                  Why sovereign AI and MCP
                </h2>
              </StaggerChild>
            </StaggerParent>

            <FadeUp delay={0.15}>
              <VideoTheatre videos={VIDEO_EMBEDS} />
            </FadeUp>
          </div>
        </section>

        {/* ── FAQ ── */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="relative scroll-mt-24 overflow-hidden border-t border-[var(--border-dim)] bg-[var(--bg-plate)] py-14 sm:py-24"
        >
          <PlateBg />

          <div className="relative z-10 mx-auto grid max-w-7xl gap-10 px-4 sm:gap-14 sm:px-8 lg:grid-cols-12">
            <StaggerParent className="space-y-3 lg:col-span-4">
              <StaggerChild>
                <p className="caption-4 uppercase tracking-[0.2em] text-[var(--accent)]">
                  04 / FAQ
                </p>
              </StaggerChild>
              <StaggerChild>
                <h2 id="faq-heading" className="heading-3 text-[var(--text-primary)]">
                  Common questions
                </h2>
              </StaggerChild>
            </StaggerParent>

            <FadeUp delay={0.1} className="lg:col-span-8">
              <FaqAccordion items={FAQ_ITEMS} />
            </FadeUp>
          </div>
        </section>

        {/* ── Final CTA ── */}
        <section
          id="final-cta"
          className="relative scroll-mt-24 overflow-hidden border-t border-[var(--border-dim)] bg-[var(--bg-warm)] py-20 sm:py-32"
        >
          <WarmBg />
          <VantaBackground variant="fog" opacity={0.7} />

          <div className="relative z-10 mx-auto flex max-w-3xl flex-col items-center space-y-10 px-4 text-center sm:px-8">
            <StaggerParent className="space-y-5 text-center">
              <StaggerChild>
                <p className="caption-4 uppercase tracking-[0.2em] text-[var(--accent)]">
                  Ready?
                </p>
              </StaggerChild>
              <StaggerChild>
                <h2 className="heading-2 text-[var(--text-primary)]">
                  It&apos;s time to put AI to work.
                </h2>
              </StaggerChild>
              <StaggerChild>
                <p className="body-3 mx-auto max-w-[46ch] text-[var(--text-secondary)]">
                  Direct conversation with Dhruv — no obligation, no sales team, replies same day.
                </p>
              </StaggerChild>
            </StaggerParent>

            <FadeUp delay={0.2}>
              <CtaStrip section="final_cta" showCopyables centered />
            </FadeUp>
          </div>
        </section>
      </main>

      {/* ── Footer ── */}
      <footer className="border-t border-[var(--border-dim)] bg-[var(--bg-void)] py-8">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-center gap-2 px-6 text-center sm:flex-row sm:gap-4 sm:px-8">
          <p className="caption-1 text-[var(--text-secondary)]">Deep Iron Labs</p>
          <span aria-hidden="true" className="hidden text-[var(--border-mid)] sm:inline">&middot;</span>
          <p className="caption-2 text-[var(--text-muted)]">Private AI &amp; Business Software Integration</p>
          <span aria-hidden="true" className="hidden text-[var(--border-mid)] sm:inline">&middot;</span>
          <p className="caption-5 text-[var(--text-muted)]">&copy; 2026</p>
          <span aria-hidden="true" className="hidden text-[var(--border-mid)] sm:inline">&middot;</span>
          <a
            href="#top"
            className="caption-1 inline-flex min-h-11 items-center rounded-lg px-2.5 text-[var(--text-secondary)] transition-colors hover:text-[var(--accent)]"
          >
            Back to top
          </a>
        </div>
      </footer>
    </div>
  );
}
