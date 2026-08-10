/**
 * Site-wide constants. Everything host-dependent resolves from here so that
 * attaching a custom domain later is one env-var change, not a code change.
 * Ref: docs/architecture.md §11.3
 */

/**
 * Must be the STABLE production alias (e.g. https://<project>.vercel.app),
 * never a per-deployment URL — those change on every push and would break
 * canonical tags and Open Graph image resolution.
 */
export const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export const siteConfig = {
  name: "Hasby Rifky",
  // prd.md §9 writes this with an em-dash. Changed to a hyphen: visually
  // near-identical, identical for SEO, and keeps the page free of the
  // em-dash entirely. Revert here if the owner prefers the original.
  title: "Hasby Rifky - Fullstack Developer (Golang · Next.js · React)",
  role: "Fullstack Developer",
  description:
    "Fullstack Developer with 9+ years of enterprise experience in Telco & Manufacturing. " +
    "Specialized in Golang, Next.js, and React. Open to full-time, remote, and freelance opportunities.",
  locale: "en_US",

  /**
   * Shorter than the meta description on purpose. Link previews truncate
   * hard, and a sentence cut mid-clause in a WhatsApp or LinkedIn card reads
   * as broken. Ref: prd.md §9.
   */
  ogDescription:
    "9+ years building enterprise web applications. Golang · Next.js · React.",

  /**
   * prd.md §9. Kept because they cost nothing and still carry a little
   * weight on non-Google engines; Google has ignored this tag since 2009.
   */
  keywords: [
    "Fullstack Developer Indonesia",
    "Golang Developer Indonesia",
    "Next.js Developer Indonesia",
    "Remote Fullstack Developer",
  ],
} as const;

/** Drives both the in-page nav and the section id contract. Ref: prd.md §5 */
export const navItems = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "portfolio", label: "Portfolio" },
  { id: "contact", label: "Contact" },
] as const;

export type NavItem = (typeof navItems)[number];
