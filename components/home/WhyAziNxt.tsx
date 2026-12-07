import { CheckCircle2 } from "lucide-react";

const points = [
  "Founder-led architecture and delivery",
  "AI-assisted workflows for speed",
  "Vetted specialists for scale",
  "Clear scope, ownership and handover",
];

export function WhyAziNxt() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h2 className="text-2xl font-bold text-off-white sm:text-3xl">
        Why AziNxt
      </h2>
      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {points.map((point) => (
          <li key={point} className="flex items-center gap-3 text-off-white/85">
            <CheckCircle2 size={20} className="text-warm-gold" />
            {point}
          </li>
        ))}
      </ul>
    </section>
  );
}