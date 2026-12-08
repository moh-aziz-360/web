"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { siteConfig } from "@/lib/site-config";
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
      <div
        className="mt-8 flex flex-wrap gap-2"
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
              className={`inline-flex items-center gap-2 rounded-full border px-4 py-1.5 text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian ${
                isActive
                  ? "border-warm-gold bg-warm-gold text-obsidian"
                  : "border-white/15 text-off-white/70 hover:border-warm-gold/50 hover:text-off-white"
              }`}
            >
              {filter}
              <span
                className={`font-mono text-xs ${
                  isActive ? "text-obsidian/70" : "text-off-white/40"
                }`}
              >
                {count}
              </span>
            </button>
          );
        })}
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>

      {visible.length === 0 ? (
        <p className="mt-6 rounded-xl border border-dashed border-white/15 bg-deep-blue/50 p-6 text-sm text-off-white/60">
          No published case study in this category yet. The next one could be
          yours.
        </p>
      ) : null}

      <div className="mt-10 grid gap-5 rounded-2xl border border-white/10 bg-deep-blue/80 p-6 backdrop-blur-md sm:grid-cols-[1fr_auto] sm:items-center">
        <div>
          <h2 className="font-display text-lg font-bold text-off-white">
            Your project could be next
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-off-white/70">
            We add a project to this page once it is live and the client is
            happy for it to be documented — no invented case studies or
            placeholder logos. Tell us what is slowing the business down and we
            will scope the smallest build that fixes it.
          </p>
          <p className="mt-3 text-sm text-off-white/60">
            Smaller personal builds and experiments live on the founder&apos;s
            supporting profile,{" "}
            <a
              href={siteConfig.founderPortfolio.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-warm-gold hover:underline"
            >
              {siteConfig.founderPortfolio.name}
              <ArrowUpRight size={13} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            .
          </p>
        </div>
        <Link
          href="/start-project"
          className="inline-flex items-center gap-2 justify-self-start rounded-full bg-warm-gold px-5 py-2.5 text-sm font-semibold text-obsidian transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian sm:justify-self-end"
        >
          Start a project
          <ArrowRight size={16} aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
