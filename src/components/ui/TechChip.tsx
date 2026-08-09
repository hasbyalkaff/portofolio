/**
 * Stack label. Full-pill per the shape lock in globals.css.
 *
 * Text only, no per-technology brand logo: Phosphor has no marks for Golang,
 * PostgreSQL, SQL Server and most of this stack, and substituting
 * approximate glyphs would be worse than none. Icons live at the group level
 * in the Skills section instead. No skill bars or percentages (prd.md §6.4).
 */
export function TechChip({
  label,
  size = "md",
}: {
  label: string;
  size?: "sm" | "md";
}) {
  const sizing =
    size === "sm" ? "px-2.5 py-1 text-xs" : "px-3 py-1.5 text-sm";

  return (
    <li
      className={`inline-flex items-center rounded-full border border-border bg-surface text-fg-muted ${sizing} transition-colors duration-200 hover:border-border-strong hover:text-fg`}
    >
      {label}
    </li>
  );
}
