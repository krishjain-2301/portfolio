import Image from "next/image";
import { ArrowUpRight, Github } from "lucide-react";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { projects, type Project } from "@/lib/content";

export function Projects() {
  return (
    <Section id="work" num="03" kicker="Selected Work" title="Things I've built">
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
    const primary = project.repo || project.link;
    return (
      <Reveal y={40}>
        <article className="group">
          <h3 className="sr-only">
            {project.title} — {project.tagline}
          </h3>

          <a
            href={primary}
            target="_blank"
            rel="noreferrer"
            aria-label={`${project.title} — open repository`}
            className="relative block overflow-hidden rounded-2xl border border-[var(--color-line)] bg-[#050505] shadow-[0_40px_120px_-60px_rgba(255,255,255,0.18)] transition-colors duration-500 group-hover:border-white/30"
          >
            <Image
              src={project.image}
              alt={`${project.title} — ${project.tagline}`}
              width={2560}
              height={1280}
              className="h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              sizes="(max-width: 1152px) 100vw, 1152px"
              priority={index === 0}
            />

            {/* hover overlay to signal it's clickable */}
            <div className="absolute inset-0 flex items-center justify-center bg-black/55 opacity-0 backdrop-blur-[2px] transition-opacity duration-300 group-hover:opacity-100">
              <span className="inline-flex items-center gap-2.5 rounded-full border border-white/25 bg-white/10 px-6 py-3 text-sm font-medium text-white backdrop-blur-md">
                <Github className="h-[18px] w-[18px]" />
                {project.repo ? "View repository" : "View project"}
                <ArrowUpRight className="h-4 w-4" />
              </span>
            </div>

            {/* persistent corner hint (visible without hover) */}
            <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/50 px-3 py-1.5 font-mono text-[0.7rem] uppercase tracking-wider text-white/80 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-0">
              <Github className="h-3.5 w-3.5" /> GitHub
            </span>
          </a>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-4 px-1">
            <div className="flex flex-wrap gap-2">
              {project.stack.map((s) => (
                <span key={s} className="tag">
                  {s}
                </span>
              ))}
            </div>
            <div className="flex items-center gap-3">
              {project.repo && (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-[var(--color-text)] transition-colors hover:border-white hover:bg-white hover:text-black"
                >
                  <Github className="h-4 w-4" /> View code
                </a>
              )}
              {project.link && (
                <a
                  href={project.link}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-white/20 px-4 py-2 text-sm text-[var(--color-text)] transition-colors hover:border-white hover:bg-white hover:text-black"
                >
                  Live demo <ArrowUpRight className="h-4 w-4" />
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
