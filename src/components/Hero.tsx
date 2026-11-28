"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowDownRight, Github, Linkedin, Mail } from "lucide-react";
import { profile, stats } from "@/lib/content";
import { Magnetic } from "./Magnetic";

const ease = [0.19, 1, 0.22, 1] as const;

const ROLES = [
  "AI Red Teamer",
  "Security Researcher",
  "LLM Jailbreak Hunter",
  "CTF Competitor",
];

function AnimatedName({ text }: { text: string }) {
  return (
    <span className="inline-block">
      {text.split("").map((ch, i) => (
        <motion.span
          key={i}
          className="inline-block"
          initial={{ opacity: 0, y: "0.4em", filter: "blur(10px)" }}
          animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
          transition={{ duration: 0.8, delay: 0.15 + i * 0.045, ease }}
        >
          {ch === " " ? " " : ch}
        </motion.span>
      ))}
    </span>
  );
}

function Rotating() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((v) => (v + 1) % ROLES.length), 2600);
    return () => clearInterval(t);
  }, []);
  return (
    <span className="relative inline-grid overflow-hidden align-bottom">
      {ROLES.map((r, idx) => (
        <motion.span
          key={r}
          className="col-start-1 row-start-1 text-shine"
          initial={false}
          animate={{
            y: idx === i ? "0%" : idx < i ? "-110%" : "110%",
            opacity: idx === i ? 1 : 0,
          }}
          transition={{ duration: 0.6, ease }}
        >
          {r}
        </motion.span>
      ))}
    </span>
  );
}

export function Hero() {
  return (
    <section
      id="top"
      className="relative mx-auto flex min-h-screen w-full max-w-6xl flex-col justify-center px-5 pb-20 pt-28 sm:px-8"
    >
      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.7, delay: 0.05, ease }}
        className="kicker mb-6"
      >
        {profile.location}
      </motion.p>

      <h1 className="font-display text-6xl font-semibold leading-[0.9] tracking-tight sm:text-8xl md:text-[8.5rem]">
        <AnimatedName text={profile.firstName} />
        <br />
        <span className="text-outline">
          <AnimatedName text={profile.lastName} />
        </span>
      </h1>

      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.5, ease }}
        className="mt-6 font-display text-2xl font-medium leading-none sm:text-4xl"
      >
        <Rotating />
      </motion.div>

      <motion.p
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.65, ease }}
        className="mt-8 max-w-2xl text-lg leading-relaxed text-[var(--color-muted)] sm:text-xl"
      >
        {profile.intro}
      </motion.p>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.8, ease }}
        className="mt-10 flex flex-wrap items-center gap-4"
      >
        <Magnetic>
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-black transition-colors"
          >
            Get in touch
            <ArrowDownRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </a>
        </Magnetic>
        <Magnetic>
          <a
            href="#work"
            className="inline-flex items-center gap-2 rounded-full border border-[var(--color-line)] px-6 py-3 text-sm text-[var(--color-muted)] transition-colors hover:border-white hover:text-white"
          >
            View work
          </a>
        </Magnetic>
        <div className="ml-1 flex items-center gap-1">
          <IconLink href={profile.socials.github} label="GitHub">
            <Github className="h-[18px] w-[18px]" />
          </IconLink>
          <IconLink href={profile.socials.linkedin} label="LinkedIn">
            <Linkedin className="h-[18px] w-[18px]" />
          </IconLink>
          <IconLink href={`mailto:${profile.email}`} label="Email">
            <Mail className="h-[18px] w-[18px]" />
          </IconLink>
        </div>
      </motion.div>

      <motion.dl
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 1, ease }}
        className="mt-16 grid max-w-2xl grid-cols-3 gap-6 border-t border-[var(--color-line)] pt-8"
      >
        {stats.map((s) => (
          <div key={s.label}>
            <dt className="font-display text-3xl font-medium sm:text-4xl">
              {s.value}
            </dt>
            <dd className="mt-1 text-xs leading-snug text-[var(--color-faint)]">
              {s.label}
            </dd>
          </div>
        ))}
      </motion.dl>
    </section>
  );
}

function IconLink({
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
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full text-[var(--color-faint)] transition-colors hover:text-white"
    >
      {children}
    </a>
  );
}
