import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ArrowUpRight, ShieldCheck } from "lucide-react";
import { getProjectBySlug } from "@/lib/projects";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/PageHero";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SystemArchitectureDiagram } from "@/components/projects/SystemArchitectureDiagram";
import { CaseStudyRail } from "@/components/projects/CaseStudyRail";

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
    <div className="mt-14 flex items-baseline gap-3 border-b border-slate-200/80 pb-3">
      <span className="font-mono text-[11px] font-semibold text-[#8A6524]">
        {index}
      </span>
      <h2 className="font-display text-2xl font-bold tracking-[-0.025em] text-ink">
        {title}
      </h2>
    </div>
  );
}

function Paragraphs({ items }: { items: string[] }) {
  return (
    <div className="mt-4 space-y-3 text-[15px] leading-relaxed text-ink/65">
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
    <>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
        eyebrow={`01 · Overview · ${project.category}`}
        title={project.title}
        description={project.subtitle}
      >
        <div className="flex flex-wrap items-center gap-3">
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#E4C483] to-[#C4933F] px-5 py-2.5 text-sm font-semibold text-[#1A1305] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_12px_30px_-16px_rgba(196,147,63,0.95)] transition-[filter] hover:brightness-[1.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold/70 sm:w-auto"
            >
              Visit the live platform
              <ArrowUpRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
              <span className="sr-only">(opens in a new tab)</span>
            </a>
          ) : null}
          <span className="font-mono text-[11px] text-white/35">
            gusto-service.vercel.app
          </span>
          <div className="flex flex-wrap gap-1.5">
            {project.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-1 font-mono text-[10px] uppercase tracking-[0.1em] text-white/45"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </PageHero>

      <div className="relative bg-paper">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 mesh-paper" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-12">
            <div className="order-first min-w-0 lg:order-last">
              <div className="space-y-4 lg:sticky lg:top-24">
                <CaseStudyRail screenshots={project.screenshots} />

                {project.facts ? (
                  <dl className="divide-y divide-slate-200/80 overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-ambient">
                    {project.facts.map((fact) => (
                      <div key={fact.label} className="px-4 py-3">
                        <dt className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/35">
                          {fact.label}
                        </dt>
                        <dd className="mt-1 text-[12px] leading-relaxed text-ink/65">
                          {fact.value}
                        </dd>
                      </div>
                    ))}
                  </dl>
                ) : null}

                {project.liveUrl ? (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-3 rounded-2xl border border-gold/25 bg-gold/[0.05] px-4 py-3 text-xs font-semibold text-[#8A6524] transition-colors hover:border-gold/45"
                  >
                    Open the public platform
                    <ArrowUpRight
                      size={14}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                ) : null}
              </div>
            </div>

            <article className="min-w-0">
              <p className="text-[15px] leading-relaxed text-ink/70">
                {project.description}
              </p>

              {narrative ? (
                <>
                  <section id="challenge" className="scroll-mt-28">
                    <SectionHeading index="02" title="The Challenge" />
                    <Paragraphs items={narrative.challenge} />
                  </section>

                  <section id="solution" className="scroll-mt-28">
                    <SectionHeading index="03" title="The Solution" />
                    <Paragraphs items={narrative.solution} />
                  </section>

                  <section id="walkthrough" className="scroll-mt-28">
                    <SectionHeading index="04" title="Feature Walkthrough" />

                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {project.features.map((feature, index) => (
                        <MotionReveal key={feature.title} delay={index * 0.03}>
                          <div className="h-full rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(9,13,22,0.03)]">
                            <p className="font-mono text-[9px] font-semibold text-[#8A6524]/60">
                              {String(index + 1).padStart(2, "0")}
                            </p>
                            <h3 className="mt-1 font-display text-sm font-semibold text-ink">
                              {feature.title}
                            </h3>
                            <p className="mt-1.5 text-xs leading-relaxed text-ink/55">
                              {feature.description}
                            </p>
                          </div>
                        </MotionReveal>
                      ))}
                    </div>

                    <p className="mt-5 flex flex-wrap items-center gap-2 rounded-xl border border-slate-200/80 bg-white px-4 py-3 text-xs text-ink/50">
                      <span className="font-mono text-[9px] uppercase tracking-[0.16em] text-[#8A6524]">
                        Screens
                      </span>
                      All five captures from the public platform are in the
                      showcase panel — storefront, catalogue, booking, tracking
                      and mobile.
                    </p>
                  </section>

                  <section id="architecture" className="scroll-mt-28">
                    <SectionHeading index="05" title="Technical Architecture" />
                    <p className="mt-4 text-[15px] leading-relaxed text-ink/65">
                      The storefront, booking flow and staff console share one
                      data layer, so a part that sells out at the counter stops
                      showing as available online. Checkout and booking
                      deliberately hand off to WhatsApp for payment and slot
                      confirmation.
                    </p>
                    <div className="mt-5">
                      <SystemArchitectureDiagram />
                    </div>
                  </section>

                  <section id="design" className="scroll-mt-28">
                    <SectionHeading index="06" title="Design Decisions" />
                    <div className="mt-5 grid gap-3 sm:grid-cols-2">
                      {narrative.designDecisions.map((decision, index) => (
                        <div
                          key={decision.title}
                          className="h-full rounded-xl border border-slate-200/80 bg-white p-5 shadow-[0_1px_2px_rgba(9,13,22,0.03)]"
                        >
                          <p className="font-mono text-[9px] font-semibold text-[#8A6524]/60">
                            0{index + 1}
                          </p>
                          <h3 className="mt-1 font-display text-sm font-semibold text-ink">
                            {decision.title}
                          </h3>
                          <p className="mt-1.5 text-xs leading-relaxed text-ink/55">
                            {decision.body}
                          </p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section id="security" className="scroll-mt-28">
                    <SectionHeading index="07" title="Security & Testing" />

                    <div className="mt-5 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-ambient sm:p-6">
                      <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/35">
                        Security posture
                      </p>
                      <ul className="mt-3 space-y-3">
                        {narrative.security.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-sm leading-relaxed text-ink/65"
                          >
                            <ShieldCheck
                              size={16}
                              aria-hidden="true"
                              className="mt-0.5 shrink-0 text-gold"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>

                      <p className="mt-6 border-t border-slate-100 pt-5 font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/35">
                        Testing
                      </p>
                      <ul className="mt-3 space-y-2.5">
                        {narrative.testing.map((item) => (
                          <li
                            key={item}
                            className="flex gap-3 text-sm leading-relaxed text-ink/60"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1 w-1 shrink-0 rounded-full bg-gold/70"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </section>

                  <section id="outcome" className="scroll-mt-28">
                    <SectionHeading index="08" title="Outcome" />
                    <Paragraphs items={narrative.outcome} />
                    <p className="mt-5 rounded-xl border border-gold/25 bg-gold/[0.05] px-4 py-3 text-xs leading-relaxed text-ink/55">
                      No traffic, revenue or conversion figures are claimed here
                      — only what the public platform actually shows.
                    </p>
                  </section>

                  {project.liveUrl ? (
                    <section id="live-demo" className="scroll-mt-28">
                      <SectionHeading index="09" title="Live Demonstration" />
                      <div className="relative mt-5 overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-6 shadow-ambient sm:flex sm:items-center sm:justify-between sm:gap-8">
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent"
                        />
                        <div className="max-w-xl">
                          <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-ink">
                            Open the live platform
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-ink/55">
                            Browse the catalogue, book a bay or try an order
                            lookup on the real site. The staff console is
                            private and is not linked from this case study.
                          </p>
                        </div>
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group mt-4 inline-flex shrink-0 items-center gap-2 rounded-full bg-gradient-to-b from-[#E4C483] to-[#C4933F] px-5 py-2.5 text-sm font-semibold text-[#1A1305] shadow-[inset_0_1px_0_rgba(255,255,255,0.45),0_10px_26px_-14px_rgba(196,147,63,0.9)] transition-[filter] hover:brightness-[1.06] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/60 sm:mt-0"
                        >
                          Visit live platform
                          <ArrowUpRight
                            size={15}
                            aria-hidden="true"
                            className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                          />
                          <span className="sr-only">(opens in a new tab)</span>
                        </a>
                      </div>
                    </section>
                  ) : null}

                  <div className="mt-12 flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 pt-6">
                    <p className="text-sm text-ink/45">
                      Want a build like this one?
                    </p>
                    <div className="flex flex-wrap gap-2">
                      <Link
                        href="/projects"
                        className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/80 bg-white px-4 py-2 text-xs font-semibold text-ink/65 transition-colors hover:border-gold/40 hover:text-gold"
                      >
                        All projects
                      </Link>
                      <Link
                        href="/start-project"
                        className="group inline-flex items-center gap-1.5 rounded-full bg-ink px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1a2130]"
                      >
                        Start a project
                        <ArrowRight
                          size={13}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </div>
                  </div>
                </>
              ) : null}
            </article>
          </div>
        </div>
      </div>
    </>
  );
}
