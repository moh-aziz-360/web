import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  const cover = project.screenshots[0];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-ambient transition-all duration-300 hover:-translate-y-1 hover:border-gold/40 hover:shadow-[0_1px_2px_rgba(9,13,22,0.04),0_28px_60px_-34px_rgba(9,13,22,0.45)]">
      {cover ? (
        <div className="relative aspect-[16/10] overflow-hidden border-b border-slate-200/80 bg-obsidian">
          <Image
            src={cover.src}
            alt={cover.label}
            fill
            sizes="(min-width: 768px) 560px, 100vw"
            className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
      ) : null}

      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A6524]">
            {project.category}
          </p>
          <span className="flex h-6 w-6 items-center justify-center rounded-full border border-slate-200/80 text-ink/30 transition-colors group-hover:border-gold/40 group-hover:text-gold">
            <ArrowUpRight size={13} aria-hidden="true" />
          </span>
        </div>

        <h2 className="mt-2 font-display text-xl font-bold tracking-[-0.02em] text-ink">
          {project.title}
        </h2>
        <p className="mt-1 text-sm text-ink/45">{project.subtitle}</p>
        <p className="mt-3 text-sm leading-relaxed text-ink/60">{project.summary}</p>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {project.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full border border-slate-200/80 bg-paper px-2.5 py-1 text-[11px] text-ink/55"
            >
              {tag}
            </span>
          ))}
        </div>

        <div className="mt-auto border-t border-slate-100 pt-4">
          <Link
            href={`/projects/${project.slug}`}
            aria-label={`View the ${project.title} case study`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-ink/75 transition-colors after:absolute after:inset-0 after:content-[''] hover:text-gold"
          >
            View case study
          </Link>
        </div>
      </div>
    </article>
  );
}
