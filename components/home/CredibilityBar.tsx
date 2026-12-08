import { Globe2, Layers, ShieldCheck } from "lucide-react";

const items = [
  { icon: Globe2, label: "Ghanaian & international businesses" },
  { icon: Layers, label: "End-to-end delivery" },
  { icon: ShieldCheck, label: "Transparent scope & ownership" },
];

export function CredibilityBar() {
  return (
    <section className="border-b border-slate-200/80 bg-white">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <ul className="grid divide-y divide-slate-200/80 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          {items.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-3 py-5 sm:justify-center sm:px-6">
              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-gold/20 bg-gold/[0.07] text-gold">
                <Icon size={14} aria-hidden="true" />
              </span>
              <span className="text-[13px] font-medium text-ink/65">{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
