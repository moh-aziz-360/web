import { siteConfig } from "@/lib/site-config";
import { buildMetadata } from "@/lib/metadata";
import { sectors } from "@/lib/validation";
import { ProjectQualificationForm } from "@/components/contact/ProjectQualificationForm";

export const metadata = buildMetadata(
  "Start Project",
  "Start a project with AziNxt Solutions.",
);

function resolveSector(value: string | string[] | undefined) {
  const candidate = Array.isArray(value) ? value[0] : value;
  return sectors.find((sector) => sector === candidate);
}

export default async function StartProjectPage({
  searchParams,
}: {
  searchParams: Promise<{ sector?: string | string[] }>;
}) {
  const params = await searchParams;
  const defaultSector = resolveSector(params.sector);

  return (
    <main className="mx-auto max-w-6xl px-4 py-16 sm:px-6">
      <h1 className="text-3xl font-bold text-off-white sm:text-4xl">
        Start a Project
      </h1>
      <p className="mt-4 max-w-2xl text-off-white/75">
        Tell us about your challenge. We&apos;ll respond within 24 hours.
      </p>
      {defaultSector ? (
        <p className="mt-2 font-mono text-xs uppercase tracking-widest text-warm-gold">
          Sector preselected: {defaultSector}
        </p>
      ) : null}
      <div className="mt-8 max-w-3xl">
        <ProjectQualificationForm defaultSector={defaultSector} />
      </div>
      <a
        href={siteConfig.whatsapp.href}
        target="_blank"
        rel="noopener noreferrer"
        className="mt-6 inline-block rounded-full border border-warm-gold px-6 py-3 font-semibold text-warm-gold"
      >
        Or chat on WhatsApp
      </a>
    </main>
  );
}
