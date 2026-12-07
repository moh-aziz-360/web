import { Globe2, Layers, ShieldCheck } from "lucide-react";

const items = [
  { icon: Globe2, label: "Ghanaian & International Businesses" },
  { icon: Layers, label: "End-to-End Delivery" },
  { icon: ShieldCheck, label: "Transparent Scope & Ownership" },
];

export function CredibilityBar() {
  return (
    <section className="border-y border-white/10 bg-deep-blue">
      <div className="mx-auto grid max-w-6xl gap-4 px-4 py-8 sm:grid-cols-3 sm:px-6">
        {items.map(({ icon: Icon, label }) => (
          <div key={label} className="flex items-center gap-3">
            <Icon size={22} className="text-warm-gold" />
            <span className="text-sm font-medium text-off-white">{label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}