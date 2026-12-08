import { ArrowRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MotionReveal } from "@/components/ui/MotionReveal";

/**
 * Decorative miniatures. They illustrate the shape of each build without
 * inventing product screenshots or metrics.
 */
function WebsiteMiniature() {
  return (
    <div aria-hidden="true" className="rounded-xl border border-slate-200/80 bg-paper p-3">
      <div className="flex items-center gap-1.5">
        <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
        <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
        <span className="h-1.5 w-1.5 rounded-full bg-slate-300" />
        <span className="ml-2 h-2 flex-1 rounded-full bg-slate-200/90" />
      </div>
      <div className="mt-3 grid gap-2 sm:grid-cols-[1.15fr_1fr]">
        <div className="space-y-1.5">
          <div className="h-2 w-4/5 rounded-full bg-ink/80" />
          <div className="h-1.5 w-full rounded-full bg-slate-200" />
          <div className="h-1.5 w-5/6 rounded-full bg-slate-200" />
          <div className="mt-2.5 h-4 w-16 rounded-full bg-gradient-to-b from-[#E4C483] to-[#C4933F]" />
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          {[0, 1, 2, 3].map((index) => (
            <div key={index} className="rounded-md border border-slate-200/80 bg-white p-1.5">
              <div className="h-4 rounded bg-slate-100" />
              <div className="mt-1 h-1 w-3/4 rounded-full bg-slate-200" />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function StoreMiniature() {
  return (
    <div aria-hidden="true" className="rounded-xl border border-slate-200/80 bg-paper p-3">
      <div className="flex items-center justify-between">
        <div className="h-2 w-16 rounded-full bg-ink/70" />
        <div className="flex items-center gap-1 rounded-full border border-gold/25 bg-gold/[0.08] px-2 py-0.5">
          <span className="h-1 w-1 rounded-full bg-gold" />
          <span className="h-1 w-5 rounded-full bg-gold/50" />
        </div>
      </div>
      <div className="mt-2.5 grid grid-cols-3 gap-1.5">
        {[0, 1, 2, 3, 4, 5].map((index) => (
          <div key={index} className="rounded-md border border-slate-200/80 bg-white p-1.5">
            <div className="h-6 rounded bg-gradient-to-br from-slate-100 to-slate-200/70" />
            <div className="mt-1 h-1 w-full rounded-full bg-slate-200" />
            <div className="mt-1 h-1 w-1/2 rounded-full bg-gold/50" />
          </div>
        ))}
      </div>
    </div>
  );
}

function SoftwareMiniature() {
  return (
    <div aria-hidden="true" className="flex gap-2 rounded-xl border border-slate-200/80 bg-paper p-3">
      <div className="w-12 shrink-0 space-y-1.5">
        <div className="h-1.5 w-full rounded-full bg-ink/60" />
        <div className="h-1.5 w-3/4 rounded-full bg-slate-200" />
        <div className="h-1.5 w-5/6 rounded-full bg-slate-200" />
        <div className="h-1.5 w-2/3 rounded-full bg-slate-200" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="grid grid-cols-3 gap-1.5">
          {[0, 1, 2].map((index) => (
            <div key={index} className="rounded-md border border-slate-200/80 bg-white px-1.5 py-1">
              <div className="h-1 w-6 rounded-full bg-slate-200" />
              <div className="mt-1 h-2 w-8 rounded-full bg-ink/60" />
            </div>
          ))}
        </div>
        <div className="mt-2 flex h-16 items-end gap-1.5 rounded-md border border-slate-200/80 bg-white p-2">
          {[38, 62, 48, 80, 56, 92].map((height, index) => (
            <div
              key={index}
              className="flex-1 rounded-t bg-gradient-to-t from-[#C4933F]/70 to-[#E4C483]"
              style={{ height: `${height}%` }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}

function CareMiniature() {
  return (
    <div aria-hidden="true" className="rounded-xl border border-slate-200/80 bg-paper p-3">
      <div className="flex items-center justify-between">
        <div className="h-2 w-20 rounded-full bg-ink/70" />
        <span className="rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 text-[9px] font-semibold uppercase tracking-[0.12em] text-emerald-700">
          Healthy
        </span>
      </div>
      <svg viewBox="0 0 240 56" className="mt-2 h-14 w-full" role="presentation">
        <defs>
          <linearGradient id="care-fill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#C4933F" stopOpacity="0.28" />
            <stop offset="100%" stopColor="#C4933F" stopOpacity="0" />
          </linearGradient>
        </defs>
        <path
          d="M0 42 L26 42 L34 30 L44 46 L56 18 L68 42 L90 42 L98 34 L108 44 L120 26 L132 42 L156 42 L164 36 L176 44 L188 22 L200 42 L240 42 L240 56 L0 56 Z"
          fill="url(#care-fill)"
        />
        <path
          d="M0 42 L26 42 L34 30 L44 46 L56 18 L68 42 L90 42 L98 34 L108 44 L120 26 L132 42 L156 42 L164 36 L176 44 L188 22 L200 42 L240 42"
          fill="none"
          stroke="#C4933F"
          strokeWidth="1.6"
          strokeLinejoin="round"
          strokeLinecap="round"
        />
      </svg>
      <div className="mt-1 flex justify-between font-mono text-[9px] uppercase tracking-[0.14em] text-slate-400">
        <span>Security updates</span>
        <span>Monitoring</span>
        <span>Support</span>
      </div>
    </div>
  );
}

const services = [
  {
    title: "Websites & Web Applications",
    description:
      "Marketing sites, portals and custom web apps built for performance, clarity and search visibility.",
    deliverables: ["Responsive UI", "CMS or admin", "SEO foundations"],
    price: "From GH₵ 2,500",
    span: "lg:col-span-7",
    miniature: WebsiteMiniature,
    linkLabel: "See website delivery",
  },
  {
    title: "E-Commerce Solutions",
    description:
      "Online stores with local payment flows, live inventory and an order queue your team can run.",
    deliverables: ["Catalogue & search", "Cart & checkout", "Order tracking"],
    price: "From GH₵ 6,000",
    span: "lg:col-span-5",
    miniature: StoreMiniature,
    linkLabel: "See e-commerce delivery",
  },
  {
    title: "Custom Business Software",
    description:
      "Internal tools and platforms modelled on how your operation actually runs, not a template.",
    deliverables: ["Discovery & spec", "Data model", "Role-based access"],
    price: "From GH₵ 10,000+",
    span: "lg:col-span-5",
    miniature: SoftwareMiniature,
    linkLabel: "See custom software delivery",
  },
  {
    title: "Maintenance & Technical Support",
    description:
      "Ongoing care that keeps the product secure, monitored and current after launch.",
    deliverables: ["Security updates", "Monitoring", "Priority support"],
    price: "Care plans from GH₵ 300/mo",
    span: "lg:col-span-7",
    miniature: CareMiniature,
    linkLabel: "See maintenance plans",
  },
] as const;

export function CoreServices() {
  return (
    <section className="relative overflow-hidden bg-paper">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 mesh-paper" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="Core services"
            title="Four divisions. One accountable delivery partner."
            subtitle="Every engagement is scoped in writing, built in the open and handed over with the code."
          />
          <div className="shrink-0 font-mono text-[10px] uppercase tracking-[0.18em] text-ink/35">
            Indicative starts
          </div>
        </div>

        <div className="mt-12 grid gap-4 lg:grid-cols-12">
          {services.map((service, index) => {
            const Miniature = service.miniature;
            return (
              <MotionReveal
                key={service.title}
                delay={index * 0.06}
                className={service.span}
              >
                <SpotlightCard
                  href="/services"
                  hrefLabel={service.linkLabel}
                  className="h-full p-5 sm:p-6"
                >
                  <Miniature />

                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                    <h3 className="font-display text-lg font-semibold tracking-[-0.01em] text-ink">
                      {service.title}
                    </h3>
                    <span className="rounded-full border border-gold/25 bg-gold/[0.07] px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-[#8A6524]">
                      {service.price}
                    </span>
                  </div>

                  <p className="mt-2.5 text-sm leading-relaxed text-ink/60">
                    {service.description}
                  </p>

                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {service.deliverables.map((item) => (
                      <li
                        key={item}
                        className="rounded-full border border-slate-200/80 bg-paper px-2.5 py-1 text-[11px] text-ink/60"
                      >
                        {item}
                      </li>
                    ))}
                  </ul>

                  <div className="mt-auto flex items-center justify-between border-t border-slate-100 pt-4">
                    <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-ink/35">
                      Explore
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full border border-slate-200/80 text-ink/40 transition-all duration-300 group-hover:border-gold/40 group-hover:bg-gold/[0.08] group-hover:text-gold">
                      <ArrowRight size={13} aria-hidden="true" />
                    </span>
                  </div>
                </SpotlightCard>
              </MotionReveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
