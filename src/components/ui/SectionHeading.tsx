/**
 * Renders the <h2> for a page section and wires the accessible-name link
 * between the <section> and its heading.
 *
 * Every section MUST use this. It is what guarantees the PRD §9 contract of
 * exactly one <h1> sitewide (the name, in Hero) with no heading-level skips.
 * Ref: docs/architecture.md §6.2, §8.4
 */
export function SectionHeading({
  id,
  title,
  eyebrow,
}: {
  /** The section's anchor id — the <h2> id becomes `${id}-heading`. */
  id: string;
  title: string;
  eyebrow?: string;
}) {
  return (
    <div className="mb-10 sm:mb-14">
      {eyebrow ? (
        <p className="mb-3 text-sm font-medium tracking-wide text-accent-text uppercase">
          {eyebrow}
        </p>
      ) : null}
      <h2
        id={`${id}-heading`}
        className="text-3xl font-semibold tracking-tight text-fg sm:text-4xl"
      >
        {title}
      </h2>
    </div>
  );
}
