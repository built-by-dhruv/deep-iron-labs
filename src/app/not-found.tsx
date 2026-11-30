import Link from "next/link";
import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[var(--bg-void)] px-6 py-12 text-center sm:py-24">
      <div className="max-w-md space-y-6 rounded-2xl border border-[var(--border-dim)] bg-[var(--bg-plate)] p-8">
        <p className="caption-4 text-[var(--accent)]">404</p>
        <h1 className="heading-4 text-[var(--text-primary)]">
          Page not found
        </h1>
        <p className="body-3 text-[var(--text-secondary)]">
          Everything for Deep Iron Labs lives on one page. Head back to the
          main page to message Dhruv directly.
        </p>
        <Link
          href="/"
          className="button-md inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-3 text-[var(--accent-ink)] transition-colors duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[var(--accent-hover)] active:scale-[0.98]"
        >
          <ArrowLeft weight="bold" className="h-4 w-4" />
          <span>Back to Deep Iron Labs</span>
        </Link>
      </div>
    </main>
  );
}
