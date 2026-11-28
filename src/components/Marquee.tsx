const WORDS = [
  "AI Red Teaming",
  "LLM Security",
  "Prompt Injection",
  "Adversarial Testing",
  "OWASP LLM Top 10",
  "VAPT",
  "Jailbreak Research",
  "Offensive Security",
];

export function Marquee() {
  const row = [...WORDS, ...WORDS];
  return (
    <div className="relative border-y border-[var(--color-line)] py-6">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-black to-transparent" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-black to-transparent" />
      <div className="marquee-track">
        {row.map((w, i) => (
          <span key={i} className="flex items-center">
            <span className="font-display text-2xl font-medium text-[var(--color-text)] sm:text-3xl">
              {w}
            </span>
            <span className="mx-8 text-2xl text-[var(--color-faint)] sm:text-3xl">
              ✦
            </span>
          </span>
        ))}
      </div>
    </div>
  );
}
