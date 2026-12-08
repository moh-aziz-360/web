import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/PageHero";

export const metadata = buildMetadata("Terms of Service", "Terms of Service for AziNxt Solutions.");

const sections = [
  {
    title: "Scope & changes",
    body: "All work is performed under a written scope agreed before delivery begins. Any changes outside scope are handled via written change requests.",
  },
  {
    title: "Payments",
    body: "Projects typically require an upfront deposit before work starts, with remaining payments tied to agreed milestones. Final payment is due on completion before handover.",
  },
  {
    title: "Intellectual property",
    body: "Intellectual property and source code are handed over to the client upon final payment, unless otherwise agreed in writing.",
  },
  {
    title: "Timelines",
    body: "Timelines are estimates based on scope and client feedback turnaround. Delays caused by late feedback or scope changes may extend delivery.",
  },
  {
    title: "Contract",
    body: "Use of this website does not create a contractual relationship until a written agreement is signed by both parties.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Terms of Service" }]}
        eyebrow="Legal"
        title="Terms of Service"
        description="How engagements are scoped, paid for and handed over."
      />

      <div className="bg-paper">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-ambient">
            <ol className="divide-y divide-slate-200/80">
              {sections.map((section, index) => (
                <li key={section.title} className="px-6 py-6 sm:px-8">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] font-semibold text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-display text-base font-semibold text-ink">
                      {section.title}
                    </h2>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-ink/60">
                    {section.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-5 text-xs text-ink/40">
            Questions about these terms can be sent through the contact page.
          </p>
        </div>
      </div>
    </>
  );
}
