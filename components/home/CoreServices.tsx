import Link from "next/link";
import {
  Code2,
  ShoppingCart,
  Cpu,
  Wrench,
  ArrowRight,
} from "lucide-react";

const services = [
  {
    icon: Code2,
    title: "Websites & Web Applications",
    description: "Marketing sites, portals and custom web apps built for performance.",
    deliverables: ["Responsive UI", "CMS/Admin", "SEO foundations"],
    price: "From GH₵ 2,500",
  },
  {
    icon: ShoppingCart,
    title: "E-Commerce Solutions",
    description: "Online stores with local payments, inventory and order management.",
    deliverables: ["Catalogue & search", "Cart & checkout", "Order tracking"],
    price: "From GH₵ 6,000",
  },
  {
    icon: Cpu,
    title: "Custom Business Software",
    description: "Internal tools and platforms tailored to your operations.",
    deliverables: ["Discovery & spec", "Data model", "Role-based access"],
    price: "From GH₵ 10,000+",
  },
  {
    icon: Wrench,
    title: "Maintenance & Technical Support",
    description: "Ongoing care to keep your digital assets secure and current.",
    deliverables: ["Security updates", "Monitoring", "Support"],
    price: "Care Plans from GH₵ 300/mo",
  },
];

export function CoreServices() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="font-display text-2xl font-bold text-off-white sm:text-3xl">
        Core Services
      </h2>
      <p className="mt-2 text-off-white/70">
        Four focused divisions. One accountable delivery partner.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {services.map(({ icon: Icon, title, description, deliverables, price }) => (
          <Link
            key={title}
            href="/services"
            className="group relative rounded-xl border border-white/10 bg-deep-blue/80 p-5 backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-warm-gold/50"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <Icon size={24} className="text-warm-gold" />
            <h3 className="mt-3 font-display font-semibold text-off-white">
              {title}
            </h3>
            <p className="mt-2 text-sm text-off-white/75">{description}</p>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {deliverables.map((d) => (
                <span
                  key={d}
                  className="rounded-full border border-white/10 bg-obsidian/60 px-2.5 py-1 font-mono text-xs text-off-white/70"
                >
                  {d}
                </span>
              ))}
            </div>
            <div className="mt-4 flex items-center justify-between">
              <span className="font-mono text-xs font-semibold text-warm-gold">
                {price}
              </span>
              <ArrowRight
                size={16}
                className="text-off-white/50 transition-transform group-hover:translate-x-1 group-hover:text-warm-gold"
              />
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}