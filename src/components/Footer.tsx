import { profile } from "@/lib/content";

export function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer className="border-t border-[var(--color-line)]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 px-5 py-8 sm:flex-row sm:px-8">
        <p className="font-mono text-xs text-[var(--color-faint)]">
          © {year} {profile.name}
        </p>
        <a
          href="#top"
          className="font-mono text-xs uppercase tracking-widest text-[var(--color-faint)] transition-colors hover:text-[var(--color-accent)]"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
