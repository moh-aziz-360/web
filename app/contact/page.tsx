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
      <div className="mt-6 space-y-3">
        <a
          href={siteConfig.whatsapp.href}
          target="_blank"
          rel="noopener noreferrer"
          className="block rounded-lg border border-white/10 bg-deep-blue px-4 py-3 text-warm-gold hover:underline"
        >
          WhatsApp: {siteConfig.whatsapp.display}
        </a>
        <a
          href={`mailto:${siteConfig.email}`}
          className="block rounded-lg border border-white/10 bg-deep-blue px-4 py-3 text-warm-gold hover:underline"
        >
          Email: {siteConfig.email}
        </a>
        <p className="text-sm text-off-white/60">{siteConfig.location}</p>
      </div>
      <div className="mt-10 max-w-2xl">
        <GeneralEnquiryForm />
      </div>
    </main>
  );
}