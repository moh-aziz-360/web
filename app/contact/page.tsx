import { ArrowUpRight, Check, Mail, MapPin, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/ui/SectionHeader";
import { GeneralEnquiryForm } from "@/components/contact/GeneralEnquiryForm";

const expectations = [
  "A reply within 24 hours",
  "A short call to understand the problem",
  "A scoped next step, in writing",
];

export const metadata = buildMetadata("Contact", "Contact AziNxt Solutions.");

export default function ContactPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Contact" }]}
        eyebrow="Contact"
        title="Talk to the person who will build it."
        description="WhatsApp is usually fastest. Email works when you need to attach a brief, a drawing or an existing system."
      />

      <div className="relative bg-paper">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 mesh-paper" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-12">
            <div>
              <SectionHeader
                eyebrow="Channels"
                title="Two direct lines."
                subtitle="No ticket queue and no account to create — both links reach the same person."
              />

              <div className="mt-8 space-y-3">
                <a
                  href={siteConfig.whatsapp.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-start justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-ambient transition-colors hover:border-gold/40 focus-visible:border-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
                >
                  <span className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold/25 bg-gold/[0.07] text-gold">
                      <MessageCircle size={16} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/40">
                        WhatsApp
                      </span>
                      <span className="mt-1 block text-sm font-medium text-ink/80 transition-colors group-hover:text-[#8A6524]">
                        {siteConfig.whatsapp.display}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-ink/30 transition-colors group-hover:text-gold"
                  />
                  <span className="sr-only">(opens in a new tab)</span>
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  className="group flex items-start justify-between gap-4 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-ambient transition-colors hover:border-gold/40 focus-visible:border-gold/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold/40"
                >
                  <span className="flex items-start gap-3">
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-gold/25 bg-gold/[0.07] text-gold">
                      <Mail size={16} aria-hidden="true" />
                    </span>
                    <span>
                      <span className="block font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/40">
                        Email
                      </span>
                      <span className="mt-1 block break-all text-sm font-medium text-ink/80 transition-colors group-hover:text-[#8A6524]">
                        {siteConfig.email}
                      </span>
                    </span>
                  </span>
                  <ArrowUpRight
                    size={15}
                    aria-hidden="true"
                    className="mt-1 shrink-0 text-ink/30 transition-colors group-hover:text-gold"
                  />
                </a>

                <div className="flex items-center gap-3 rounded-2xl border border-slate-200/80 bg-white px-5 py-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200/80 bg-paper text-ink/40">
                    <MapPin size={16} aria-hidden="true" />
                  </span>
                  <div>
                    <span className="block font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/40">
                      Based in
                    </span>
                    <span className="mt-1 block text-sm font-medium text-ink/70">
                      {siteConfig.location}
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 rounded-2xl border border-slate-200/80 bg-white p-5">
                <p className="font-mono text-[9px] font-semibold uppercase tracking-[0.18em] text-ink/35">
                  What happens next
                </p>
                <ul className="mt-3 space-y-2.5">
                  {expectations.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-sm text-ink/65">
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border border-gold/30 bg-gold/[0.08] text-gold">
                        <Check size={9} aria-hidden="true" strokeWidth={3} />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200/80 bg-white p-6 shadow-ambient sm:p-8">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">
                  Send a general enquiry
                </h2>
                <span className="rounded-full border border-slate-200/80 bg-paper px-2.5 py-1 font-mono text-[9px] uppercase tracking-[0.14em] text-ink/35">
                  Replies in 24h
                </span>
              </div>
              <p className="mt-2 text-sm text-ink/50">
                A few lines about the problem is enough to start.
              </p>
              <div className="mt-6">
                <GeneralEnquiryForm />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
