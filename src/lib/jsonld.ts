import { contact } from "@/content/contact";
import { experience } from "@/content/experience";
import { profile } from "@/content/profile";
import { skills } from "@/content/skills";
import { siteConfig, siteUrl } from "@/lib/site";

/**
 * Person + WebSite structured data. Ref: docs/architecture.md §8.3
 *
 * This is what lets a search engine treat "Hasby Rifky" as an entity rather
 * than a string, which is the difference between a plain blue link and a
 * knowledge-panel-style result for a name search. High value for a
 * portfolio, and it costs about a screen of code.
 *
 * Everything is derived from src/content/, so the markup cannot drift away
 * from what the page actually says — updating a job title in one place
 * updates the page, the CV projection and the structured data together.
 */

/** Both are absolute: relative URLs are meaningless to a crawler here. */
const PERSON_ID = `${siteUrl}/#person`;
const WEBSITE_ID = `${siteUrl}/#website`;

/**
 * More than one role can be current (see the note in content/experience.ts),
 * so this is an array rather than a single employer.
 */
const currentEmployers = experience
  .filter((entry) => entry.end === "present")
  .map((entry) => ({
    "@type": "Organization",
    name: entry.company,
  }));

/** Flattened stack, deduplicated — `knowsAbout` is a set, not a list. */
const knowsAbout = [...new Set(skills.flatMap((group) => group.items))];

export function buildJsonLd() {
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": PERSON_ID,
        name: profile.name,
        jobTitle: profile.role,
        description: profile.tagline,
        url: siteUrl,
        knowsAbout,
        // Deliberately no `email` or `telephone`. architecture.md §8.3 does
        // not ask for them, they do nothing for entity resolution (sameAs is
        // what does that work), and JSON-LD is the easiest thing on the page
        // to harvest at scale. Both are already one click away in the contact
        // section for an actual human.
        // Profiles that confirm this is the same person elsewhere. This is
        // the strongest signal in the whole document for entity matching.
        sameAs: [contact.github, contact.linkedin],
        address: {
          "@type": "PostalAddress",
          addressLocality: profile.location.city,
          addressRegion: profile.location.region,
          addressCountry: "ID",
        },
        ...(currentEmployers.length > 0 ? { worksFor: currentEmployers } : {}),
      },
      {
        "@type": "WebSite",
        "@id": WEBSITE_ID,
        url: siteUrl,
        name: siteConfig.name,
        description: siteConfig.description,
        inLanguage: "en",
        publisher: { "@id": PERSON_ID },
      },
    ],
  };
}
