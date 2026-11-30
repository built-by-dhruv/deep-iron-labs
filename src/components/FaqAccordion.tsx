import { CaretRight } from "@phosphor-icons/react/dist/ssr";
import type { FaqItem } from "@/lib/content";

export function FaqAccordion({ items }: { items: readonly FaqItem[] }) {
  return (
    <div className="divide-y divide-[var(--border-dim)] border-y border-[var(--border-dim)]">
      {items.map((item, idx) => (
        <div key={item.id} className="relative">
          <details
            open={idx === 0}
            className="faq-item peer group px-3 transition-colors duration-200 open:bg-[var(--bg-raised)]/45 sm:px-4"
          >
            <summary className="faq-summary title-2 flex min-h-14 cursor-pointer items-center justify-between gap-4 rounded-lg py-5 text-left text-[var(--text-primary)] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:text-[var(--accent-soft)]">
              <span>{item.question}</span>
              <CaretRight
                weight="bold"
                aria-hidden="true"
                className="faq-chevron h-4 w-4 shrink-0 text-[var(--accent)]"
              />
            </summary>
            <div className="pb-5 pr-4 sm:pb-6 sm:pr-8">
              <p className="body-3 max-w-[60ch] text-[var(--text-secondary)]">
                {item.answer}
              </p>
            </div>
          </details>
          <span
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-2 left-0 hidden w-0.5 rounded-full bg-[var(--accent)] peer-open:block"
          />
        </div>
      ))}
    </div>
  );
}
