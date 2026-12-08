import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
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
        {project.liveUrl ? (
          <a
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 rounded-full bg-warm-gold px-5 py-2.5 text-sm font-semibold text-obsidian transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
          >
            Visit Live Platform
            <ArrowUpRight size={16} aria-hidden="true" />
            <span className="sr-only">(opens in a new tab)</span>
          </a>
        ) : null}
      </header>

      {project.facts ? (
        <section className="mt-10">
          <h2 className="font-display text-2xl font-bold text-off-white">
            Project Details
          </h2>
          <dl className="mt-4 grid gap-4 sm:grid-cols-2">
            {project.facts.map((fact) => (
              <div
                key={fact.label}
                className="relative overflow-hidden rounded-xl border border-white/10 bg-deep-blue/80 p-5 backdrop-blur-md"
              >
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                <dt className="font-mono text-xs font-semibold uppercase tracking-widest text-warm-gold">
                  {fact.label}
                </dt>
                <dd className="mt-2 text-sm text-off-white/75">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </section>
      ) : null}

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

      <section className="mt-12">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <h2 className="font-display text-2xl font-bold text-off-white">
            Live Platform Screenshots
          </h2>
          <p className="font-mono text-xs uppercase tracking-widest text-off-white/50">
            Captured from the public site
          </p>
        </div>
        <div className="mt-4 grid items-start gap-5 md:grid-cols-2">
          {project.screenshots.map((shot) => (
            <figure
              key={shot.src}
              className={`relative overflow-hidden rounded-2xl border border-white/10 bg-deep-blue/80 p-3 backdrop-blur-md ${
                shot.wide ? "md:col-span-2" : ""
              }`}
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-warm-gold/40 to-transparent" />
              <div
                className={
                  shot.portrait ? "mx-auto w-full max-w-[280px]" : undefined
                }
              >
                <Image
                  src={shot.src}
                  alt={shot.label}
                  width={shot.width}
                  height={shot.height}
                  sizes={
                    shot.wide
                      ? "(min-width: 1152px) 1104px, 100vw"
                      : "(min-width: 768px) 50vw, 100vw"
                  }
                  className="h-auto w-full rounded-lg border border-white/10"
                />
              </div>
              <figcaption className="mt-3 px-1 text-sm text-off-white/60">
                {shot.label}
              </figcaption>
            </figure>
          ))}
        </div>
      </section>
    </main>
  );
}
