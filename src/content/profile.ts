/**
 * Hero + About copy. Ref: docs/prd.md §6.1, §6.2
 *
 * The tagline is the 5-second value proposition (prd.md §4) and must stay
 * legible and prominent at the top of the page on every breakpoint.
 */

export const profile = {
  name: "Hasby Rifky",
  role: "Fullstack Developer",

  tagline:
    "9+ years building enterprise web applications for Telecommunications & Manufacturing industries",

  /** Hero tech pills — prd.md §6.1. Deliberately five, not the full stack. */
  techPills: [
    "Golang",
    "Next.js",
    "React",
    "TypeScript",
    "PostgreSQL",
  ],

  availability: "Open to Full-Time · Remote · Freelance",

  location: {
    city: "Palembang",
    region: "South Sumatra",
    country: "Indonesia",
    display: "Palembang, Indonesia",
    remote: "Open to Remote",
  },

  /** About narrative — prd.md §6.2 asks for ~3–4 sentences. */
  bio: [
    "I'm a Fullstack Developer based in Palembang, Indonesia, with 9+ years of experience building enterprise web applications end to end.",
    "Most of my work has been internal platforms for the Telecommunications and Manufacturing industries — near real-time monitoring dashboards, automated executive reporting, and business systems that replace manual spreadsheet workflows.",
    "I work primarily in Golang on the backend and Next.js, React, and TypeScript on the frontend, backed by PostgreSQL, SQL Server, and MySQL.",
    "I'm currently open to full-time, remote, and freelance opportunities.",
  ],

  /** Scannable proof points — prd.md §6.2. */
  keyFacts: [
    { label: "Experience", value: "9+ years" },
    { label: "Background", value: "Enterprise" },
    { label: "Industries", value: "Telco & Manufacturing" },
  ],

  /**
   * Web-served copy of the CV. The archive copy in docs/ has spaces in its
   * filename, which produce %20-encoded URLs that break when pasted into
   * chat apps — this path is the one that ships. (architecture.md §9.3)
   */
  cvPath: "/cv/hasby-rifky-fullstack-cv.pdf",
  cvDownloadName: "Hasby-Rifky-Fullstack-Developer-CV.pdf",
} as const;
