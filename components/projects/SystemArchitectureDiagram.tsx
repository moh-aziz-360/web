import {
  ArrowDown,
  Boxes,
  Database,
  LayoutGrid,
  Lock,
  MessageCircle,
  Monitor,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

type ArchNode = {
  step: string;
  title: string;
  detail: string;
  icon: LucideIcon;
};

const nodes: ArchNode[] = [
  {
    step: "01 · Customer",
    title: "Mobile & desktop browser",
    detail:
      "Checks fitment and GH₵ pricing, books a service bay, or tracks a reference from the highway.",
    icon: Monitor,
  },
  {
    step: "02 · Interface",
    title: "Next.js storefront & booking UI",
    detail:
      "/spare-parts, /book-service and /track — search, filters, cart and the fixed-price service menu.",
    icon: LayoutGrid,
  },
  {
    step: "03 · Logic",
    title: "Inventory & order logic",
    detail:
      "Stock states, delivery fees, cart totals, and generation of order and booking references.",
    icon: Boxes,
  },
  {
    step: "04 · Storage",
    title: "Parts, orders & bookings",
    detail:
      "The records the storefront reads and the staff console maintains.",
    icon: Database,
  },
  {
    step: "05 · Dispatch",
    title: "WhatsApp confirmation",
    detail:
      "Checkout and booking open a pre-filled WhatsApp thread; MoMo, Telecel Cash and workshop slots are settled with staff.",
    icon: MessageCircle,
  },
  {
    step: "06 · Staff only",
    title: "Protected admin console",
    detail:
      "/admin/login — inventory, image uploads, order and booking queues behind a staff login.",
    icon: Lock,
  },
];

function ArchNodeCard({ node }: { node: ArchNode }) {
  const Icon = node.icon;
  return (
    <div className="rounded-xl border border-slate-200/80 bg-paper p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold/25 bg-gold/[0.07] text-gold">
          <Icon size={17} aria-hidden="true" />
        </span>
        <div>
          <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.2em] text-[#8A6524]/80">
            {node.step}
          </p>
          <p className="mt-0.5 font-display text-sm font-semibold text-ink">
            {node.title}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-ink/55">{node.detail}</p>
        </div>
      </div>
    </div>
  );
}

function FlowArrow({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-1 py-1.5" aria-hidden="true">
      <span className="font-mono text-[8px] uppercase tracking-[0.2em] text-ink/30">
        {label}
      </span>
      <span className="h-2.5 w-px bg-gold/30" />
      <ArrowDown size={12} className="text-gold/60" />
    </div>
  );
}

/**
 * Responsive HTML/SVG map of the live GUSTO Service flow. Stacks vertically on
 * small screens; the two output surfaces sit side by side from `sm` upwards.
 */
export function SystemArchitectureDiagram() {
  return (
    <figure className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-5 shadow-ambient sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8A6524]">
          System architecture
        </p>
        <span className="rounded-full border border-slate-200/80 bg-paper px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/40">
          Public flow + staff surface
        </span>
      </div>

      <div className="mt-5">
        <ArchNodeCard node={nodes[0]} />
        <FlowArrow label="HTTPS request" />
        <ArchNodeCard node={nodes[1]} />
        <FlowArrow label="Server rendering & route handlers" />
        <ArchNodeCard node={nodes[2]} />
        <FlowArrow label="Reads and writes" />
        <ArchNodeCard node={nodes[3]} />
        <FlowArrow label="On checkout or booking" />

        <div className="grid gap-3 sm:grid-cols-2">
          <ArchNodeCard node={nodes[4]} />
          <ArchNodeCard node={nodes[5]} />
        </div>
      </div>

      <figcaption className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[11px] text-ink/40">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-gold" aria-hidden="true" />
          Customer-facing flow
        </span>
        <span className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full border border-gold/60"
            aria-hidden="true"
          />
          Staff-only surface
        </span>
      </figcaption>
    </figure>
  );
}
