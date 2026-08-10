/**
 * Typed event surface. Ref: docs/architecture.md §10
 *
 * Events map 1:1 to the CTA priority list in prd.md §8, so the Vercel
 * Analytics dashboard answers "which CTA actually works" directly rather
 * than needing interpretation.
 *
 * No raw event strings at call sites: markup references these names through
 * `data-track`, and anything not listed here is dropped by ClickTracker.
 * A typo therefore shows up as a missing event, never as a new phantom
 * event polluting the dashboard.
 */
export const EVENTS = {
  cvDownload: "cv_download",
  contactSubmit: "contact_form_submit",
  whatsappClick: "whatsapp_click",
  githubClick: "github_click",
  linkedinClick: "linkedin_click",
} as const;

export type EventName = (typeof EVENTS)[keyof typeof EVENTS];

/** Runtime allowlist for the delegated click tracker. */
export const EVENT_NAMES: ReadonlySet<string> = new Set(Object.values(EVENTS));

export function isEventName(value: string | null): value is EventName {
  return value !== null && EVENT_NAMES.has(value);
}
