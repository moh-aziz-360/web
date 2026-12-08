import Link from "next/link";
import {
  ArrowRight,
  Car,
  GraduationCap,
  Hotel,
  ShoppingBag,
  Stethoscope,
  Tractor,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MotionReveal } from "@/components/ui/MotionReveal";
import {
  sectorSolutions,
  type TargetSector,
} from "@/content/services/sectors";

const sectorIcons = {
  Automotive: Car,
  Retail: ShoppingBag,
  Hospitality: Hotel,
  "Agriculture & Distribution": Tractor,
  Education: GraduationCap,
  "Healthcare Administration": Stethoscope,
} satisfies Record<TargetSector, LucideIcon>;

export function SectorSolutions() {
  return (
    <section className="mt-20 sm:mt-24">
      <SectionHeader
        eyebrow="Target sectors"
        title="Different industries, different bottlenecks."
        subtitle="These are the problems we hear most often in each sector, and the software we build to remove them."
      />

      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sectorSolutions.map((sector, index) => {
          const Icon = sectorIcons[sector.name];
          return (
            <MotionReveal key={sector.name} delay={index * 0.04}>
              <SpotlightCard className="h-full p-5">
                <div className="flex items-center gap-3">
                  <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-gold/25 bg-gold/[0.07] text-gold">
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <h3 className="font-display text-base font-semibold tracking-[-0.01em] text-ink">
                    {sector.name}
                  </h3>
                </div>

                <p className="mt-4 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-ink/35">
                  The operational problem
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/60">
                  {sector.problem}
                </p>

                <p className="mt-4 font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8A6524]/80">
                  What we build
                </p>
                <p className="mt-1.5 text-sm leading-relaxed text-ink/60">
                  {sector.build}
                </p>

                <div className="mt-auto border-t border-slate-100 pt-4">
                  <Link
                    href={`/start-project?sector=${encodeURIComponent(sector.name)}`}
                    className="group inline-flex items-center gap-1.5 text-xs font-semibold text-[#8A6524] transition-colors hover:text-gold"
                  >
                    Discuss a {sector.name} project
                    <ArrowRight
                      size={13}
                      aria-hidden="true"
                      className="transition-transform duration-300 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </SpotlightCard>
            </MotionReveal>
          );
        })}
      </div>
    </section>
  );
}
