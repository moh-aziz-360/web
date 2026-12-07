import {
  services,
  maintenancePlans,
  pricingGuidance,
} from "@/content/services/services";
import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Services", "Services and pricing guidance.");

export default function ServicesPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-off-white sm:text-4xl">Services</h1>
      <p className="mt-3 max-w-2xl text-off-white/75">
        Four core service divisions with clear deliverables and business outcomes.
      </p>

      <div className="mt-10 grid gap-6 md:grid-cols-2">
        {services.map((service) => (
          <article
            key={service.slug}
            className="rounded-xl border border-white/10 bg-deep-blue p-6"
          >
            <h2 className="text-xl font-semibold text-off-white">
              {service.title}
            </h2>
            <p className="mt-2 text-off-white/75">{service.description}</p>
            <h3 className="mt-4 text-sm font-semibold text-warm-gold">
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

      <section className="mt-16">
        <h2 className="text-2xl font-bold text-off-white">
          Indicative Starting Guidance
        </h2>
        <p className="mt-2 text-sm text-off-white/60">
          Starting estimates only, subject to written scope.
        </p>
        <ul className="mt-4 space-y-2">
          {pricingGuidance.map((p) => (
            <li
              key={p.label}
              className="flex items-center justify-between rounded-lg border border-white/10 bg-deep-blue px-4 py-3"
            >
              <span className="text-off-white">{p.label}</span>
              <span className="font-semibold text-warm-gold">{p.price}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-16">
        <h2 className="text-2xl font-bold text-off-white">Maintenance Plans</h2>
        <div className="mt-4 grid gap-4 md:grid-cols-3">
          {maintenancePlans.map((plan) => (
            <article
              key={plan.name}
              className="rounded-xl border border-white/10 bg-deep-blue p-5"
            >
              <h3 className="font-semibold text-off-white">{plan.name}</h3>
              <p className="mt-1 font-bold text-warm-gold">{plan.price}</p>
              <p className="mt-2 text-sm text-off-white/75">{plan.scope}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}