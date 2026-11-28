import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { projects, type Project } from "@/lib/content";

export function Projects() {
  return (
    <Section id="work" num="02" kicker="Selected Work" title="Things I've built">
      <div className="space-y-10 sm:space-y-14">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} project={p} index={i} />
        ))}
      </div>
    </Section>
  );
}

function ProjectCard({ project, index }: { project: Project; index: number }) {
  if (project.image) {
    return (
      <Reveal y={40}>
        <article className="group">
          <h3 className="sr-only">
            {project.title} — {project.tagline}
          </h3>
          <div className="relative overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[#050505] shadow-[0_40px_120px_-60px_rgba(255,255,255,0.18)]">
            <Image
              src={project.image}
              alt={`${project.title} — ${project.tagline}`}
              width={2560}
              height={1280}
              className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.015]"
              sizes="(max-width: 1152px) 100vw, 1152px"
              priority={index === 0}
            />
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-4 px-1">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-5">
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[var(--color-faint)] transition-colors hover:text-white"
                >
                  <Github className="h-4 w-4" /> Code
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-[var(--color-faint)] transition-colors hover:text-white"
                >
                  Live <ArrowUpRight className="h-4 w-4" />
                </a>
              )}
            </div>
          </div>
        </article>
      </Reveal>
    );
  }

  // fallback: no image provided
  return (
    <Reveal y={40}>
      <article className="card group p-6 sm:p-8">
        <div className="mb-3 flex items-center gap-4">
          <span className="font-mono text-sm text-[var(--color-faint)]">
            {String(index + 1).padStart(2, "0")}
          </span>
          <h3 className="font-display text-2xl font-medium sm:text-3xl">
            {project.title}
          </h3>
        </div>
        <p className="mb-2 text-sm font-medium text-white">{project.tagline}</p>
        <p className="mb-5 leading-relaxed text-[var(--color-muted)]">
          {project.description}
        </p>
        <ul className="mb-6 space-y-2">
          {project.highlights.map((h) => (
            <li
              key={h}
              className="flex gap-2.5 text-sm leading-relaxed text-[var(--color-muted)]"
            >
              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-white" />
              {h}
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-2">
          {project.stack.map((s) => (
            <span key={s} className="tag">
              {s}
            </span>
          ))}
        </div>
      </article>
    </Reveal>
  );
}
