import { Cpu, Layers, ShieldCheck, Zap } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MotionReveal } from "@/components/ui/MotionReveal";

const advantages = [
  {
    icon: Cpu,
    title: "Founder-led engineering",
    description:
      "Architecture and delivery stay with the founder, not handed off to junior teams.",
  },
  {
    icon: Zap,
    title: "AI-assisted workflows",
    description:
      "Modern tooling speeds delivery without trading away code quality or review.",
  },
  {
    icon: Layers,
    title: "Vetted specialists",
    description:
      "Scale with trusted specialists when a project needs deeper coverage.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent ownership",
    description:
      "Clear scope, IP handover on final payment, and support you can hold to account.",
  },
];

export function WhyAziNxt() {
  return (
    <section className="relative overflow-hidden bg-paper">
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <SectionHeader
          eyebrow="Why AziNxt"
          title="A small studio with senior accountability."
          subtitle="Founder-led engineering and modern workflows, without the layers that slow an agency down."
        />

        <div className="mt-12 grid gap-4 sm:grid-cols-2">
          {advantages.map(({ icon: Icon, title, description }, index) => (
            <MotionReveal key={title} delay={index * 0.05}>
              <SpotlightCard className="h-full p-6 sm:p-7">
                <div className="flex items-start gap-4">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.07] text-gold">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="font-display text-base font-semibold tracking-[-0.01em] text-ink">
                      {title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink/60">
                      {description}
                    </p>
                  </div>
                </div>
              </SpotlightCard>
            </MotionReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
