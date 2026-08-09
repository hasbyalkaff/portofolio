import type { ExperienceEntry } from "@/content/types";
import { formatYearMonth } from "@/lib/format";
import { TechChip } from "./TechChip";

/**
 * One role on the experience rail (prd.md §6.3).
 *
 * The marker is filled with the accent only for currently-held roles. That is
 * real state, not decoration: the CV has two concurrent current roles and the
 * timeline has to make that legible at a glance.
 *
 * Start and end render as separate <time> elements because HTML has no
 * single-element representation of a date range.
 */
export function TimelineItem({ entry }: { entry: ExperienceEntry }) {
  const isCurrent = entry.end === "present";

  return (
    <li className="relative pl-8 sm:pl-10">
      <span
        aria-hidden="true"
        className={`absolute left-0 top-2 size-3 -translate-x-1/2 rounded-full ring-4 ring-bg ${
          isCurrent ? "bg-accent-text" : "bg-border-strong"
        }`}
      />

      <h3 className="text-xl font-semibold tracking-tight text-fg">
        {entry.role}
      </h3>

      <p className="mt-1 text-base text-accent-text">
        {entry.company}
        {entry.via ? (
          <span className="text-fg-muted"> (outsourced to {entry.via})</span>
        ) : null}
      </p>

      <p className="mt-1.5 text-sm text-fg-muted">
        <time dateTime={entry.start}>{formatYearMonth(entry.start)}</time>
        {" to "}
        {entry.end === "present" ? (
          <span className="text-fg">Present</span>
        ) : (
          <time dateTime={entry.end}>{formatYearMonth(entry.end)}</time>
        )}
        <span className="px-2 text-border-strong" aria-hidden="true">
          |
        </span>
        {entry.location}
      </p>

      <ul className="mt-4 space-y-2.5">
        {entry.achievements.map((achievement) => (
          <li
            key={achievement.slice(0, 32)}
            className="relative pl-5 text-base leading-relaxed text-fg-muted before:absolute before:left-0 before:top-[0.7em] before:size-1.5 before:rounded-full before:bg-border-strong"
          >
            {achievement}
          </li>
        ))}
      </ul>

      <ul className="mt-4 flex flex-wrap gap-1.5">
        {entry.stack.map((tech) => (
          <TechChip key={tech} label={tech} size="sm" />
        ))}
      </ul>
    </li>
  );
}
