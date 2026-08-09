import {
  Browser,
  Code,
  Database,
  StackSimple,
  Terminal,
} from "@phosphor-icons/react/dist/ssr";
import { Section } from "@/components/layout/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TechChip } from "@/components/ui/TechChip";
import { skills } from "@/content/skills";

/**
 * Skills — a fast read of the stack for technical decision-makers (prd.md §6.4).
 *
 * Definition-list rows (label left, chips right) separated by single
 * hairlines, rather than five equal cards. Five identical cards in a row is
 * the templated default and adds four borders that carry no information.
 *
 * Icons sit at the GROUP level, not per technology: no icon set has faithful
 * marks for Golang, SQL Server and PostgreSQL together, and approximate
 * glyphs would misrepresent the stack.
 */
const GROUP_ICONS: Record<string, typeof Code> = {
  Languages: Code,
  Frontend: Browser,
  Backend: StackSimple,
  Database: Database,
  "DevOps / Infra": Terminal,
};

export function Skills() {
  return (
    <Section id="skills">
      <SectionHeading id="skills" title="Skills" />

      <div className="divide-y divide-border border-t border-border">
        {skills.map((group) => {
          const Icon = GROUP_ICONS[group.label] ?? Code;

          return (
            <div
              key={group.label}
              className="grid gap-4 py-6 sm:grid-cols-12 sm:gap-8"
            >
              <h3 className="flex items-center gap-2.5 text-sm font-medium text-fg sm:col-span-3">
                <Icon
                  size={18}
                  weight="bold"
                  aria-hidden="true"
                  className="shrink-0 text-accent-text"
                />
                {group.label}
              </h3>

              <ul className="flex flex-wrap gap-2 sm:col-span-9">
                {group.items.map((item) => (
                  <TechChip key={item} label={item} />
                ))}
              </ul>
            </div>
          );
        })}
      </div>
    </Section>
  );
}
