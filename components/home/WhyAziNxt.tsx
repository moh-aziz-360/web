import { Cpu, Layers, ShieldCheck, Zap } from "lucide-react";

const advantages = [
  {
    icon: Cpu,
    title: "Founder-Led Engineering",
    description:
      "Architecture and delivery stay with the founder, not handed off to junior teams.",
  },
  {
    icon: Zap,
    title: "AI-Assisted Workflows",
    description:
      "Modern tooling speeds delivery without sacrificing code quality.",
  },
  {
    icon: Layers,
    title: "Vetted Specialists",
    description:
      "Scale with trusted specialists when a project demands depth.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Ownership",
    description:
      "Clear scope, IP handover on final payment, and accountable support.",
  },
];

export function WhyAziNxt() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="font-display text-2xl font-bold text-off-white sm:text-3xl">
        Why AziNxt
      </h2>
      <p className="mt-2 text-off-white/70">
        Founder-led engineering with modern workflows beats bloated agencies.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {advantages.map(({ icon: Icon, title, description }) => (
          <div
            key={title}
            className="rounded-xl border border-white/10 bg-deep-blue/80 p-6 backdrop-blur-md"
          >
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-warm-gold/15">
              <Icon size={20} className="text-warm-gold" />
            </div>
            <h3 className="mt-4 font-display font-semibold text-off-white">
              {title}
            </h3>
            <p className="mt-2 text-sm text-off-white/75">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}