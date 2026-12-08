import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ProcessStepper } from "@/components/process/ProcessStepper";
import { processSteps } from "@/content/process/steps";

export function ProcessPreview() {
  return (
    <section className="relative overflow-hidden border-y border-slate-200/80 bg-white">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-lines-ink opacity-40 mask-fade-b" />
      <div className="relative mx-auto max-w-6xl px-4 py-20 sm:px-6 sm:py-24">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <SectionHeader
            eyebrow="How we work"
            title="A connected roadmap from first call to handover."
            subtitle="Six phases, each with a deliverable you can hold and a checkpoint you sign off. Click through to see what happens at each stage."
          />
          <Link
            href="/process"
            className="group inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-ink/70 transition-colors hover:text-gold"
          >
            Full process
            <ArrowUpRight
              size={15}
              aria-hidden="true"
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </Link>
        </div>

        <MotionReveal className="mt-12" delay={0.05}>
          <ProcessStepper steps={processSteps} />
        </MotionReveal>
      </div>
    </section>
  );
}
