import { buildMetadata } from "@/lib/metadata";
import { sectors } from "@/lib/validation";
import { PageHero } from "@/components/layout/PageHero";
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
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Start a project" }]}
        eyebrow="Start a project"
        title="Build the brief in a couple of minutes."
        description="Pick the shape of the work, set a budget range and describe the bottleneck. You will see the brief assemble as you go."
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
            Replies within 24 hours
          </span>
          <span className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-white/45">
            No obligation
          </span>
          {defaultSector ? (
            <span className="rounded-full border border-warm-gold/30 bg-warm-gold/[0.08] px-3 py-1 font-mono text-[10px] uppercase tracking-[0.14em] text-warm-gold">
              Sector preselected: {defaultSector}
            </span>
          ) : null}
        </div>
      </PageHero>

      <div className="relative bg-paper">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 mesh-paper" />
        <div className="relative mx-auto max-w-6xl px-4 py-14 sm:px-6 sm:py-20">
          <ProjectQualificationForm defaultSector={defaultSector} />
        </div>
      </div>
    </>
  );
}
