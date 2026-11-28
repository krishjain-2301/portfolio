"use client";

import { useState } from "react";
import { GitHubContributionGraph } from "github-contrib-graph/react";
import { ArrowUpRight, Github } from "lucide-react";
import { Section } from "./Section";
import { Reveal } from "./Reveal";
import { GlowCard } from "./GlowCard";
import { githubUsername, profile } from "@/lib/content";

const monochrome = {
  bgColor: "transparent",
  textColor: "#f7f7f7",
  inactiveTextColor: "#565656",
  linkHoverColor: "#ffffff",
  cellLevel0: "rgba(255,255,255,0.05)",
  cellLevel1: "rgba(255,255,255,0.22)",
  cellLevel2: "rgba(255,255,255,0.45)",
  cellLevel3: "rgba(255,255,255,0.7)",
  cellLevel4: "#ffffff",
  cellSize: "13px",
  cellRadius: "2px",
  cellGap: "2px",
  borderColor: "transparent",
  tooltipBgColor: "#0d0d0d",
  tooltipTextColor: "#f7f7f7",
  fontFamily: "var(--font-mono-jb), monospace",
} as const;

export function GitHubActivity() {
  const [total, setTotal] = useState<number | null>(null);

  return (
    <Section
      id="activity"
      num="03"
      kicker="GitHub"
      title="What I've been building"
    >
      <Reveal>
        <GlowCard className="p-5 sm:p-8">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <a
              href={profile.socials.github}
              target="_blank"
              rel="noreferrer"
              className="group inline-flex items-center gap-2 font-mono text-sm text-[var(--color-muted)] transition-colors hover:text-white"
            >
              <Github className="h-4 w-4" />@{githubUsername}
              <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
            {total !== null && (
              <p className="font-mono text-xs text-[var(--color-faint)]">
                <span className="text-white">{total.toLocaleString()}</span>{" "}
                contributions in the last year
              </p>
            )}
          </div>

          <div className="github-graph-wrap flex justify-center">
            <GitHubContributionGraph
              username={githubUsername}
              theme={monochrome}
              showHeader={false}
              showFooter
              showThumbnail={false}
              onDataLoaded={(data) =>
                setTotal(
                  data?.contributionsCollection?.contributionCalendar
                    ?.totalContributions ?? null
                )
              }
              loadingFallback={
                <div className="flex h-28 items-center font-mono text-xs text-[var(--color-faint)]">
                  Loading contribution graph…
                </div>
              }
              errorFallback={
                <div className="flex h-28 items-center font-mono text-xs text-[var(--color-faint)]">
                  Couldn&apos;t load the graph — see it on{" "}
                  <a
                    href={profile.socials.github}
                    target="_blank"
                    rel="noreferrer"
                    className="ml-1 text-white underline"
                  >
                    GitHub
                  </a>
                  .
                </div>
              }
            />
          </div>
        </GlowCard>
      </Reveal>
    </Section>
  );
}
