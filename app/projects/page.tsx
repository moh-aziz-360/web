import { projects } from "@/lib/projects";
import { ProjectCard } from "@/components/projects/ProjectCard";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Projects", "Project case studies.");

export default function ProjectsPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="relative overflow-hidden rounded-2xl border border-white/10 bg-deep-blue/80 p-8 backdrop-blur-md">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-warm-gold/40 to-transparent" />
        <h1 className="font-display text-3xl font-bold text-off-white sm:text-4xl">
          Projects
        </h1>
        <p className="mt-3 text-off-white/75">
          Real work, documented with scope and outcomes.
        </p>
      </header>
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </main>
  );
}