const steps = [
  {
    number: "01",
    title: "Discovery",
    description: "Understand goals, users, constraints and success measures.",
    deliverable: "Discovery notes & scope outline",
  },
  {
    number: "02",
    title: "Planning",
    description: "Scope, timeline, milestones and ownership agreed in writing.",
    deliverable: "Written scope & timeline",
  },
  {
    number: "03",
    title: "Design",
    description: "Wireframes and visual design for review and approval.",
    deliverable: "Approved designs",
  },
  {
    number: "04",
    title: "Development",
    description: "Build with clean, scalable, well-documented code.",
    deliverable: "Working software",
  },
  {
    number: "05",
    title: "Testing",
    description: "Functional, responsive and performance checks before launch.",
    deliverable: "Tested release candidate",
  },
  {
    number: "06",
    title: "Launch & Support",
    description: "Deploy, hand over, and support via a chosen care plan.",
    deliverable: "Live product & handover",
  },
];

export function ProcessPreview() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="font-display text-2xl font-bold text-off-white sm:text-3xl">
        Our Process
      </h2>
      <p className="mt-2 text-off-white/70">
        A connected engineering roadmap from idea to launch.
      </p>
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step) => (
          <div
            key={step.number}
            className="relative rounded-xl border border-white/10 bg-deep-blue/80 p-5 backdrop-blur-md"
          >
            <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-warm-gold font-mono text-sm font-bold text-obsidian">
                {step.number}
              </span>
              <h3 className="font-display font-semibold text-off-white">
                {step.title}
              </h3>
            </div>
            <p className="mt-3 text-sm text-off-white/75">{step.description}</p>
            <p className="mt-3 font-mono text-xs text-warm-gold/80">
              Deliverable: {step.deliverable}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}