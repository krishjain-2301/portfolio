"use client";

import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { Reveal } from "./Reveal";
import { profile } from "@/lib/content";

export function Contact() {
  return (
    <section
      id="contact"
      className="relative mx-auto w-full max-w-6xl scroll-mt-24 px-5 py-28 sm:px-8 md:py-40"
    >
      <Reveal>
        <p className="kicker mb-5">
          <span className="text-[var(--color-faint)]">07</span>
          {"  /  "}Contact
        </p>
        <h2 className="font-display text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
          Let&apos;s build something
          <br />
          <span className="text-[var(--color-faint)]">secure together.</span>
        </h2>
        <p className="mt-8 max-w-xl text-lg leading-relaxed text-[var(--color-muted)]">
          {profile.availabilityLabel}. The fastest way to reach me is email —
          I&apos;ll get back to you quickly.
        </p>

        <a
          href={`mailto:${profile.email}`}
          className="group mt-10 inline-flex items-center gap-3 font-display text-2xl font-medium transition-colors hover:text-[var(--color-accent)] sm:text-3xl"
        >
          {profile.email}
          <ArrowUpRight className="h-6 w-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
        </a>

        <div className="mt-12 flex flex-wrap gap-3">
          <SocialButton href={profile.socials.github} label="GitHub">
            <Github className="h-4 w-4" />
          </SocialButton>
          <SocialButton href={profile.socials.linkedin} label="LinkedIn">
            <Linkedin className="h-4 w-4" />
          </SocialButton>
          <SocialButton href={profile.socials.twitter} label="Twitter / X">
            <span className="font-display text-sm font-semibold leading-none">
              𝕏
            </span>
          </SocialButton>
          <SocialButton href={`mailto:${profile.email}`} label="Email">
            <Mail className="h-4 w-4" />
          </SocialButton>
        </div>
      </Reveal>
    </section>
  );
}

function SocialButton({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] px-4 py-2.5 text-sm text-[var(--color-muted)] transition-colors hover:border-[var(--color-accent)] hover:text-[var(--color-text)]"
    >
      {children}
      {label}
    </a>
  );
}
