import Link from "next/link";
import { Code2, ShoppingCart, Cpu, Wrench } from "lucide-react";

const services = [
  { icon: Code2, title: "Websites & Web Applications" },
  { icon: ShoppingCart, title: "E-Commerce Solutions" },
  { icon: Cpu, title: "Custom Business Software" },
  { icon: Wrench, title: "Maintenance & Technical Support" },
];

export function CoreServices() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="text-2xl font-bold text-off-white sm:text-3xl">
        Core Services
      </h2>
      <p className="mt-2 text-off-white/70">
        Four focused divisions. One accountable delivery partner.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ icon: Icon, title }) => (
          <Link
            key={title}
            href="/services"
            className="group rounded-xl border border-white/10 bg-deep-blue p-5 transition-colors hover:border-warm-gold/60"
          >
            <Icon size={24} className="text-warm-gold" />
            <h3 className="mt-3 font-semibold text-off-white">{title}</h3>
            <span className="mt-2 inline-flex items-center gap-1 text-sm text-warm-gold">
              Learn more
            </span>
          </Link>
        ))}
      </div>
    </section>
  );
}