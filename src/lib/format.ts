import type { YearMonth } from "@/content/types";

const MONTHS = [
  "Jan", "Feb", "Mar", "Apr", "May", "Jun",
  "Jul", "Aug", "Sep", "Oct", "Nov", "Dec",
] as const;

/** "2025-06" → "Jun 2025" */
export function formatYearMonth(value: YearMonth): string {
  const [year, month] = value.split("-");
  return `${MONTHS[Number(month) - 1]} ${year}`;
}

/** "2017-03" + "2024-12" → "Mar 2017 — Dec 2024" */
export function formatDateRange(
  start: YearMonth,
  end: YearMonth | "present",
): string {
  const from = formatYearMonth(start);
  const to = end === "present" ? "Present" : formatYearMonth(end);
  return `${from} — ${to}`;
}

/**
 * Machine-readable range for <time dateTime> so the timeline is parseable by
 * assistive tech and crawlers, not just visually ordered.
 */
export function toDateTimeAttr(value: YearMonth | "present"): string {
  return value === "present" ? "" : value;
}
