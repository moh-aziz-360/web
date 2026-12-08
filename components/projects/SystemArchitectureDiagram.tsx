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
    <div className="relative rounded-xl border border-white/10 bg-deep-blue/90 p-4">
      <div className="flex items-start gap-3">
        <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-warm-gold/30 bg-warm-gold/10 text-warm-gold">
          <Icon size={18} aria-hidden="true" />
        </span>
        <div>
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-warm-gold/70">
            {node.step}
          </p>
          <p className="mt-0.5 font-display text-sm font-semibold text-off-white">
            {node.title}
          </p>
          <p className="mt-1 text-xs leading-relaxed text-off-white/60">
            {node.detail}
          </p>
        </div>
      </div>
    </div>
  );
}

function FlowArrow({ label }: { label: string }) {
  return (
    <div className="flex flex-col items-center gap-1 py-1.5" aria-hidden="true">
      <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-off-white/35">
        {label}
      </span>
      <span className="h-2.5 w-px bg-warm-gold/30" />
      <ArrowDown size={13} className="text-warm-gold/60" />
    </div>
  );
}

/**
 * Responsive HTML/SVG map of the live GUSTO Service flow. Stacks vertically on
 * small screens; the two output surfaces sit side by side from `sm` upwards.
 */
export function SystemArchitectureDiagram() {
  return (
    <figure className="relative overflow-hidden rounded-2xl border border-white/10 bg-obsidian/60 p-5 backdrop-blur-md sm:p-7">
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-warm-gold/40 to-transparent" />

      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-mono text-xs font-semibold uppercase tracking-widest text-warm-gold">
          System architecture
        </p>
        <span className="rounded-full border border-white/10 bg-obsidian/60 px-2.5 py-1 font-mono text-[10px] uppercase tracking-widest text-off-white/50">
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

      <figcaption className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-off-white/50">
        <span className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-warm-gold" aria-hidden="true" />
          Customer-facing flow
        </span>
        <span className="flex items-center gap-2">
          <span
            className="h-2 w-2 rounded-full border border-warm-gold/60"
            aria-hidden="true"
          />
          Staff-only surface
        </span>
      </figcaption>
    </figure>
  );
}
