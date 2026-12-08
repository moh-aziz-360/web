import Link from "next/link";
import type { Project } from "@/lib/projects";

export function ProjectCard({ project }: { project: Project }) {
  return (
    <article className="relative rounded-xl border border-white/10 bg-deep-blue/80 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-warm-gold/50">
      <p className="font-mono text-xs font-semibold uppercase tracking-widest text-warm-gold">
        {project.category}
      </p>
      <h2 className="mt-2 font-display text-xl font-bold text-off-white">{project.title}</h2>
      <p className="mt-1 text-sm text-off-white/60">{project.subtitle}</p>
      <p className="mt-3 text-off-white/75">{project.summary}</p>
      <Link
        href={`/projects/${project.slug}`}
        className="mt-4 inline-block font-semibold text-warm-gold hover:underline"
      >
        View case study
      </Link>
    </article>
  );
}