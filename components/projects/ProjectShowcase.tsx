"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";
import type { Project, ProjectFilter } from "@/lib/projects";

const filters: Array<"All" | ProjectFilter> = [
  "All",
  "E-Commerce",
  "Custom Software",
  "Websites",
];

export function ProjectShowcase({ projects }: { projects: Project[] }) {
  const [active, setActive] = useState<"All" | ProjectFilter>("All");

  const visible =
    active === "All"
      ? projects
      : projects.filter((project) => project.filterCategory === active);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          className="flex flex-wrap gap-1.5 rounded-full border border-slate-200/80 bg-white p-1 shadow-[0_1px_2px_rgba(9,13,22,0.04)]"
          role="group"
          aria-label="Filter projects by category"
        >
          {filters.map((filter) => {
            const isActive = filter === active;
            const count =
              filter === "All"
                ? projects.length
                : projects.filter((project) => project.filterCategory === filter)
                    .length;
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setActive(filter)}
                aria-pressed={isActive}
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60",
                  isActive
                    ? "bg-ink text-white"
                    : "text-ink/55 hover:bg-paper hover:text-ink",
                )}
              >
                {filter}
                <span
                  className={cn(
                    "font-mono text-[10px]",
                    isActive ? "text-white/50" : "text-ink/30",
                  )}
                >
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink/30">
          {visible.length} {visible.length === 1 ? "project" : "projects"}
        </p>
      </div>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-6 rounded-2xl border border-dashed border-slate-300/80 bg-white/60 p-8 text-sm text-ink/50">
          No published case study in this category yet. The next one could be
          yours.
        </p>
      ) : null}

      <div className="mt-10 grid gap-6 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-ambient sm:grid-cols-[1fr_auto] sm:items-center sm:p-7">
        <div>
          <h2 className="font-display text-lg font-bold tracking-[-0.01em] text-ink">
            Your project could be next
          </h2>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink/55">
            We add a project here once it is live and the client is happy for it
            to be documented — no invented case studies or placeholder logos.
            Tell us what is slowing the business down and we will scope the
            smallest build that fixes it.
          </p>
          <p className="mt-3 text-sm text-ink/45">
            Smaller personal builds and experiments live on the founder&apos;s
            supporting profile,{" "}
            <a
              href={siteConfig.founderPortfolio.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-[#8A6524] hover:underline"
            >
              {siteConfig.founderPortfolio.name}
              <ArrowUpRight size={12} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            .
          </p>
        </div>
        <Link
          href="/start-project"
          className="group inline-flex items-center justify-self-start gap-2 rounded-full bg-gradient-to-b from-[#E4C483] to-[#C4933F] px-5 py-2.5 text-sm font-semibold text-[#1A1305] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_26px_-14px_rgba(196,147,63,0.9)] transition-[filter] hover:brightness-[1.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 sm:justify-self-end"
        >
          Start a project
          <ArrowRight
            size={15}
            aria-hidden="true"
            className="transition-transform duration-300 group-hover:translate-x-0.5"
          />
        </Link>
      </div>
    </div>
  );
}
