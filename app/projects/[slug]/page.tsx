import { notFound } from "next/navigation";
import { getProjectBySlug } from "@/lib/projects";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) return buildMetadata("Project", "Project details.");
  return buildMetadata(project.title, project.summary);
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="relative overflow-hidden rounded-2xl border border-white/10 bg-deep-blue/80 p-8 backdrop-blur-md">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-warm-gold/40 to-transparent" />
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-warm-gold">
          {project.category}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-off-white sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-1 text-off-white/60">{project.subtitle}</p>
        <p className="mt-4 max-w-3xl text-off-white/75">{project.description}</p>
      </header>

      <h2 className="mt-10 font-display text-2xl font-bold text-off-white">
        Capabilities
      </h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {project.features.map((feature) => (
          <article
            key={feature.title}
            className="relative rounded-xl border border-white/10 bg-deep-blue/80 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-warm-gold/50"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <h3 className="font-display font-semibold text-off-white">
              {feature.title}
            </h3>
            <p className="mt-2 text-sm text-off-white/75">
              {feature.description}
            </p>
          </article>
        ))}
      </div>

      <h2 className="mt-10 font-display text-2xl font-bold text-off-white">
        Screenshot Placeholders
      </h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {project.screenshots.map((shot) => (
          <div
            key={shot.label}
            className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-white/20 bg-deep-blue/80 p-4 text-center text-sm text-off-white/60 backdrop-blur-md"
          >
            {shot.label}
          </div>
        ))}
      </div>
    </main>
  );
}