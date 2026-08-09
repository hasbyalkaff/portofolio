import type { ExperienceEntry } from "./types";

/**
 * Work timeline — latest first. Ref: docs/prd.md §6.3
 *
 * Scope is the last 4 roles per prd.md §6.3. Two earlier entries in the CV
 * (Adoapo.com Programmer, Aug–Dec 2015; ASEAN University Games, Apr–Dec 2014)
 * are intentionally omitted to keep the timeline scannable.
 *
 * NOTE: two roles are concurrently `end: "present"`. That is accurate to the
 * CV, not a data error — the timeline component must render more than one
 * active role.
 *
 * Source: docs/CV Hasby Rifky Fullstack.pdf
 */
export const experience: readonly ExperienceEntry[] = [
  {
    company: "PT. Pupuk Sriwidjaja",
    role: "Programmer",
    location: "Palembang",
    industry: "Manufacturing",
    start: "2025-06",
    end: "present",
    achievements: [
      "Built near real-time equipment monitoring with 15-minute refresh cycles and threshold-based alerting, replacing review across multiple disconnected data sources.",
      "Cut visitor data visibility delay from roughly 30 minutes to near real time with an event-driven pipeline (database trigger → WebSocket broadcast).",
      "Automated Month-to-Date and Year-to-Date executive reporting that was previously produced by hand in spreadsheets.",
    ],
    stack: [
      "Golang",
      "Next.js",
      "React",
      "TypeScript",
      "WebSocket",
      "PostgreSQL",
      "SQL Server",
    ],
  },
  {
    company: "CV. Digital Creative",
    role: "Fullstack Developer",
    location: "Palembang",
    industry: "Digital Agency",
    start: "2022-11",
    end: "present",
    achievements: [
      "Delivered fullstack business platforms from supplied UI/UX designs, including an order & finance management system and a wedding organizer management platform.",
      "Designed and managed the PostgreSQL schemas behind orders, payments, salaries, vendor data, and role-based access.",
      "Optimized application code for performance and responsiveness across reporting and dashboard modules.",
    ],
    stack: ["Next.js", "React", "Tailwind CSS", "PostgreSQL", "CodeIgniter"],
  },
  {
    company: "PT. Kinarya Alihdaya Mandiri",
    via: "PT. Telkomsel, Tbk.",
    role: "Youth Buddy Account & Account Manager (Developer)",
    location: "Palembang",
    industry: "Telecommunications",
    start: "2017-03",
    end: "2024-12",
    achievements: [
      "Developed and maintained an internal reporting platform used for account and field activity reporting.",
      "Automated recurring data retrieval with scheduled Shell and Python jobs, extracting directly from MySQL/MariaDB and Hadoop.",
      "Built mobile applications with NativeScript to support external field activities.",
    ],
    stack: ["CodeIgniter", "PHP", "NativeScript", "Python", "MySQL", "Hadoop"],
  },
  {
    company: "Adoapo.com",
    role: "Technical Manager",
    location: "Palembang",
    industry: "Startup",
    start: "2016-01",
    end: "2016-12",
    achievements: [
      "Led and coordinated the technical team across mobile and web application delivery.",
      "Set and reviewed code quality standards, providing guidance that lifted development practices across the team.",
      "Scoped, designed, and evaluated additional product features alongside ongoing delivery.",
    ],
    stack: ["PHP", "CodeIgniter", "Ionic", "JavaScript"],
  },
];
