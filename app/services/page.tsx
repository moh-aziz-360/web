import {
  services,
  maintenancePlans,
  pricingGuidance,
} from "@/content/services/services";
import { buildMetadata } from "@/lib/metadata";
import { SectorSolutions } from "@/components/services/SectorSolutions";

export const metadata = buildMetadata("Services", "Services and pricing guidance.");

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <header className="relative overflow-hidden rounded-2xl border border-white/10 bg-deep-blue/80 p-8 backdrop-blur-md">
        <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-warm-gold/40 to-transparent" />
        <h1 className="font-display text-3xl font-bold text-off-white sm:text-4xl">
          Services
        </h1>
        <p className="mt-3 max-w-2xl text-off-white/75">
          Four core service divisions with clear deliverables and business outcomes.
        </p>
      </header>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.slug}
            className="relative rounded-xl border border-white/10 bg-deep-blue/80 p-6 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-warm-gold/50"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <h2 className="font-display text-xl font-semibold text-off-white">
              {service.title}
            </h2>
            <p className="mt-2 text-off-white/75">{service.description}</p>
            <h3 className="mt-4 font-mono text-xs font-semibold uppercase tracking-widest text-warm-gold">
              Deliverables
            </h3>
            <ul className="mt-2 space-y-1 text-sm text-off-white/75">
              {service.deliverables.map((d) => (
                <li key={d}>• {d}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-off-white/60">
              Outcome: {service.outcome}
            </p>
          </article>
        ))}
      </div>

      <SectorSolutions />

      <section className="mt-16">
        <h2 className="font-display text-2xl font-bold text-off-white">
          Indicative Starting Guidance
        </h2>
        <p className="mt-2 text-sm text-off-white/60">
          Starting estimates only, subject to written scope.
        </p>
        <ul className="mt-4 space-y-2">
          {pricingGuidance.map((p) => (
            <li
              key={p.label}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-deep-blue/80 px-4 py-3 backdrop-blur-md"
            >
              <span className="text-off-white">{p.label}</span>
              <span className="font-mono text-sm font-semibold text-warm-gold">
                {p.price}
              </span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="font-display text-2xl font-bold text-off-white">
          Maintenance Plans
        </h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {maintenancePlans.map((plan) => (
            <article
              key={plan.name}
              className="relative rounded-xl border border-white/10 bg-deep-blue/80 p-5 backdrop-blur-md"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <h3 className="font-display font-semibold text-off-white">
                {plan.name}
              </h3>
              <p className="mt-1 font-mono font-bold text-warm-gold">
                {plan.price}
              </p>
              <p className="mt-2 text-sm text-off-white/75">{plan.scope}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}