import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/PageHero";

export const metadata = buildMetadata("Privacy Policy", "Privacy Policy for AziNxt Solutions.");

const sections = [
  {
    title: "What we collect",
    body: "AziNxt Solutions collects only the information you submit through our contact and project qualification forms: name, email, phone/WhatsApp, organization, sector, service needs, goals, timeline, and budget range.",
  },
  {
    title: "How it is used",
    body: "We use this information solely to respond to your enquiry, scope work, and deliver agreed services. We do not sell or share personal data with third parties for marketing.",
  },
  {
    title: "Retention",
    body: "Enquiry data may be stored in our email and project management systems for as long as needed to handle your request. You may request deletion by contacting us.",
  },
  {
    title: "Analytics",
    body: "This website may use basic analytics and cookies to understand traffic. No sensitive personal data is collected without consent.",
  },
];

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Privacy Policy" }]}
        eyebrow="Legal"
        title="Privacy Policy"
        description="What this site collects, why it is collected, and how to have it removed."
      />

      <div className="bg-paper">
        <div className="mx-auto max-w-3xl px-4 py-16 sm:px-6 sm:py-20">
          <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-ambient">
            <ol className="divide-y divide-slate-200/80">
              {sections.map((section, index) => (
                <li key={section.title} className="px-6 py-6 sm:px-8">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-[10px] font-semibold text-gold">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h2 className="font-display text-base font-semibold text-ink">
                      {section.title}
                    </h2>
                  </div>
                  <p className="mt-2 pl-7 text-sm leading-relaxed text-ink/60">
                    {section.body}
                  </p>
                </li>
              ))}
            </ol>
          </div>
          <p className="mt-5 text-xs text-ink/40">
            Questions about this policy can be sent through the contact page.
          </p>
        </div>
      </div>
    </>
  );
}
