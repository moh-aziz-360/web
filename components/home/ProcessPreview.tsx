const steps = [
  "Discovery",
  "Planning",
  "Design",
  "Development",
  "Testing",
  "Launch & Support",
];

export function ProcessPreview() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="text-2xl font-bold text-off-white sm:text-3xl">
        Our Process
      </h2>
      <ol className="mt-6 flex flex-wrap gap-3">
        {steps.map((step, index) => (
          <li
            key={step}
            className="flex items-center gap-2 rounded-full border border-white/10 bg-deep-blue px-4 py-2 text-sm text-off-white"
          >
            <span className="text-warm-gold">{index + 1}.</span> {step}
          </li>
        ))}
      </ol>
    </section>
  );
}