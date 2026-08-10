import { DownloadSimple, MapPin } from "@phosphor-icons/react/dist/ssr";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { profile } from "@/content/profile";
import { EVENTS } from "@/lib/analytics";

/**
 * About — trust through a short narrative (prd.md §6.2).
 *
 * Asymmetric 7/5 split: prose on the left at a readable measure, scannable
 * proof points on the right. A recruiter skimming reads the right column;
 * a hiring manager reads the left. Deliberately a different layout family
 * from every other section on the page.
 */
export function About() {
  return (
    <Section id="about">
      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <SectionHeading id="about" title="About" />

          <div className="max-w-[65ch] space-y-5 text-lg leading-relaxed text-fg-muted">
            {profile.bio.map((paragraph) => (
              <p key={paragraph.slice(0, 32)}>{paragraph}</p>
            ))}
          </div>
        </div>

        <div className="lg:col-span-5">
          <div className="rounded-xl border border-border bg-surface p-6 sm:p-8">
            <dl className="space-y-5">
              {profile.keyFacts.map((fact) => (
                <div key={fact.label}>
                  <dt className="text-sm text-fg-muted">{fact.label}</dt>
                  <dd className="mt-1 text-lg font-medium text-fg">
                    {fact.value}
                  </dd>
                </div>
              ))}
            </dl>

            <p className="mt-6 flex items-start gap-2 border-t border-border pt-6 text-sm text-fg-muted">
              <MapPin
                size={18}
                weight="bold"
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-accent-text"
              />
              <span>
                {profile.location.display}
                <br />
                {profile.location.remote}
              </span>
            </p>

            <Button
              href={profile.cvPath}
              download={profile.cvDownloadName}
              data-track={EVENTS.cvDownload}
              className="mt-6 w-full"
            >
              <DownloadSimple size={18} weight="bold" aria-hidden="true" />
              Download CV
            </Button>
          </div>
        </div>
      </div>
    </Section>
  );
}
