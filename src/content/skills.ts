import type { SkillGroup } from "./types";

/**
 * Tech stack, grouped for a fast read by technical decision-makers.
 * Ref: docs/prd.md §6.4
 *
 * Format is icon + label chips. No skill bars, no percentages — prd.md §6.4
 * is explicit about this, and self-assigned proficiency numbers carry no
 * information a recruiter can act on.
 */
export const skills: readonly SkillGroup[] = [
  {
    label: "Languages",
    items: ["Go", "TypeScript", "JavaScript"],
  },
  {
    label: "Frontend",
    items: ["Next.js", "React", "Tailwind CSS", "Bootstrap"],
  },
  {
    label: "Backend",
    items: ["REST API", "WebSocket", "Microservices"],
  },
  {
    label: "Database",
    items: ["PostgreSQL", "MySQL", "SQL Server"],
  },
  {
    label: "DevOps / Infra",
    items: ["Docker", "Git", "Linux"],
  },
];
