import { buildMetadata } from "@/lib/metadata";

export const metadata = buildMetadata("Terms of Service", "Terms of Service for AziNxt Solutions.");

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-off-white sm:text-4xl">Terms of Service</h1>
      <div className="mt-6 space-y-4 text-off-white/75">
        <p>
          All work is performed under a written scope agreed before delivery begins.
          Any changes outside scope are handled via written change requests.
        </p>
        <p>
          Projects typically require an upfront deposit before work starts, with
          remaining payments tied to agreed milestones. Final payment is due on
          completion before handover.
        </p>
        <p>
          Intellectual property and source code are handed over to the client upon
          final payment, unless otherwise agreed in writing.
        </p>
        <p>
          Timelines are estimates based on scope and client feedback turnaround.
          Delays caused by late feedback or scope changes may extend delivery.
        </p>
        <p>
          Use of this website does not create a contractual relationship until a
          written agreement is signed by both parties.
        </p>
      </div>
    </main>
  );
}