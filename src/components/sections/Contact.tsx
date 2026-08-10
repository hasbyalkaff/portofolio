import {
  Envelope,
  GithubLogo,
  LinkedinLogo,
  MapPin,
  WhatsappLogo,
} from "@phosphor-icons/react/dist/ssr";
import { Section } from "@/components/layout/Section";
import { Button } from "@/components/ui/Button";
import { ContactForm } from "@/components/ui/ContactForm";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { contact, contactChannels } from "@/content/contact";
import type { ContactChannelId } from "@/content/types";
import { EVENTS, type EventName } from "@/lib/analytics";

const CHANNEL_ICONS: Record<ContactChannelId, typeof Envelope> = {
  email: Envelope,
  whatsapp: WhatsappLogo,
  linkedin: LinkedinLogo,
  github: GithubLogo,
  location: MapPin,
};

/**
 * Only the channels that architecture.md §10 defines an event for. Email is
 * intentionally absent: prd.md §8 does not list it as a tracked CTA, and
 * inventing an event here would put a name in the dashboard that no spec
 * accounts for. Worth revisiting once there is real traffic to compare.
 */
const CHANNEL_EVENTS: Partial<Record<ContactChannelId, EventName>> = {
  whatsapp: EVENTS.whatsappClick,
  linkedin: EVENTS.linkedinClick,
  github: EVENTS.githubClick,
};

/**
 * Contact — make reaching out frictionless (prd.md §6.6).
 *
 * Stacked composition with a divided channel strip, which is a different
 * layout family from every other section on the page. The channels sit ABOVE
 * the form on purpose: a recruiter who would rather email or message should
 * not have to scroll past a form to find out they can.
 */
export function Contact() {
  const channels = contactChannels.filter((channel) => channel.href);
  const location = contactChannels.find((c) => c.id === "location");

  return (
    <Section id="contact">
      <SectionHeading id="contact" title="Get in touch" />

      <div className="flex flex-wrap items-start justify-between gap-6">
        <p className="max-w-xl text-lg leading-relaxed text-fg-muted">
          Open to full-time, remote and freelance work. Send a message below,
          or reach me directly on any of these.
        </p>

        <Button
          href={contact.scheduleHref}
          target="_blank"
          rel="noopener noreferrer"
          variant="secondary"
          data-track={EVENTS.whatsappClick}
        >
          <WhatsappLogo size={18} weight="bold" aria-hidden="true" />
          Schedule a discussion
        </Button>
      </div>

      <ul className="mt-10 grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2 lg:grid-cols-4">
        {channels.map((channel) => {
          const Icon = CHANNEL_ICONS[channel.id];
          const isExternal = channel.href?.startsWith("http");

          return (
            <li key={channel.id} className="bg-surface">
              <a
                href={channel.href}
                {...(isExternal
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
                data-track={CHANNEL_EVENTS[channel.id]}
                className="flex h-full flex-col gap-1 p-5 transition-colors duration-200 hover:bg-surface-hover"
              >
                <span className="flex items-center gap-2 text-sm text-fg-muted">
                  <Icon
                    size={16}
                    weight="bold"
                    aria-hidden="true"
                    className="text-accent-text"
                  />
                  {channel.label}
                </span>
                <span className="text-sm break-words text-fg">
                  {channel.value}
                </span>
              </a>
            </li>
          );
        })}
      </ul>

      {location ? (
        <p className="mt-4 flex items-center gap-2 text-sm text-fg-muted">
          <MapPin
            size={16}
            weight="bold"
            aria-hidden="true"
            className="shrink-0"
          />
          {location.value}
        </p>
      ) : null}

      <div className="mt-10">
        <ContactForm
          endpoint={contact.formspreeEndpoint}
          fallbackEmail={contact.email}
        />
      </div>
    </Section>
  );
}
