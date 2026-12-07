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
      <p className="text-xs font-semibold uppercase tracking-widest text-warm-gold">
        {project.category}
      </p>
      <h1 className="mt-2 text-3xl font-bold text-off-white sm:text-4xl">
        {project.title}
      </h1>
      <p className="mt-1 text-off-white/60">{project.subtitle}</p>
      <p className="mt-4 max-w-3xl text-off-white/75">{project.description}</p>

      <h2 className="mt-10 text-2xl font-bold text-off-white">Capabilities</h2>
      <div className="mt-4 grid gap-4 md:grid-cols-2">
        {project.features.map((feature) => (
          <article
            key={feature.title}
            className="rounded-xl border border-white/10 bg-deep-blue p-5"
          >
            <h3 className="font-semibold text-off-white">{feature.title}</h3>
            <p className="mt-2 text-sm text-off-white/75">
              {feature.description}
            </p>
          </article>
        ))}
      </div>

      <h2 className="mt-10 text-2xl font-bold text-off-white">
        Screenshot Placeholders
      </h2>
      <div className="mt-4 grid gap-4 md:grid-cols-3">
        {project.screenshots.map((shot) => (
          <div
            key={shot.label}
            className="flex aspect-video items-center justify-center rounded-xl border border-dashed border-white/20 bg-deep-blue p-4 text-center text-sm text-off-white/60"
          >
            {shot.label}
          </div>
        ))}
      </div>
    </main>
  );
}