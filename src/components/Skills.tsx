import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { skills } from "@/lib/content";

export function Skills() {
  return (
    <Section
      id="expertise"
      num="04"
      kicker="Expertise"
      title="Tools & disciplines"
    >
      <div>
        {skills.map((group, i) => (
          <Reveal key={group.category} delay={(i % 4) * 0.05}>
            <div className="group grid gap-4 border-t border-[var(--color-line)] py-7 transition-colors last:border-b md:grid-cols-[260px_1fr] md:gap-8">
              <h3 className="flex items-start gap-3 font-display text-lg font-medium text-[var(--color-text)]">
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-white transition-transform duration-300 group-hover:scale-150" />
                {group.category}
              </h3>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span key={item} className="tag">
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
