import { ArrowUpRight, Mail, MessageCircle } from "lucide-react";
import { siteConfig } from "@/lib/site-config";
import { buildMetadata } from "@/lib/metadata";
import { GeneralEnquiryForm } from "@/components/contact/GeneralEnquiryForm";

export const metadata = buildMetadata("Contact", "Contact AziNxt Solutions.");

export default function ContactPage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-off-white sm:text-4xl">Contact</h1>
      <p className="mt-4 text-off-white/75">
        Reach us on WhatsApp or email. We respond within 24 hours.
      </p>
      <div className="mt-6 grid gap-3 sm:grid-cols-2">
        <a
          href={siteConfig.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          className="group flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-deep-blue/80 px-5 py-4 backdrop-blur-md transition-colors hover:border-warm-gold/50 focus-visible:border-warm-gold/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold"
        >
          <span className="flex items-start gap-3">
            <MessageCircle
              size={18}
              aria-hidden="true"
              className="mt-0.5 shrink-0 text-warm-gold"
            />
            <span>
              <span className="block font-mono text-xs font-semibold uppercase tracking-widest text-off-white/50">
                WhatsApp
              </span>
              <span className="mt-1 block text-off-white transition-colors group-hover:text-warm-gold">
                {siteConfig.whatsapp.display}
              </span>
              <span className="sr-only">(opens in a new tab)</span>
            </span>
          </span>
          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-off-white/40 transition-colors group-hover:text-warm-gold"
          />
        </a>
        <a
          href={`mailto:${siteConfig.email}`}
          className="group flex items-start justify-between gap-4 rounded-xl border border-white/10 bg-deep-blue/80 px-5 py-4 backdrop-blur-md transition-colors hover:border-warm-gold/50 focus-visible:border-warm-gold/60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-warm-gold"
        >
          <span className="flex items-start gap-3">
            <Mail size={18} aria-hidden="true" className="mt-0.5 shrink-0 text-warm-gold" />
            <span>
              <span className="block font-mono text-xs font-semibold uppercase tracking-widest text-off-white/50">
                Email
              </span>
              <span className="mt-1 block break-all text-off-white transition-colors group-hover:text-warm-gold">
                {siteConfig.email}
              </span>
            </span>
          </span>
          <ArrowUpRight
            size={16}
            aria-hidden="true"
            className="mt-0.5 shrink-0 text-off-white/40 transition-colors group-hover:text-warm-gold"
          />
        </a>
      </div>
      <p className="mt-4 text-sm text-off-white/60">{siteConfig.location}</p>
      <div className="mt-10 max-w-2xl">
        <GeneralEnquiryForm />
      </div>
    </main>
  );
}