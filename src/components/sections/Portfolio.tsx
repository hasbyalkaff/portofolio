import { Section } from "@/components/layout/Section";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { projects } from "@/content/projects";

/**
 * Portfolio — four curated projects (prd.md §6.5).
 *
 * Two columns on desktop, one on mobile, per prd.md §6.5. `items-stretch`
 * plus the card's internal mt-auto keeps stack chips aligned across a row
 * even when summaries differ in length.
 */
export function Portfolio() {
  return (
    <Section id="portfolio">
      <SectionHeading id="portfolio" title="Portfolio" />

      <div className="grid items-stretch gap-6 md:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </Section>
  );
}
