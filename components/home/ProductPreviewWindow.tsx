"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ClipboardList,
  Images,
  Lock,
  MessageCircle,
  Package,
  ShieldCheck,
  Upload,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import { EASE_OUT } from "@/lib/motion";

const tabs = [
  {
    id: "storefront",
    label: "Client Storefront",
    url: "gusto-service.vercel.app",
    badge: "Live capture",
  },
  {
    id: "admin",
    label: "Admin & Inventory",
    url: "staff console · private",
    badge: "Capability map",
  },
  {
    id: "whatsapp",
    label: "WhatsApp Automation",
    url: "order handoff",
    badge: "Flow preview",
  },
] as const;

type TabId = (typeof tabs)[number]["id"];

const adminCapabilities: Array<{ icon: LucideIcon; label: string; detail: string }> = [
  { icon: Package, label: "Inventory", detail: "Stock states stay in step with the shelf" },
  { icon: Images, label: "Catalogue media", detail: "Part photographs uploaded by staff" },
  { icon: ClipboardList, label: "Queues", detail: "Orders and workshop bookings side by side" },
  { icon: Upload, label: "Content edits", detail: "Prices and fitment notes updated in place" },
  { icon: Users, label: "Staff access", detail: "Role-gated routes behind a login" },
  { icon: ShieldCheck, label: "Separation", detail: "Public pages only read what they need" },
];

function BrowserChrome({ url, badge }: { url: string; badge: string }) {
  return (
    <div className="flex items-center gap-3 border-b border-white/[0.06] bg-white/[0.02] px-3 py-2.5 sm:px-4">
      <div className="flex items-center gap-1.5" aria-hidden="true">
        <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]/80" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]/80" />
      </div>
      <div className="flex min-w-0 flex-1 items-center gap-2 rounded-md border border-white/[0.06] bg-[#05080F] px-2.5 py-1">
        <Lock size={10} aria-hidden="true" className="shrink-0 text-white/30" />
        <span className="truncate font-mono text-[10px] text-white/45 sm:text-[11px]">{url}</span>
      </div>
      <span className="hidden shrink-0 rounded-full border border-warm-gold/25 bg-warm-gold/[0.08] px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.16em] text-warm-gold sm:inline">
        {badge}
      </span>
    </div>
  );
}

function StorefrontPanel() {
  return (
    <motion.div
      key="storefront"
      initial={{ opacity: 0, scale: 1.01 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.995 }}
      transition={{ duration: 0.35, ease: EASE_OUT }}
      className="absolute inset-0"
    >
      <Image
        src="/images/projects/gusto-hero-storefront.png"
        alt="GUSTO Service storefront showing the spare-parts shelf, vehicle categories and live stock states"
        fill
        priority
        sizes="(min-width: 1152px) 1100px, 100vw"
        className="object-cover object-top"
      />
    </motion.div>
  );
}

function AdminPanel() {
  return (
    <motion.div
      key="admin"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: EASE_OUT }}
      className="absolute inset-0 overflow-y-auto p-4 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-warm-gold">
            Staff console
          </p>
          <p className="mt-1 font-display text-base font-semibold text-white sm:text-lg">
            Inventory &amp; order operations
          </p>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-white/50">
          <Lock size={10} aria-hidden="true" />
          Login required
        </span>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-3">
        {adminCapabilities.map(({ icon: Icon, label, detail }) => (
          <div
            key={label}
            className="rounded-lg border border-white/[0.07] bg-white/[0.025] p-3"
          >
            <span className="flex h-7 w-7 items-center justify-center rounded-md border border-warm-gold/25 bg-warm-gold/10 text-warm-gold">
              <Icon size={14} aria-hidden="true" />
            </span>
            <p className="mt-2 text-[12px] font-semibold text-white/85">{label}</p>
            <p className="mt-1 hidden text-[11px] leading-snug text-white/40 sm:block">
              {detail}
            </p>
          </div>
        ))}
      </div>

      <p className="mt-4 rounded-lg border border-white/[0.07] bg-[#05080F] px-3 py-2 font-mono text-[10px] leading-relaxed text-white/35">
        Capability map of the staff surface. The live admin console is private and
        is not captured anywhere on this site.
      </p>
    </motion.div>
  );
}

