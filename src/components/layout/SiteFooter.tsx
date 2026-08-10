import { GithubLogo, LinkedinLogo } from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/layout/Container";
import { contact } from "@/content/contact";
import { profile } from "@/content/profile";
import { EVENTS } from "@/lib/analytics";

/**
 * Site footer. Server component.
 *
 * The year is resolved at build time, which is correct for a statically
 * prerendered page: it updates on the next deploy.
 */
export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border">
      <Container>
        <div className="flex flex-col items-start justify-between gap-6 py-10 sm:flex-row sm:items-center">
          <div>
            <p className="font-medium text-fg">{profile.name}</p>
            <p className="mt-1 text-sm text-fg-muted">
              {profile.role} · {profile.location.display}
            </p>
          </div>

          <div className="flex items-center gap-1">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              data-track={EVENTS.githubClick}
              className="inline-flex size-11 items-center justify-center rounded-lg text-fg-muted transition-colors duration-200 hover:bg-surface hover:text-fg"
            >
              <GithubLogo size={20} weight="bold" aria-hidden="true" />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              data-track={EVENTS.linkedinClick}
              className="inline-flex size-11 items-center justify-center rounded-lg text-fg-muted transition-colors duration-200 hover:bg-surface hover:text-fg"
            >
              <LinkedinLogo size={20} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>

        <p className="border-t border-border py-6 text-sm text-fg-muted">
          © {year} {profile.name}. Built with Next.js and Tailwind CSS.
        </p>
      </Container>
    </footer>
  );
}
