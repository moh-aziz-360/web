import Link from "next/link";
import { ArrowRight, ClipboardList, FileText, ShieldCheck, Wrench } from "lucide-react";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { MotionReveal } from "@/components/ui/MotionReveal";
import { ProcessStepper } from "@/components/process/ProcessStepper";
import { processSteps } from "@/content/process/steps";

const principles = [
  {
    icon: FileText,
    title: "Written scope",
    body: "Changes outside the agreed scope are handled through written change requests, so nothing is quietly absorbed.",
  },
  {
    icon: ClipboardList,
    title: "Milestone payments",
    body: "Payments follow agreed milestones, with the final payment due before handover.",
  },
  {
    icon: ShieldCheck,
    title: "IP on handover",
    body: "Source code and intellectual property transfer to you on final payment, unless agreed otherwise in writing.",
  },
  {
    icon: Wrench,
    title: "Care after launch",
    body: "Take on a maintenance plan or self-host — both are legitimate endings to an engagement.",
  },
];

export const metadata = buildMetadata("Process", "Lead-to-delivery workflow.");

export default function ProcessPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Process" }]}
        eyebrow="Process"
        title="A lead-to-delivery workflow you can follow."
        description="Six phases with a deliverable you can hold and a checkpoint you sign off. Select a phase to see what happens, what you receive and where you approve."
      />

      <div className="relative bg-paper">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 mesh-paper" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <ProcessStepper steps={processSteps} />

          <section className="mt-20 sm:mt-24">
            <SectionHeader
              eyebrow="Delivery principles"
              title="The rules that keep a build predictable."
              subtitle="These are the commitments behind the timeline — the same ones written into every scope."
            />

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              {principles.map(({ icon: Icon, title, body }, index) => (
                <MotionReveal key={title} delay={index * 0.05}>
                  <SpotlightCard className="h-full p-6">
                    <div className="flex items-start gap-4">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-gold/25 bg-gold/[0.07] text-gold">
                        <Icon size={18} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-base font-semibold text-ink">
                          {title}
                        </h3>
                        <p className="mt-2 text-sm leading-relaxed text-ink/60">
                          {body}
                        </p>
                      </div>
                    </div>
                  </SpotlightCard>
                </MotionReveal>
              ))}
            </div>
          </section>

          <div className="mt-16 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-6 shadow-ambient">
            <div>
              <h2 className="font-display text-lg font-bold tracking-[-0.01em] text-ink">
                Start with discovery.
              </h2>
              <p className="mt-1 text-sm text-ink/50">
                Tell us about the business and we will map the first phase
                together.
              </p>
            </div>
            <Link
              href="/start-project"
              className="group inline-flex items-center gap-2 rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1a2130]"
            >
              Start a project
              <ArrowRight
                size={15}
                aria-hidden="true"
                className="transition-transform duration-300 group-hover:translate-x-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </>
  );
}
