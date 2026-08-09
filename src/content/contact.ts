import type { ContactChannel } from "./types";

/** Ref: docs/prd.md §6.6 */

const WHATSAPP_E164 = "6282177778701";

export const contact = {
  email: "hasbyalkaff@gmail.com",
  whatsapp: {
    display: "+62 821 7777 8701",
    /** wa.me requires E.164 without "+" or separators. */
    href: `https://wa.me/${WHATSAPP_E164}`,
  },
  linkedin: "https://www.linkedin.com/in/hasbyalkaff/",
  github: "https://github.com/hasbyalkaff",

  /**
   * Formspree form id. Public by design — it accepts submissions and exposes
   * no data, so it is safe in the client bundle. Kept in env so the endpoint
   * can be swapped without a code change. (docs/architecture.md §7.3, §11.3)
   */
  formspreeEndpoint: `https://formspree.io/f/${process.env.NEXT_PUBLIC_FORMSPREE_ID ?? ""}`,

  /** Prefilled WhatsApp CTA — prd.md §6.6 "Schedule a Discussion". */
  scheduleHref: `https://wa.me/${WHATSAPP_E164}?text=${encodeURIComponent(
    "Hi Hasby, I came across your portfolio and would like to discuss an opportunity.",
  )}`,
} as const;

export const contactChannels: readonly ContactChannel[] = [
  {
    id: "email",
    label: "Email",
    value: contact.email,
    href: `mailto:${contact.email}`,
  },
  {
    id: "whatsapp",
    label: "WhatsApp",
    value: contact.whatsapp.display,
    href: contact.whatsapp.href,
  },
  {
    id: "linkedin",
    label: "LinkedIn",
    value: "linkedin.com/in/hasbyalkaff",
    href: contact.linkedin,
    isSocial: true,
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/hasbyalkaff",
    href: contact.github,
    isSocial: true,
  },
  {
    id: "location",
    label: "Location",
    value: "Palembang, Indonesia · Available Remotely",
  },
];
