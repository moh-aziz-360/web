import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Privacy Policy", "Privacy Policy for AziNxt Solutions.");

export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-off-white sm:text-4xl">Privacy Policy</h1>
      <div className="mt-6 space-y-4 text-off-white/75">
        <p>
          AziNxt Solutions collects only the information you submit through our
          contact and project qualification forms: name, email, phone/WhatsApp,
          organization, sector, service needs, goals, timeline, and budget range.
        </p>
        <p>
          We use this information solely to respond to your enquiry, scope work,
          and deliver agreed services. We do not sell or share personal data with
          third parties for marketing.
        </p>
        <p>
          Enquiry data may be stored in our email and project management systems
          for as long as needed to handle your request. You may request deletion
          by contacting us.
        </p>
        <p>
          This website may use basic analytics and cookies to understand traffic.
          No sensitive personal data is collected without consent.
        </p>
      </div>
    </main>
  );
}