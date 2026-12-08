import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import {
  services,
  maintenancePlans,
  pricingGuidance,
} from "@/content/services/services";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { SectorSolutions } from "@/components/services/SectorSolutions";

export const metadata = buildMetadata("Services", "Services and pricing guidance.");

export default function ServicesPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        eyebrow="Services"
        title="Four focused divisions. One accountable partner."
        description="Clear deliverables, honest starting estimates and a single point of responsibility from scope to handover."
      >
        <div className="flex flex-wrap gap-2">
          {services.map((service) => (
            <span
              key={service.slug}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45"
            >
              {service.title}
            </span>
          ))}
        </div>
      </PageHero>

      <div className="relative bg-paper">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 mesh-paper" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-4 md:grid-cols-2">
            {services.map((service, index) => (
              <MotionReveal key={service.slug} delay={index * 0.05}>
                <SpotlightCard className="h-full p-6 sm:p-7">
                  <div className="flex items-start justify-between gap-4">
                    <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">
                      {service.title}
                    </h2>
                    <span className="font-mono text-[10px] text-ink/25">
                      0{index + 1}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink/60">
                    {service.description}
                  </p>

                  <p className="mt-6 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-ink/35">
                    Included in the build
                  </p>
                  <ul className="mt-3 space-y-2">
                    {service.deliverables.map((deliverable) => (
                      <li
                        key={deliverable}
                        className="flex items-start gap-2.5 text-sm text-ink/70"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/[0.08] text-gold">
                          <Check size={10} aria-hidden="true" strokeWidth={3} />
                        </span>
                        {deliverable}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-start gap-2 border-t border-slate-100 pt-4">
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-gold"
                    />
                    <p className="text-xs leading-relaxed text-ink/45">
                      {service.outcome}
                    </p>
                  </div>
                </SpotlightCard>
              </MotionReveal>
            ))}
          </div>

          <SectorSolutions />

          <section className="mt-20 sm:mt-24">
            <div className="grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
              <SectionHeader
                eyebrow="Indicative pricing"
                title="Starting estimates, not hidden maths."
                subtitle="Every figure below is a starting point. Final pricing follows a written scope, so there are no surprises once work begins."
              />
              <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-ambient">
                <ul className="divide-y divide-slate-200/80">
                  {pricingGuidance.map((item) => (
                    <li
                      key={item.label}
                      className="flex flex-wrap items-center justify-between gap-2 px-5 py-4"
                    >
                      <span className="text-sm font-medium text-ink/75">
                        {item.label}
                      </span>
                      <span className="font-mono text-xs font-semibold text-[#8A6524]">
                        {item.price}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="flex flex-wrap items-center justify-between gap-3 border-t border-slate-200/80 bg-paper px-5 py-3">
                  <p className="text-xs text-ink/45">
                    Subject to written scope and discovery.
                  </p>
                  <Link
                    href="/start-project"
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold text-ink/70 transition-colors hover:text-gold"
                  >
                    Get a scoped estimate
                    <ArrowRight
                      size={13}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </div>
            </div>
          </section>

          <section className="mt-20 sm:mt-24">
            <SectionHeader
              eyebrow="Care plans"
              title="Support that keeps the product current."
              subtitle="Monthly care after launch, with the scope of each plan written plainly."
            />

            <div className="mt-10 grid gap-4 md:grid-cols-3">
              {maintenancePlans.map((plan, index) => (
                <MotionReveal key={plan.name} delay={index * 0.05}>
                  <SpotlightCard className="h-full p-6">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-base font-semibold text-ink">
                        {plan.name}
                      </h3>
                      <span className="rounded-full border border-slate-200/80 bg-paper px-2.5 py-1 font-mono text-[10px] text-ink/40">
                        0{index + 1}
                      </span>
                    </div>
                    <p className="mt-3 font-display text-2xl font-bold tracking-[-0.02em] text-ink">
                      {plan.price}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-ink/60">
                      {plan.scope}
                    </p>
                    <div className="mt-auto border-t border-slate-100 pt-4">
                      <Link
                        href="/contact"
                        className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A6524] transition-colors hover:text-gold"
                      >
                        Ask about {plan.name}
                        <ArrowRight
                          size={13}
                          aria-hidden="true"
                          className="transition-transform duration-300 group-hover:translate-x-0.5"
                        />
                      </Link>
                    </div>
                  </SpotlightCard>
                </MotionReveal>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
}