function WhatsAppPanel() {
  return (
    <motion.div
      key="whatsapp"
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      transition={{ duration: 0.3, ease: EASE_OUT }}
      className="absolute inset-0 overflow-y-auto p-4 sm:p-6"
    >
      <div className="mx-auto flex h-full w-full max-w-md flex-col">
        <div className="flex items-center justify-between rounded-t-xl border border-white/[0.07] bg-[#0C1512] px-4 py-2.5">
          <div className="flex items-center gap-2.5">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#1F7A54]/30 text-[#4ADE80]">
              <MessageCircle size={14} aria-hidden="true" />
            </span>
            <div>
              <p className="text-[12px] font-semibold text-white/85">GUSTO Service</p>
              <p className="font-mono text-[9px] uppercase tracking-[0.14em] text-[#4ADE80]/70">
                Order handoff
              </p>
            </div>
          </div>
          <span className="font-mono text-[9px] uppercase tracking-[0.14em] text-white/30">
            Pre-filled
          </span>
        </div>

        <div className="flex-1 space-y-3 rounded-b-xl border border-t-0 border-white/[0.07] bg-[#080D0B] p-4">
          <div className="ml-auto max-w-[85%] rounded-xl rounded-tr-sm border border-[#1F7A54]/30 bg-[#123124] px-3.5 py-2.5 text-[12px] leading-relaxed text-white/80">
            Hi GUSTO — I&apos;d like to confirm this order from the site.
          </div>

          <div className="ml-auto max-w-[85%] rounded-xl border border-white/10 bg-white/[0.03] p-3">
            <p className="font-mono text-[9px] uppercase tracking-[0.16em] text-warm-gold">
              Order summary
            </p>
            <ul className="mt-2 space-y-1 text-[11px] text-white/55">
              <li>Parts and quantities</li>
              <li>Pickup or delivery</li>
              <li>Total in GH₵</li>
              <li>Reference the counter can find</li>
            </ul>
          </div>

          <div className="mr-auto max-w-[85%] rounded-xl rounded-tl-sm border border-white/[0.07] bg-white/[0.06] px-3.5 py-2.5 text-[12px] leading-relaxed text-white/80">
            Confirmed. Pay by MTN MoMo, Telecel Cash, or cash on collection.
          </div>

          <p className="pt-1 text-[10px] leading-relaxed text-white/30">
            Illustrative thread. The live site opens WhatsApp with the order
            summary already written — no customer data shown.
          </p>
        </div>
      </div>
    </motion.div>
  );
}

/**
 * Tabbed product window under the hero. Storefront shows a real capture of the
 * live platform; the admin and WhatsApp tabs show honest flow previews rather
 * than invented screenshots.
 */
export function ProductPreviewWindow() {
  const [active, setActive] = useState<TabId>("storefront");
  const activeTab = tabs.find((tab) => tab.id === active) ?? tabs[0];

  return (
    <div>
      <div
        className="flex flex-wrap items-center justify-center gap-1 rounded-full border border-white/10 bg-white/[0.03] p-1 backdrop-blur"
        role="tablist"
        aria-label="Product preview"
      >
        {tabs.map((tab) => {
          const isActive = tab.id === active;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={isActive}
              aria-controls={`preview-${tab.id}`}
              onClick={() => setActive(tab.id)}
              className={cn(
                "relative rounded-full px-3 py-1.5 text-[11px] font-medium transition-colors sm:px-4 sm:text-xs",
                isActive ? "text-white" : "text-white/50 hover:text-white/80",
              )}
            >
              {isActive ? (
                <motion.span
                  layoutId="hero-preview-tab"
                  className="absolute inset-0 rounded-full bg-white/[0.1] ring-1 ring-inset ring-white/15"
                  transition={{ type: "spring", stiffness: 380, damping: 32 }}
                />
              ) : null}
              <span className="relative z-10">{tab.label}</span>
            </button>
          );
        })}
      </div>

      <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#060A12] shadow-[0_50px_140px_-50px_rgba(0,0,0,0.95)]">
        <BrowserChrome url={activeTab.url} badge={activeTab.badge} />
        <div
          id={`preview-${active}`}
          role="tabpanel"
          className="relative aspect-[16/10] w-full overflow-hidden bg-[#05080F]"
        >
          <AnimatePresence mode="wait" initial={false}>
            {active === "storefront" ? <StorefrontPanel /> : null}
            {active === "admin" ? <AdminPanel /> : null}
            {active === "whatsapp" ? <WhatsAppPanel /> : null}
          </AnimatePresence>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-white/[0.06]"
          />
        </div>
      </div>

      <p className="mt-3 text-center font-mono text-[10px] uppercase tracking-[0.16em] text-white/30">
        Built by AziNxt · public pages captured live, staff console kept private
      </p>
    </div>
  );
}
