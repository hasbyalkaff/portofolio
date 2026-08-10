import {
  DownloadSimple,
  GithubLogo,
  LinkedinLogo,
  PaperPlaneTilt,
} from "@phosphor-icons/react/dist/ssr";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { TechChip } from "@/components/ui/TechChip";
import { contact } from "@/content/contact";
import { profile } from "@/content/profile";
import { EVENTS } from "@/lib/analytics";

/**
 * Hero — the 5-second read (prd.md §4, §6.1).
 *
 * Left-aligned rather than centred: at DESIGN_VARIANCE 6 a centred hero is
 * the templated default, and left alignment also gives the long tagline a
 * natural measure instead of a ragged centred block.
 *
 * Five stacked elements, which is one more than the ideal maximum, because
 * prd.md §6.1 explicitly enumerates the availability badge, the tech pills
 * and the social icons as required hero content. Title and tagline are
 * merged into a single paragraph to keep the count down and the hero inside
 * the viewport.
 */
export function Hero() {
  return (
    <section
      id="home"
      aria-labelledby="hero-heading"
      className="relative flex min-h-[100dvh] items-center overflow-hidden"
    >
      <div className="hero-bloom" aria-hidden="true" />
      <div className="hero-grid" aria-hidden="true" />

      <Container className="relative py-24">
        {/* The entrance stagger is expressed as generated utility classes,
            not `style={{ animationDelay }}`. Inline style attributes are what
            force `style-src 'unsafe-inline'` into the Content-Security-Policy,
            and these five were the only ones on the page — moving them into
            classes is what lets next.config.ts ship a strict style-src.
            Ref: docs/architecture.md §11.4 */}
        <p className="rise inline-flex items-center rounded-full border border-accent/40 bg-accent-subtle px-3 py-1.5 text-sm font-medium text-accent-text">
          {profile.availability}
        </p>

        <h1
          id="hero-heading"
          className="rise mt-6 text-5xl font-semibold tracking-tight text-balance text-fg [animation-delay:80ms] sm:text-6xl lg:text-7xl"
        >
          {profile.name}
        </h1>

        <p className="rise mt-5 max-w-2xl text-lg leading-relaxed text-fg-muted [animation-delay:160ms] sm:text-xl">
          <span className="font-medium text-fg">{profile.role}</span>{" "}
          {profile.tagline}
        </p>

        <ul className="rise mt-8 flex flex-wrap gap-2 [animation-delay:240ms]">
          {profile.techPills.map((pill) => (
            <TechChip key={pill} label={pill} />
          ))}
        </ul>

        <div className="rise mt-10 flex flex-wrap items-center gap-3 [animation-delay:320ms]">
          {/* data-track is picked up by the delegated ClickTracker, so this
              stays a server component. Ref: docs/architecture.md §10 */}
          <Button
            href={profile.cvPath}
            download={profile.cvDownloadName}
            data-track={EVENTS.cvDownload}
          >
            <DownloadSimple size={18} weight="bold" aria-hidden="true" />
            Download CV
          </Button>

          <Button href="#contact" variant="secondary">
            <PaperPlaneTilt size={18} weight="bold" aria-hidden="true" />
            Contact Me
          </Button>

          <div className="ml-1 flex items-center gap-1">
            <a
              href={contact.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub profile"
              data-track={EVENTS.githubClick}
              className="inline-flex size-11 items-center justify-center rounded-lg text-fg-muted transition-colors duration-200 hover:bg-surface hover:text-fg"
            >
              <GithubLogo size={22} weight="bold" aria-hidden="true" />
            </a>
            <a
              href={contact.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              data-track={EVENTS.linkedinClick}
              className="inline-flex size-11 items-center justify-center rounded-lg text-fg-muted transition-colors duration-200 hover:bg-surface hover:text-fg"
            >
              <LinkedinLogo size={22} weight="bold" aria-hidden="true" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}
