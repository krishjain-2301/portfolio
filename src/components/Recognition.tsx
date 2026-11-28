import { Trophy, BadgeCheck } from "lucide-react";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { GlowCard } from "./GlowCard";
import { awards, certifications } from "@/lib/content";

export function Recognition() {
  return (
    <Section
      id="recognition"
      num="06"
      kicker="Recognition"
      title="Awards & certifications"
    >
      <div className="grid gap-12 md:grid-cols-2">
        <div>
          <h3 className="mb-6 flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-[var(--color-muted)]">
            <Trophy className="h-4 w-4 text-[var(--color-accent)]" /> CTF & Competitions
          </h3>
          <div className="space-y-3">
            {awards.map((a, i) => (
              <Reveal key={`${a.event}-${i}`} delay={i * 0.05}>
                <GlowCard className="flex items-center justify-between gap-4 p-4">
                  <div>
                    <p className="font-medium text-[var(--color-text)]">
                      {a.event}
                    </p>
                    {a.note && (
                      <p className="mt-0.5 text-xs text-[var(--color-faint)]">
                        {a.note}
                      </p>
                    )}
                  </div>
                  <span className="inline-flex shrink-0 items-center gap-2 rounded-full border border-white/15 bg-white/[0.03] px-3 py-1 font-mono text-[0.7rem] uppercase tracking-wider text-[var(--color-text)]">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                    {a.title}
                  </span>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>

        <div>
          <h3 className="mb-6 flex items-center gap-2.5 font-mono text-xs uppercase tracking-widest text-[var(--color-muted)]">
            <BadgeCheck className="h-4 w-4 text-[var(--color-accent)]" /> Certifications
          </h3>
          <div className="space-y-3">
            {certifications.map((c, i) => (
              <Reveal key={c.name} delay={i * 0.05}>
                <GlowCard className="p-4">
                  <p className="font-medium leading-snug text-[var(--color-text)]">
                    {c.name}
                  </p>
                  <p className="mt-1 text-xs text-[var(--color-faint)]">
                    {c.issuer} · {c.year}
                  </p>
                </GlowCard>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </Section>
  );
}
