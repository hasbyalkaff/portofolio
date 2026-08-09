import type { Project } from "./types";

/**
 * Four curated projects. Ref: docs/prd.md §6.5
 *
 * Projects 1 and 2 are `confidential: true`. Under that flag the Project type
 * has no liveUrl/repoUrl field to set at all, so a link cannot be added by
 * accident. What confidentiality protects here is project DETAIL — internal
 * system names, architecture specifics, screenshots, internal URLs and
 * figures — not employer identity, which is published in the timeline
 * (docs/architecture.md §15.4).
 *
 * Sources: docs/porto_ipms.md · porto_manifest.md · porto_ggs.md · porto_baba.md
 */
export const projects: readonly Project[] = [
  {
    id: "industrial-performance-monitoring",
    title: "Industrial Performance Monitoring & Executive Reporting System",
    type: "Enterprise · Internal Platform",
    industry: "Manufacturing",
    stack: [
      "Golang",
      "Next.js",
      "React",
      "TypeScript",
      "PostgreSQL",
      "SQL Server",
      "MySQL",
    ],
    summary:
      "Internal enterprise platform for near real-time equipment monitoring, threshold-based alerting, trend analysis, and automated executive reporting — replacing manual spreadsheet workflows.",
    highlights: [
      "Equipment heatmap refreshed every 15 minutes with threshold-based abnormality detection",
      "Automated Month-to-Date and Year-to-Date production and efficiency reporting",
      "Production simulation module with persisted results for historical comparison",
    ],
    confidential: true,
    source: "docs/porto_ipms.md",
  },
  {
    id: "visitor-monitoring",
    title: "Enterprise Visitor Monitoring System",
    type: "Enterprise · Real-Time Dashboard",
    industry: "Manufacturing",
    stack: [
      "Golang",
      "Next.js",
      "React",
      "TypeScript",
      "WebSocket",
      "PostgreSQL",
    ],
    summary:
      "Real-time visitor tracking platform built on an event-driven architecture (database trigger → WebSocket), reducing data visibility delay from roughly 30 minutes to near real time.",
    highlights: [
      "WebSocket live dashboard updating without page reloads",
      "Database trigger pipeline feeding backend event processing",
      "PostgreSQL query optimization for high-frequency data access",
    ],
    confidential: true,
    source: "docs/porto_manifest.md",
  },
  {
    id: "order-finance-management",
    title: "Order & Finance Management System",
    type: "Business App",
    industry: "Custom Product Business",
    stack: ["Next.js", "React", "Tailwind CSS", "PostgreSQL"],
    summary:
      "Fullstack order and finance management system centralizing orders, production tracking, payments, salaries, delivery, and financial reporting for Partner and Non-Partner customers.",
    highlights: [
      "Separate order, payment, and delivery workflows for Partner and Non-Partner customers",
      "Employee salary calculation and expense management modules",
      "Business analytics dashboard covering income, outstanding payments, and production progress",
    ],
    confidential: false,
    source: "docs/porto_ggs.md",
  },
  {
    id: "wedding-organizer-platform",
    title: "Wedding Organizer Management Platform",
    type: "Business App · Multi-role",
    industry: "Wedding & Events",
    stack: ["Next.js", "React", "Tailwind CSS", "PostgreSQL"],
    summary:
      "Centralized platform for a wedding organizer to manage clients, teams, crews, vendors, offerings, tasks, and event schedules with role-based access.",
    highlights: [
      "Three-phase task tracking across pre-event, event, and post-event workflows",
      "KPI calculation and crew performance tracking with salary distribution",
      "Role-based access for Owner, HRD, and Employee users",
    ],
    confidential: false,
    source: "docs/porto_baba.md",
  },
];
