import { projects } from "@/lib/projects";
import { ProjectShowcase } from "@/components/projects/ProjectShowcase";
import { buildMetadata } from "@/lib/metadata";
import { PageHero } from "@/components/layout/PageHero";

export const metadata = buildMetadata("Projects", "Project case studies.");

export default function ProjectsPage() {
  return (
    <>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Projects" }]}
        eyebrow="Projects"
        title="Real work, documented honestly."
        description="Scope, screenshots and outcomes from products that are actually running — no invented case studies, no placeholder logos."
      />

      <div className="relative bg-paper">
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 mesh-paper" />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
          <ProjectShowcase projects={projects} />
        </div>
      </div>
    </>
  );
}
