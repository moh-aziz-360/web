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
    <section className="mt-16">
      <h2 className="font-display text-2xl font-bold text-off-white">
        Target Sectors We Serve
      </h2>
      <p className="mt-2 max-w-2xl text-off-white/70">
        Each sector runs into a different operational bottleneck. These are the
        problems we hear most often and the software we build to remove them.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sectorSolutions.map((sector) => {
          const Icon = sectorIcons[sector.name];
          return (
            <article
              key={sector.name}
              className="relative flex flex-col rounded-xl border border-white/10 bg-deep-blue/80 p-5 backdrop-blur-md transition-colors hover:border-warm-gold/40"
            >
              <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
              <div className="flex items-center gap-3">
                <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-warm-gold/30 bg-warm-gold/10 text-warm-gold">
                  <Icon size={18} aria-hidden="true" />
                </span>
                <h3 className="font-display font-semibold text-off-white">
                  {sector.name}
                </h3>
              </div>

              <p className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-off-white/40">
                The operational problem
              </p>
              <p className="mt-1 text-sm text-off-white/75">{sector.problem}</p>

              <p className="mt-4 font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-warm-gold/80">
                What we build
              </p>
              <p className="mt-1 text-sm text-off-white/75">{sector.build}</p>

              <Link
                href={`/start-project?sector=${encodeURIComponent(sector.name)}`}
                className="group mt-5 inline-flex items-center gap-2 self-start rounded-full border border-warm-gold/40 px-3.5 py-1.5 text-xs font-semibold text-warm-gold transition-colors hover:bg-warm-gold hover:text-obsidian focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold focus-visible:ring-offset-2 focus-visible:ring-offset-obsidian"
              >
                Discuss a {sector.name} project
                <ArrowRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-0.5"
                />
              </Link>
            </article>
          );
        })}
      </div>
    </section>
  );
}
