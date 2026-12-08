import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  FileText,
  Layers,
  ShieldCheck,
} from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MotionReveal } from "@/components/ui/MotionReveal";

const model = [
  "Founder-led architecture and delivery",
  "AI-assisted workflows for speed and quality",
  "Vetted specialists for scale",
];

const principles = [
  {
    icon: FileText,
    title: "Scope in writing",
    body: "Every engagement starts from a written scope, so changes are visible and priced instead of absorbed silently.",
  },
  {
    icon: Layers,
    title: "Built in the open",
    body: "Progress lands on a preview link while features are built, so feedback arrives before the launch date.",
  },
  {
    icon: ShieldCheck,
    title: "Clear ownership",
    body: "Source code and IP transfer on final payment, as agreed in the scope — no lock-in by design.",
  },
];

export const metadata = buildMetadata("About", "About AziNxt Solutions.");

export default function AboutPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="About"
        title="A founder-led studio built for accountable delivery."
        description="AziNxt Solutions designs and builds websites, e-commerce platforms and custom business software — with architecture and delivery kept close to the person responsible for it."
      />

      <div className="relative bg-paper">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 mesh-paper" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-4 lg:grid-cols-[1.15fr_0.85fr]">
            <MotionReveal>
              <SpotlightCard className="h-full p-6 sm:p-8">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A6524]">
                  Hybrid engineering model
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-ink">
                  Senior work, modern tooling, no agency layers.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">
                  The studio pairs founder-led engineering with AI-assisted
                  workflows and a small bench of vetted specialists. That keeps
                  the person who scoped the work on the work — and lets a single
                  engagement flex without becoming a committee.
                </p>

                <ul className="mt-6 space-y-3">
                  {model.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-sm text-ink/70">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/[0.08] text-gold">
                        <Check size={11} aria-hidden="true" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </SpotlightCard>
            </MotionReveal>

            <MotionReveal delay={0.06}>
              <SpotlightCard className="h-full p-6 sm:p-8">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A6524]">
                  Founder portfolio
                </p>
                <h2 className="mt-3 font-display text-2xl font-bold tracking-[-0.025em] text-ink">
                  Where the experiments live.
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink/60">
                  Smaller personal builds and experiments sit on a separate
                  developer portfolio, so this site stays focused on client
                  case studies.
                </p>

                <a
                  href={siteConfig.founderPortfolio.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group mt-6 inline-flex items-center gap-2 rounded-full border border-slate-200/80 bg-paper px-4 py-2 text-xs font-semibold text-ink/70 transition-colors hover:border-gold/40 hover:text-gold"
                >
                  {siteConfig.founderPortfolio.name}
                  <ArrowUpRight
                    size={13}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>

                <dl className="mt-8 space-y-3 border-t border-slate-100 pt-6 text-sm">
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-ink/40">Base</dt>
                    <dd className="text-right text-ink/70">{siteConfig.location}</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-ink/40">Replies</dt>
                    <dd className="text-right text-ink/70">Within 24 hours</dd>
                  </div>
                  <div className="flex items-baseline justify-between gap-4">
                    <dt className="text-ink/40">Working with</dt>
                    <dd className="text-right text-ink/70">
                      Ghanaian &amp; international businesses
                    </dd>
                  </div>
                </dl>
              </SpotlightCard>
            </MotionReveal>
          </div>

          <section className="mt-20 sm:mt-24">
            <SectionHeader
              eyebrow="How we work"
              title="Three things we refuse to leave vague."
              subtitle="The commercial basics are set out before design starts, not after a disagreement."
            />

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {principles.map(({ icon: Icon, title, body }, index) => (
                <MotionReveal key={title} delay={index * 0.05}>
                  <SpotlightCard className="h-full p-6">
                    <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.07] text-gold">
                      <Icon size={18} aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-display text-base font-semibold text-ink">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/60">{body}</p>
                  </SpotlightCard>
                </MotionReveal>
              ))}
            </div>
          </section>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-ambient">
            <div>
              <h2 className="font-display text-lg font-bold tracking-[-0.01em] text-ink">
                Tell us what is slowing the business down.
              </h2>
              <p className="mt-1 text-sm text-ink/50">
                A short brief is enough to start — we will come back with a
                scoped next step.
              </p>
            </div>
            <Link
              href="/start-project"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1a2130]"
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
      </div>
    </>
  );
}
