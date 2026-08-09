/**
 * Content type contracts.
 *
 * Every string a visitor reads lives in src/content/, never inline in JSX.
 * These types are the validation layer: malformed content fails `next build`
 * rather than reaching review or production.
 * Ref: docs/architecture.md §4.1
 */

/** Zero-padded month. Catches "2025-6" at compile time. */
type Month =
  | "01" | "02" | "03" | "04" | "05" | "06"
  | "07" | "08" | "09" | "10" | "11" | "12";

/** e.g. "2025-06" */
export type YearMonth = `${number}-${Month}`;

/* ── Experience ─────────────────────────────────────────────── */

export interface ExperienceEntry {
  /** Real company name — cleared for publication (docs/architecture.md §15.4). */
  company: string;
  /** Parent/client when the role was an outsourced placement. */
  via?: string;
  role: string;
  location: string;
  industry: string;
  start: YearMonth;
  /** "present" renders as an active role. More than one may be current. */
  end: YearMonth | "present";
  /** 2–3 bullets, quantified where the source material supports it. */
  achievements: readonly string[];
  stack: readonly string[];
}

/* ── Skills ─────────────────────────────────────────────────── */

export interface SkillGroup {
  label: string;
  items: readonly string[];
}

/* ── Projects ───────────────────────────────────────────────── */

interface ProjectBase {
  id: string;
  title: string;
  /** e.g. "Enterprise · Internal Platform" */
  type: string;
  industry: string;
  stack: readonly string[];
  summary: string;
  highlights: readonly string[];
  /** Path to the source case study in docs/, for maintainers. */
  source: string;
}

/**
 * Confidentiality is enforced by the type system, not by discipline.
 *
 * A project marked `confidential: true` has NO liveUrl/repoUrl fields to set —
 * adding one is a compile error, not something a reviewer has to notice.
 * Ref: docs/architecture.md §4.1, §15.4
 */
export type Project =
  | (ProjectBase & {
      confidential: true;
      liveUrl?: never;
      repoUrl?: never;
    })
  | (ProjectBase & {
      confidential: false;
      liveUrl?: string;
      repoUrl?: string;
    });

/* ── Contact ────────────────────────────────────────────────── */

export type ContactChannelId =
  | "email"
  | "whatsapp"
  | "linkedin"
  | "github"
  | "location";

export interface ContactChannel {
  id: ContactChannelId;
  label: string;
  /** Text shown to the visitor. */
  value: string;
  /** Absent for non-actionable entries such as location. */
  href?: string;
  /** Social links that also appear as icons in the hero. */
  isSocial?: boolean;
}
