import type { ReactNode } from "react";
import { Reveal } from "./Reveal";

export function Section({
  id,
  num,
  kicker,
  title,
  children,
}: {
  id: string;
  num: string;
  kicker: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section
      id={id}
      className="relative mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-24 sm:px-8 md:py-32"
    >
      <Reveal>
        <div className="mb-14 flex items-end justify-between gap-6 border-b border-[var(--color-line)] pb-6">
          <div>
            <p className="kicker mb-3">
              <span className="text-[var(--color-faint)]">{num}</span>
              {"  /  "}
              {kicker}
            </p>
            <h2 className="font-display text-3xl font-medium leading-tight sm:text-4xl md:text-5xl">
              {title}
            </h2>
          </div>
        </div>
      </Reveal>
      {children}
    </section>
  );
}
