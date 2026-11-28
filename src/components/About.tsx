import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { about, education, profile } from "@/lib/content";

export function About() {
  return (
    <Section id="about" num="01" kicker="About" title="A little about me">
      <div className="grid gap-12 md:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          {about.paragraphs.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="text-lg leading-relaxed text-[var(--color-muted)]">
                {p}
              </p>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="space-y-6">
            <InfoRow label="Education" value={education.degree} sub={`${education.school} · ${education.period}`} extra={education.detail} />
            <div className="rule" />
            <InfoRow label="Based in" value={profile.location} />
            <div className="rule" />
            <InfoRow label="Focus" value={profile.role} />
          </div>
        </Reveal>
      </div>
    </Section>
  );
}

function InfoRow({
  label,
  value,
  sub,
  extra,
}: {
  label: string;
  value: string;
  sub?: string;
  extra?: string;
}) {
  return (
    <div>
      <p className="kicker mb-2 text-[var(--color-faint)]">{label}</p>
      <p className="text-[var(--color-text)]">{value}</p>
      {sub && <p className="mt-1 text-sm text-[var(--color-muted)]">{sub}</p>}
      {extra && (
        <p className="mt-1 font-mono text-xs text-[var(--color-accent)]">
          {extra}
        </p>
      )}
    </div>
  );
}
