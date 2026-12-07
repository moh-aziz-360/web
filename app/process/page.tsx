import { buildMetadata } from "@/lib/metadata";

const steps = [
  {
    title: "Discovery",
    description: "Understand goals, users, constraints and success measures.",
  },
  {
    title: "Planning",
    description: "Scope, timeline, milestones and ownership agreed in writing.",
  },
  {
    title: "Design",
    description: "Wireframes and visual design for review and approval.",
  },
  {
    title: "Development",
    description: "Build with clean, scalable, well-documented code.",
  },
  {
    title: "Testing",
    description: "Functional, responsive and performance checks before launch.",
  },
  {
    title: "Launch & Support",
    description: "Deploy, hand over, and support via a chosen care plan.",
  },
];

export const metadata = buildMetadata("Process", "Lead-to-delivery workflow.");

export default function ProcessPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-off-white sm:text-4xl">
        Lead-to-Delivery Workflow
      </h1>
      <ol className="mt-8 space-y-4">
        {steps.map((step, index) => (
          <li
            key={step.title}
            className="rounded-xl border border-white/10 bg-deep-blue p-5"
          >
            <div className="flex items-center gap-3">
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-warm-gold text-sm font-bold text-obsidian">
                {index + 1}
              </span>
              <h2 className="font-semibold text-off-white">{step.title}</h2>
            </div>
            <p className="mt-2 text-sm text-off-white/75">{step.description}</p>
          </li>
        ))}
      </ol>
    </main>
  );
}