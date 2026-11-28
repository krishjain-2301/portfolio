import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { experience } from "@/lib/content";

export function Experience() {
  return (
    <Section id="experience" num="02" kicker="Experience" title="Where I've worked">
      <div className="space-y-0">
        {experience.map((item, i) => (
          <Reveal key={`${item.org}-${i}`} delay={i * 0.08}>
            <div className="grid gap-4 border-t border-[var(--color-line)] py-8 md:grid-cols-[180px_1fr]">
              <p className="font-mono text-xs uppercase tracking-widest text-[var(--color-faint)]">
                {item.period}
              </p>
              <div>
                <h3 className="font-display text-xl font-medium">
                  {item.role}
                  <span className="text-[var(--color-accent)]"> @ </span>
                  {item.org}
                </h3>
                {item.location && (
                  <p className="mt-0.5 text-sm text-[var(--color-faint)]">
                    {item.location}
                  </p>
                )}
                <ul className="mt-4 space-y-2">
                  {item.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex gap-2.5 text-sm leading-relaxed text-[var(--color-muted)]"
                    >
                      <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[var(--color-faint)]" />
                      {pt}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
