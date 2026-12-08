import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, ShieldCheck } from "lucide-react";
import { getProjectBySlug } from "@/lib/projects";
import { buildMetadata } from "@/lib/metadata";
import { SystemArchitectureDiagram } from "@/components/projects/SystemArchitectureDiagram";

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

function SectionHeading({ index, title }: { index: string; title: string }) {
  return (
    <div className="mt-14 flex items-baseline gap-3 border-b border-white/10 pb-3">
      <span className="font-mono text-xs font-semibold text-warm-gold">
        {index}
      </span>
      <h2 className="font-display text-2xl font-bold text-off-white">{title}</h2>
    </div>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="mt-4 max-w-3xl space-y-3 text-off-white/75">
      {items.map((item) => (
        <p key={item}>{item}</p>
      ))}
    </div>
  );
}

export default async function ProjectDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();
  const narrative = project.narrative;

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header
        id="overview"
        className="relative scroll-mt-24 overflow-hidden rounded-2xl border border-white/10 bg-deep-blue/80 p-8 backdrop-blur-md"
      >
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-warm-gold/40 to-transparent" />
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-warm-gold">
          01 · Overview · {project.category}
        </p>
        <h1 className="mt-2 font-display text-3xl font-bold text-off-white sm:text-4xl">
          {project.title}
        </h1>
        <p className="mt-1 text-off-white/60">{project.subtitle}</p>
        <p className="mt-4 max-w-3xl text-off-white/75">{project.description}</p>
        {project.liveUrl ? (
          <div className="mt-6 flex flex-wrap items-center gap-3">
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-warm-gold px-5 py-2.5 text-sm font-semibold text-obsidian transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
            >
              Visit Live Platform
              <ArrowUpRight size={16} aria-hidden="true" />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
            <span className="font-mono text-xs text-off-white/40">
              gusto-service.vercel.app
            </span>
          </div>
        ) : null}
      </header>

      {project.facts ? (
        <dl className="mt-6 grid gap-4 sm:grid-cols-2">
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
      ) : null}

      {narrative ? (
        <>
          <section id="challenge" className="scroll-mt-24">
            <SectionHeading index="02" title="The Challenge" />
            <Paragraphs items={narrative.challenge} />
          </section>

          <section id="solution" className="scroll-mt-24">
            <SectionHeading index="03" title="The Solution" />
            <Paragraphs items={narrative.solution} />
          </section>

          <section id="walkthrough" className="scroll-mt-24">
            <SectionHeading index="04" title="Feature Walkthrough" />

            <div className="mt-5 grid gap-4 md:grid-cols-2">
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

            <div className="mt-8 flex flex-wrap items-end justify-between gap-2">
              <h3 className="font-display text-lg font-bold text-off-white">
                Screens from the live build
              </h3>
              <p className="font-mono text-xs uppercase tracking-widest text-off-white/40">
                Public pages only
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

          <section id="architecture" className="scroll-mt-24">
            <SectionHeading index="05" title="Technical Architecture" />
            <p className="mt-4 max-w-3xl text-off-white/75">
              The storefront, booking flow and staff console share one data
              layer, so a part that sells out at the counter stops showing as
              available online. Checkout and booking deliberately hand off to
              WhatsApp for payment and slot confirmation.
            </p>
            <div className="mt-5">
              <SystemArchitectureDiagram />
            </div>
          </section>

          <section id="design" className="scroll-mt-24">
            <SectionHeading index="06" title="Design Decisions" />
            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              {narrative.designDecisions.map((decision, index) => (
                <article
                  key={decision.title}
                  className="relative rounded-xl border border-white/10 bg-deep-blue/80 p-5 backdrop-blur-md"
                >
                  <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
                  <p className="font-mono text-xs font-semibold text-warm-gold/70">
                    0{index + 1}
                  </p>
                  <h3 className="mt-1 font-display font-semibold text-off-white">
                    {decision.title}
                  </h3>
                  <p className="mt-2 text-sm text-off-white/75">
                    {decision.body}
                  </p>
                </article>
              ))}
            </div>
          </section>

          <section id="security" className="scroll-mt-24">
            <SectionHeading index="07" title="Security & Testing" />
            <ul className="mt-5 space-y-3">
              {narrative.security.map((item) => (
                <li key={item} className="flex gap-3 text-sm text-off-white/75">
                  <ShieldCheck
                    size={18}
                    aria-hidden="true"
                    className="mt-0.5 shrink-0 text-warm-gold"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <h3 className="mt-7 font-display font-semibold text-off-white">
              Testing
            </h3>
            <ul className="mt-3 space-y-2 text-sm text-off-white/70">
              {narrative.testing.map((item) => (
                <li key={item} className="flex gap-3">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-warm-gold/70"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </section>

          <section id="outcome" className="scroll-mt-24">
            <SectionHeading index="08" title="Outcome" />
            <Paragraphs items={narrative.outcome} />
            <p className="mt-4 max-w-3xl rounded-xl border border-warm-gold/25 bg-warm-gold/5 p-4 text-sm text-off-white/70">
              No traffic, revenue or conversion figures are claimed here — only
              what the public platform actually shows.
            </p>
          </section>

          {project.liveUrl ? (
            <section id="live-demo" className="scroll-mt-24">
              <SectionHeading index="09" title="Live Demonstration" />
              <div className="relative mt-5 overflow-hidden rounded-2xl border border-warm-gold/30 bg-gradient-to-br from-warm-gold/10 via-deep-blue/80 to-deep-blue/80 p-6 sm:flex sm:items-center sm:justify-between sm:gap-8">
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-warm-gold/50 to-transparent" />
                <div className="max-w-xl">
                  <h3 className="font-display text-xl font-bold text-off-white">
                    Open the live platform
                  </h3>
                  <p className="mt-2 text-sm text-off-white/70">
                    Browse the catalogue, book a bay or try an order lookup on
                    the real site. The staff console is private and is not
                    linked from this case study.
                  </p>
                </div>
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex shrink-0 items-center gap-2 rounded-full bg-warm-gold px-5 py-2.5 text-sm font-semibold text-obsidian transition-opacity hover:opacity-90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian sm:mt-0"
                >
                  Visit Live Platform
                  <ArrowUpRight size={16} aria-hidden="true" />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>
              </div>
            </section>
          ) : null}
        </>
      ) : null}
    </main>
  );
}
