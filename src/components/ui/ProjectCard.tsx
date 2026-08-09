import { ArrowSquareOut, GithubLogo, Lock } from "@phosphor-icons/react/dist/ssr";
import type { Project } from "@/content/types";
import { TechChip } from "./TechChip";

/**
 * One portfolio project (prd.md §6.5).
 *
 * The `confidential` branch is the whole point of this component. Under
 * `confidential: true` the Project type has no liveUrl/repoUrl to read, so
 * the link row cannot render even by mistake, and TypeScript narrows the
 * union for us rather than us trusting a boolean check.
 *
 * The NDA notice deliberately does NOT claim the employer is anonymous.
 * Company names are published in the experience timeline
 * (docs/architecture.md §15.4), so what is actually withheld here is project
 * detail: screenshots, internal system names, figures and URLs. Saying
 * otherwise would be a claim the rest of the page contradicts.
 *
 * Cards earn their borders here: each project is a discrete unit and the
 * boundary carries real meaning, unlike the Experience rail where sequence
 * is the hierarchy.
 */
export function ProjectCard({ project }: { project: Project }) {
  const hasLinks =
    project.confidential === false && (project.liveUrl || project.repoUrl);

  return (
    <article className="flex flex-col rounded-xl border border-border bg-surface p-6 sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <span className="inline-flex items-center rounded-full border border-border bg-bg px-2.5 py-1 text-xs text-fg-muted">
          {project.industry}
        </span>

        {project.confidential ? (
          <span className="inline-flex shrink-0 items-center gap-1.5 text-xs font-medium text-accent-text">
            <Lock size={14} weight="bold" aria-hidden="true" />
            NDA
          </span>
        ) : null}
      </div>

      <h3 className="mt-4 text-xl font-semibold tracking-tight text-balance text-fg">
        {project.title}
      </h3>

      <p className="mt-1.5 text-sm text-fg-muted">{project.type}</p>

      <p className="mt-4 leading-relaxed text-fg-muted">{project.summary}</p>

      <ul className="mt-5 space-y-2">
        {project.highlights.map((highlight) => (
          <li
            key={highlight.slice(0, 32)}
            className="relative pl-5 text-sm leading-relaxed text-fg-muted before:absolute before:left-0 before:top-[0.6em] before:size-1.5 before:rounded-full before:bg-border-strong"
          >
            {highlight}
          </li>
        ))}
      </ul>

      {/* mt-auto pins the footer to the bottom so cards in a row align. */}
      <div className="mt-auto pt-6">
        <ul className="flex flex-wrap gap-1.5">
          {project.stack.map((tech) => (
            <TechChip key={tech} label={tech} size="sm" />
          ))}
        </ul>

        {project.confidential ? (
          <p className="mt-5 flex items-start gap-2 border-t border-border pt-5 text-sm text-fg-muted">
            <Lock
              size={16}
              weight="bold"
              aria-hidden="true"
              className="mt-0.5 shrink-0"
            />
            <span>
              Built under NDA. Screenshots, internal system details and figures
              are omitted.
            </span>
          </p>
        ) : null}

        {hasLinks ? (
          <div className="mt-5 flex flex-wrap gap-4 border-t border-border pt-5">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-text transition-colors duration-200 hover:text-fg"
              >
                <ArrowSquareOut size={16} weight="bold" aria-hidden="true" />
                Live site
              </a>
            ) : null}
            {project.repoUrl ? (
              <a
                href={project.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-accent-text transition-colors duration-200 hover:text-fg"
              >
                <GithubLogo size={16} weight="bold" aria-hidden="true" />
                Source
              </a>
            ) : null}
          </div>
        ) : null}
      </div>
    </article>
  );
}
