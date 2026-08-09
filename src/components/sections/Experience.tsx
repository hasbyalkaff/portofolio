import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TimelineItem } from "@/components/ui/TimelineItem";
import { experience } from "@/content/experience";

/**
 * Experience — seniority made scannable (prd.md §6.3).
 *
 * A single continuous rail rather than one card per role. Cards would add
 * four boxes and four borders around content that is already sequential;
 * the rail communicates chronology, which is the actual hierarchy here.
 */
export function Experience() {
  return (
    <Section id="experience">
      <SectionHeading id="experience" title="Experience" />

      <ol className="ml-1.5 space-y-12 border-l border-border">
        {experience.map((entry) => (
          <TimelineItem key={`${entry.company}-${entry.start}`} entry={entry} />
        ))}
      </ol>
    </Section>
  );
}
