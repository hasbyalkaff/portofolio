# System Architecture — Personal Portfolio Website

**Author:** System Architect
**Version:** 1.1 (open decisions resolved)
**Date:** 2026-08-10
**Status:** ✅ Ready for Development — all decisions confirmed
**Implements:** [`docs/prd.md`](./prd.md) v1.1
**Strategy context:** [`docs/website_strategy.md`](./website_strategy.md)

---

## 1. Architectural Summary

A **statically prerendered single-page Next.js application**, styled with Tailwind CSS v4, built and hosted on Vercel with Git-based CI/CD.

There is no database, no backend service, no authentication, and no CMS. All content is compiled into the bundle at build time from typed TypeScript modules. The only runtime network dependency is the third-party form endpoint (Formspree), called directly from the browser.

**The one-line rationale:** the PRD describes a brochure — 6 sections, static content, one form, zero personalization. The correct architecture is the one with the fewest moving parts that still hits Lighthouse ≥ 90 and ≤ 2s on 4G. Everything below follows from that.

### Architecture at a glance

```
┌──────────────────────────────────────────────────────────────┐
│  BUILD TIME (Vercel CI)                                      │
│                                                              │
│  src/content/*.ts ──┐                                        │
│  (typed content)    │                                        │
│                     ├──► next build ──► static HTML + CSS/JS │
│  next/font/google ──┤                   + optimized images   │
│  (self-hosted)      │                   + og image + sitemap │
│  public/ assets ────┘                                        │
└───────────────────────────┬──────────────────────────────────┘
                            │ deploy
                            ▼
┌──────────────────────────────────────────────────────────────┐
│  RUNTIME (Vercel Edge Network — global CDN)                  │
│                                                              │
│   Browser ──GET /──► [ Static HTML, immutable-cached ]       │
│                                                              │
│   Browser ──GET /cv/hasby-rifky-fullstack-cv.pdf──► [ CDN ]  │
│                                                              │
│   Browser ──POST──► formspree.io/f/xpqgqdel ──► inbox        │
│                     (client-side, CORS, third party)         │
│                                                              │
│   Browser ──beacon──► Vercel Analytics / Speed Insights      │
└──────────────────────────────────────────────────────────────┘
```

No server-side request path exists for page delivery. Every page view is a CDN edge hit.

---

## 2. Technology Stack

| Layer | Choice | Version | Why |
|---|---|---|---|
| Framework | Next.js (App Router) | 16.x | Owner-specified. Static prerendering, Metadata API, `next/font`, `next/image` out of the box |
| Language | TypeScript | 5.x | `strict: true`. Content is typed data — the compiler becomes the content validator |
| UI runtime | React | 19.x | Bundled with Next 16. Server Components default |
| Styling | Tailwind CSS | 4.x | Owner-specified. CSS-first `@theme` config — **no `tailwind.config.js` in v4** |
| PostCSS bridge | `@tailwindcss/postcss` | 4.x | The v4 integration path for Next.js |
| Fonts | `next/font/google` | built-in | Self-hosts at build time → zero external requests, no layout shift |
| Icons | `lucide-react` | latest | Tree-shakeable per-icon imports; avoids an icon-font network round trip |
| Form transport | Formspree REST | — | Already provisioned in PRD §6.6 |
| Analytics | `@vercel/analytics` | latest | Required for PRD §12 "CV download CTA click tracked" |
| Web vitals | `@vercel/speed-insights` | latest | Required for PRD §12 "≤ 2s on 4G" — measures field data, not lab data |
| Hosting / CI | Vercel | — | Owner-specified. Git-push deploys, preview URLs, automatic image + CDN optimization |
| Package manager | **npm** | 11.x | Chosen at Phase 0 — pnpm is not installed on the build machine and npm ships with Node 24. No functional difference for a project this size |

### Deliberately excluded

| Not used | Reason |
|---|---|
| `framer-motion` | PRD §7 asks for "subtle fade/slide-in on scroll only" and "no unnecessary dependencies". ~35KB gz for what CSS transitions + one IntersectionObserver hook deliver |
| UI kit (shadcn/MUI/Chakra) | ~12 bespoke components total. A kit adds abstraction and bundle weight without reuse payoff |
| State manager (Redux/Zustand) | No cross-component client state exists. Form state is local to one component |
| `next-themes` | PRD §10 puts the light/dark toggle out of scope. Dark is the only theme |
| CMS / MDX | Content changes are rare and owner-authored. A typed TS module is simpler and type-checked |
| Database | Nothing is persisted |
| `output: 'export'` | See ADR-002 — static export would disable `next/image` optimization and build-time OG generation for no benefit on Vercel |

---

## 3. Rendering & Routing Architecture

### 3.1 Rendering strategy

**Fully static prerendering (SSG).** One route, `/`, prerendered to HTML at build time and served from the CDN.

- No `dynamic` exports, no `revalidate`, no `cookies()`/`headers()` usage anywhere — any of these would silently opt the route into dynamic rendering and forfeit the CDN cache.
- Default Next.js output is retained (not `output: 'export'`) so that `next/image` optimization, `opengraph-image.tsx` generation, and `sitemap.ts`/`robots.ts` conventions remain available. On Vercel, a fully-prerendered default-output route is served from the edge cache identically to a static export — the constraint buys nothing and costs capability.

### 3.2 Route map

The PRD specifies a single scrollable page with anchor navigation (`#home`, `#about`, …). Sections are **components composed into one route**, not routes.

```
app/
├── layout.tsx           → <html>, fonts, metadata, analytics, nav, footer
├── page.tsx             → composes the 6 sections in order
├── globals.css          → Tailwind import + @theme tokens
├── opengraph-image.tsx  → build-time generated 1200×630 OG card
├── icon.svg             → favicon (file convention)
├── sitemap.ts           → generated sitemap.xml
├── robots.ts            → generated robots.txt
└── not-found.tsx        → 404 → link home
```

`#home`, `#about`, `#experience`, `#skills`, `#portfolio`, `#contact` are `id` attributes on `<section>` elements inside `page.tsx`.

> **This resolves the strategy-vs-PRD conflict.** `website_strategy.md` §"Website Structure" lists 6 *pages*; `prd.md` §5 specifies one page with anchors. This architecture implements the PRD (single route), because the PRD is newer (v1.1, marked Ready for Development) and single-page directly serves the 5-second value-prop goal — a recruiter scrolls rather than navigates. If the owner later wants real routes, §11 covers the migration path.

### 3.3 Server / Client component boundary

Server Components are the default. Only three leaves opt into `"use client"`:

| Component | Why it must be a Client Component | Bundle impact |
|---|---|---|
| `SiteNav` | Mobile hamburger toggle + scroll-spy active-link state | small |
| `ContactForm` | Form state machine, `fetch` to Formspree | small |
| `Reveal` | `IntersectionObserver` for scroll-in animation | tiny |

Everything else — Hero, About, Experience, Skills, Portfolio, all cards and chips — renders to pure HTML with zero client JS. Target: **< 100KB gzipped first-load JS**.

> **Boundary rule for implementers:** `"use client"` goes on the smallest possible leaf. Never on `page.tsx` or a section wrapper — that would pull the entire subtree into the client bundle.

---

## 4. Project Structure

```
portofolio/
├── app/
│   ├── layout.tsx
│   ├── page.tsx
│   ├── globals.css
│   ├── opengraph-image.tsx
│   ├── icon.svg
│   ├── sitemap.ts
│   ├── robots.ts
│   └── not-found.tsx
│
├── src/
│   ├── components/
│   │   ├── layout/
│   │   │   ├── SiteNav.tsx          ← "use client"
│   │   │   ├── SiteFooter.tsx
│   │   │   └── Container.tsx
│   │   ├── sections/
│   │   │   ├── Hero.tsx
│   │   │   ├── About.tsx
│   │   │   ├── Experience.tsx
│   │   │   ├── Skills.tsx
│   │   │   ├── Portfolio.tsx
│   │   │   └── Contact.tsx
│   │   └── ui/
│   │       ├── Button.tsx
│   │       ├── TechChip.tsx
│   │       ├── SectionHeading.tsx
│   │       ├── ProjectCard.tsx
│   │       ├── TimelineItem.tsx
│   │       ├── ContactForm.tsx      ← "use client"
│   │       └── Reveal.tsx           ← "use client"
│   │
│   ├── content/                     ← SINGLE SOURCE OF TRUTH for copy
│   │   ├── profile.ts               ← name, title, tagline, availability
│   │   ├── experience.ts            ← timeline entries
│   │   ├── skills.ts                ← grouped stack
│   │   ├── projects.ts              ← the 4 portfolio projects
│   │   ├── contact.ts               ← channels + social links
│   │   └── types.ts                 ← interfaces for all of the above
│   │
│   ├── lib/
│   │   ├── site.ts                  ← siteUrl, SEO defaults, nav items
│   │   ├── analytics.ts             ← typed track() wrappers
│   │   └── jsonld.ts                ← Person + WebSite structured data
│   │
│   └── hooks/
│       ├── useScrollSpy.ts
│       └── useReveal.ts
│
├── public/
│   ├── cv/hasby-rifky-fullstack-cv.pdf
│   └── og-fallback.png
│
├── docs/                            ← existing: prd, strategy, porto_*, CV
├── next.config.ts
├── postcss.config.mjs
├── tsconfig.json
├── .env.example
├── .env.local                       ← gitignored
└── package.json
```

### 4.1 Why `src/content/` is the architectural centerpiece

Every string a recruiter reads lives in `src/content/`, not inside JSX. Components receive data as props and render it.

This gives four properties that matter more than they look:

1. **Content edits never touch components.** Updating a job title is a one-line change in a data file — no risk of breaking layout.
2. **The type system validates content.** A project missing `stack` or `summary` fails `next build`, not code review.
3. **Confidentiality is enforced structurally.** `Project.confidential: boolean` — when `true`, `ProjectCard` renders no live link and no company name. PRD §6.5 marks projects 1 and 2 confidential; this makes that a compile-time contract rather than a thing someone remembers.
4. **Migration to a CMS later is a swap of one module,** not a rewrite.

**Content type contract:**

```ts
// src/content/types.ts
export interface Project {
  id: string
  title: string
  type: string                    // "Enterprise · Internal Platform"
  industry: string
  stack: readonly string[]
  summary: string
  highlights: readonly string[]
  confidential: boolean           // true → suppress links, company name, screenshots
  liveUrl?: string                // must be absent when confidential
  repoUrl?: string                // must be absent when confidential
}

export interface ExperienceEntry {
  company: string                 // real company name — cleared for publication
  role: string
  start: string                   // "2021-03"
  end: string | 'present'
  achievements: readonly string[] // 2–3, quantified where possible
}

export interface SkillGroup {
  label: string                   // "Languages" | "Frontend" | ...
  items: readonly string[]
}
```

Content is seeded from the existing docs: `porto_ipms.md`, `porto_manifest.md`, `porto_ggs.md`, `porto_baba.md`, and the CV PDF.

---

## 5. Styling Architecture (Tailwind v4)

Tailwind v4 is **CSS-first**. There is no `tailwind.config.js` — design tokens are declared with `@theme` inside `globals.css`, and Tailwind generates utilities from them.

### 5.1 Setup

```js
// postcss.config.mjs
const config = {
  plugins: {
    '@tailwindcss/postcss': {},
  },
}
export default config
```

### 5.2 Design tokens

Tokens encode PRD §7 directly. This file is the single source of visual truth; no hex code appears anywhere else in the codebase.

```css
/* app/globals.css */
@import "tailwindcss";

@theme {
  /* Surfaces — PRD §7 dark #0d1117 range */
  --color-bg:            #0d1117;
  --color-surface:       #161b22;
  --color-surface-hover: #1c2129;
  --color-border:        #30363d;

  /* Text */
  --color-fg:            #e6edf3;
  --color-fg-muted:      #8b949e;

  /* Single accent — PRD §7 indigo */
  --color-accent:        #6366f1;
  --color-accent-hover:  #818cf8;
  --color-accent-subtle: #6366f11a;

  /* Typography — wired to next/font CSS variable */
  --font-sans: var(--font-inter), ui-sans-serif, system-ui, sans-serif;

  /* Layout — PRD §7 ~1200px content area.
     NOTE: max-w-* resolves against the --container-* namespace in v4, NOT --spacing-*. */
  --container-content: 1200px;

  /* Motion */
  --ease-out-soft: cubic-bezier(0.22, 1, 0.36, 1);
}

@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```

Usage is then ordinary Tailwind: `bg-bg`, `text-fg-muted`, `border-border`, `bg-accent`, `max-w-content`.

> **v4 namespace gotcha:** the token prefix determines which utilities get generated. `--color-*` → `bg-*`/`text-*`/`border-*`, `--container-*` → `max-w-*`, `--font-*` → `font-*`, `--ease-*` → `ease-*`. Putting a value in the wrong namespace silently produces no utility — Tailwind does not error, the class just does nothing.

### 5.3 Styling rules

- **Utilities only in JSX.** No CSS modules, no `styled-components`, no `@apply` component classes. Repeated patterns become React components (`<TechChip>`), not CSS abstractions.
- **Single accent discipline.** PRD §7 specifies one accent. Reserve `--color-accent` for CTAs and active states so primary actions stay visually unique.
- **Mobile-first.** Base styles target 375px; `sm:`/`md:`/`lg:` add up to 1440px. Never write `max-*` breakpoints.
- **No arbitrary values for colors or spacing** (`bg-[#123456]` is a review rejection) — add a token instead.

### 5.4 Typography

```ts
// app/layout.tsx
import { Inter } from 'next/font/google'

const inter = Inter({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-inter',
})
```

`variable` exposes the font as a CSS custom property, which `@theme`'s `--font-sans` consumes — so `next/font` and Tailwind share one definition. Self-hosting at build time eliminates the render-blocking Google Fonts request and the associated CLS.

---

## 6. Component Architecture

### 6.1 Composition

```
RootLayout
├── SiteNav                    (client — hamburger + scroll spy)
├── main
│   └── Page
│       ├── Hero               #home        — h1, pills, availability, CTAs
│       ├── About              #about       — bio, key facts, CV CTA
│       ├── Experience         #experience  — TimelineItem[]
│       ├── Skills             #skills      — SkillGroup → TechChip[]
│       ├── Portfolio          #portfolio   — ProjectCard[] (2-col → 1-col)
│       └── Contact            #contact     — ContactForm + channels
└── SiteFooter
```

### 6.2 Component contracts

| Component | Type | Props | Notes |
|---|---|---|---|
| `Container` | server | `children`, `className?` | `max-w-content mx-auto px-4 sm:px-6` — the only place horizontal padding is defined |
| `SectionHeading` | server | `id`, `title`, `eyebrow?` | Renders the `<h2>`; guarantees exactly one `<h1>` sitewide (PRD §9) |
| `Button` | server | `variant: 'primary'\|'secondary'\|'ghost'`, `href?`, `onTrack?` | Renders `<a>` when `href` present, `<button>` otherwise |
| `TechChip` | server | `label`, `icon?` | Icon + label, no skill bars (PRD §6.4) |
| `TimelineItem` | server | `entry: ExperienceEntry` | Vertical rail, latest first |
| `ProjectCard` | server | `project: Project` | **Branches on `confidential`** — suppresses links/company/screenshots |
| `ContactForm` | **client** | `endpoint: string` | State machine + honeypot |
| `Reveal` | **client** | `children`, `delay?` | IntersectionObserver wrapper, `once: true` |

### 6.3 Scroll-reveal without a motion library

```
Reveal renders a wrapper with opacity-0 translate-y-4
  → IntersectionObserver fires at threshold 0.15
  → adds opacity-100 translate-y-0 + transition
  → unobserves (animation plays once)
  → prefers-reduced-motion: renders visible immediately, observer never attaches
```

~30 lines. No dependency. Satisfies PRD §7 "subtle fade/slide-in on scroll only — no blocking loaders."

**Accessibility floor:** content must be readable with JS disabled. `Reveal`'s hidden state is applied via a class the observer toggles, and the no-JS fallback is visible — never ship content that only appears after a JS event.

---

## 7. Contact Form Architecture

### 7.1 Flow

```
User fills form
  → client-side validation (required, email regex)
  → honeypot check (hidden _gotcha field must be empty)
  → POST fetch → https://formspree.io/f/xpqgqdel
       headers: { Accept: 'application/json' }
       body:    FormData
  → 200 → success state, reset form, track('contact_form_submit')
  → 4xx/5xx/network → error state + mailto: fallback shown
```

### 7.2 State machine

`idle → submitting → success | error`

- Submit button disabled during `submitting`; prevents double-send.
- `aria-live="polite"` region announces the result to screen readers.
- On error, surface the direct email address so a failed form never becomes a lost lead — the form is a convenience, not the only channel.

### 7.3 Why client-side POST, not a Server Action

Formspree is designed for browser-origin submission and handles spam filtering and delivery. A Server Action proxy would add a serverless function to the critical path, opt the route out of pure-static delivery, and hide an endpoint that is not a secret (it is a public form ID, safe to expose — it accepts submissions, it exposes no data).

**Upgrade path if spam becomes a problem:** add a Server Action or Route Handler that rate-limits by IP and forwards to Formspree. This is an additive change — `ContactForm`'s submit target moves from an absolute URL to `/api/contact`, and nothing else changes.

**Defense in v1:** honeypot field + Formspree's built-in filtering. No CAPTCHA — it costs conversion on a page whose entire purpose is conversion.

---

## 8. SEO & Metadata Architecture

### 8.1 Metadata API

```ts
// app/layout.tsx
import type { Metadata } from 'next'

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),          // REQUIRED — resolves OG images to absolute URLs
  title: 'Hasby Rifky — Fullstack Developer (Golang · Next.js · React)',
  description:
    'Fullstack Developer with 9+ years of enterprise experience in Telco & Manufacturing. ' +
    'Specialized in Golang, Next.js, and React. Open to full-time, remote, and freelance opportunities.',
  keywords: [
    'Fullstack Developer Indonesia',
    'Golang Developer Indonesia',
    'Next.js Developer Indonesia',
    'Remote Fullstack Developer',
  ],
  authors: [{ name: 'Hasby Rifky' }],
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: siteUrl,
    siteName: 'Hasby Rifky',
    title: 'Hasby Rifky — Fullstack Developer',
    description: '9+ years building enterprise web applications. Golang · Next.js · React.',
  },
  twitter: { card: 'summary_large_image' },
  alternates: { canonical: siteUrl },
}
```

`metadataBase` is mandatory — Open Graph image URLs must be absolute, and without it they resolve relatively and break every link preview.

### 8.2 File-convention metadata

| File | Output |
|---|---|
| `app/opengraph-image.tsx` | 1200×630 PNG generated at build via `ImageResponse` from `next/og` — name, title, tech stack on the dark brand background. No design tool needed, and it stays in sync with content |
| `app/icon.svg` | Favicon, auto-linked |
| `app/sitemap.ts` | `sitemap.xml` — one entry (`/`) |
| `app/robots.ts` | `robots.txt` — allow all, points to sitemap |

### 8.3 Structured data

`src/lib/jsonld.ts` emits a `Person` schema (name, jobTitle, knowsAbout, sameAs → GitHub/LinkedIn, address → Palembang) injected via a `<script type="application/ld+json">` in the layout. This is what surfaces a knowledge-panel-style result for a name search — high value for a portfolio, ~15 lines of code.

### 8.4 Semantic HTML contract (PRD §9)

- Exactly one `<h1>` — the name, in Hero.
- Every section heading is an `<h2>`; card titles are `<h3>`. No level skipping.
- Landmarks: `<header>`, `<nav>`, `<main>`, `<section aria-labelledby>`, `<footer>`.
- All interactive elements keyboard-reachable with a visible `focus-visible` ring.
- A "Skip to content" link is the first focusable element.

---

## 9. Performance Architecture

PRD targets: **Lighthouse ≥ 90**, **≤ 2s on 4G mobile**.

### 9.1 Budgets

| Metric | Budget | Enforced by |
|---|---|---|
| First-load JS (gzip) | < 160 KB | `npm run bundle` — fails with exit 1 when exceeded |
| LCP | < 2.0s | Speed Insights field data |
| CLS | < 0.05 | `next/font` + explicit image dimensions |
| INP | < 200ms | Minimal client JS |
| Total page weight | < 500 KB | Asset review |

> **Budget revised at Phase 0 against a real build.** The original < 100 KB figure was written before measurement and is **not achievable** — Next.js 16 + React 19.2 costs **129.8 KB gzipped on an empty page with zero client components**. The budget is now 160 KB, which is the measured framework baseline plus ~30 KB of headroom for the three client leaves in §3.3. If that headroom is exhausted, the fix is removing client components, not raising the number again.
>
> Two things keep this from being alarming: every script tag is `async`, and the page content is in the prerendered HTML — so **LCP does not wait on JavaScript**. First-load JS is a proxy metric here; the binding targets are the PRD's Lighthouse ≥ 90 and ≤ 2s on 4G, verified in Phase 6.
>
> The report also excludes the ~38.7 KB `noModule` legacy polyfill chunk, which only non-ES-module browsers download. Counting it would overstate the cost for every browser we actually target.

### 9.2 Mechanisms

| Concern | Mechanism |
|---|---|
| JS weight | Server Components by default; 3 client leaves only; no motion/UI/state libraries |
| Fonts | `next/font/google` self-hosted, `display: swap`, one family, latin subset only |
| Images | `next/image` → automatic WebP/AVIF, correct sizing, lazy by default. `priority` **only** on a hero visual |
| CSS | Tailwind v4 emits only used utilities; single stylesheet, no runtime CSS-in-JS |
| Icons | Per-icon named imports from `lucide-react` (tree-shaken) — never `import * as Icons` |
| Caching | Vercel CDN: immutable hashed assets, edge-cached HTML |
| Third parties | Exactly two beacons (Analytics, Speed Insights), both deferred and non-blocking |
| CV PDF | Served from `/public/cv/` via CDN, `download` attribute — never inlined |

### 9.3 Asset action item

The CV currently lives at `docs/CV Hasby Rifky Fullstack.pdf` — **spaces in the filename**, which produce `%20`-encoded URLs that are fragile when shared and pasted. Copy it to `public/cv/hasby-rifky-fullstack-cv.pdf` at setup time. `docs/` stays the working archive; `public/` holds the web-served copy.

---

## 10. Analytics Architecture

PRD §12 requires CV-download tracking and load-time measurement. Two Vercel packages mounted in `layout.tsx` cover both with no third-party script and no cookie banner obligation (Vercel Analytics is cookieless).

```ts
// src/lib/analytics.ts — typed event surface; no raw strings at call sites
export const EVENTS = {
  cvDownload: 'cv_download',
  contactSubmit: 'contact_form_submit',
  whatsappClick: 'whatsapp_click',
  githubClick: 'github_click',
  linkedinClick: 'linkedin_click',
} as const
```

Events map 1:1 to the CTA priority list in PRD §8, so the analytics dashboard answers "which CTA works" directly.

---

## 11. Deployment Architecture

### 11.1 Pipeline

```
git push origin <branch>
   │
   ├── branch ≠ main ──► Vercel Preview Deployment
   │                     unique URL, safe to share for review
   │
   └── branch = main ──► Vercel Production Deployment
                         │
                         ├─ install (pnpm)
                         ├─ next build  ── fails on: TS error, ESLint error,
                         │                 missing env var, content type violation
                         ├─ prerender / to static HTML
                         ├─ generate og-image, sitemap, robots
                         └─ atomic promote to CDN + instant rollback available
```

Vercel's Git integration provides this with zero config files. No GitHub Actions workflow is needed for v1 — adding one would duplicate the build.

### 11.2 Prerequisite: the repo is not under version control

`/home/user/me/portofolio` is currently a plain directory with no `.git`. Before any Vercel connection: `git init`, commit the existing `docs/`, push to GitHub, then import the repo in Vercel. This is the first implementation step, not an afterthought.

### 11.3 Environment variables

| Variable | Scope | Example | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SITE_URL` | all | `https://<project>.vercel.app` | `metadataBase`, canonical, sitemap, JSON-LD |
| `NEXT_PUBLIC_FORMSPREE_ID` | all | `xpqgqdel` | Form endpoint — keeps the ID out of source |

Both are `NEXT_PUBLIC_` because both are consumed in the browser. Neither is a secret. Commit `.env.example` with the keys and empty values; keep `.env.local` gitignored.

> On Preview deployments, `NEXT_PUBLIC_SITE_URL` should point at the preview URL or production — never leave it undefined, or `metadataBase` throws at build.

### 11.4 Domain & headers

- **Domain: Vercel's default `*.vercel.app`** — no custom domain in v1. Automatic TLS and HTTP/2 either way.
- Set `NEXT_PUBLIC_SITE_URL` to the **stable production alias** (`https://<project>.vercel.app`), not a per-deployment URL — deployment-specific URLs change on every push and would break canonical tags and OG images.
- Attaching a custom domain later is a Vercel dashboard action plus one env var change. Nothing in the codebase hardcodes the host.
- `next.config.ts` sets security headers: `X-Content-Type-Options: nosniff`, `Referrer-Policy: strict-origin-when-cross-origin`, `X-Frame-Options: DENY`, `Strict-Transport-Security`.
- A CSP is deliberately deferred to post-launch — it needs `connect-src` for `formspree.io` and Vercel's beacons, and a misconfigured CSP silently breaks the form.

---

## 12. Architecture Decision Records

| # | Decision | Alternatives considered | Rationale |
|---|---|---|---|
| **001** | Single route with anchor sections | 6 separate App Router routes (per `website_strategy.md`) | PRD §5 is authoritative and newer. Scrolling beats navigating for a 5-second value-prop read; also keeps every word on one indexable URL |
| **002** | Default output, not `output: 'export'` | Static export to any host | On Vercel both serve from the same edge cache, but export disables `next/image` optimization and `ImageResponse` OG generation. Zero benefit, real cost |
| **003** | Content in typed TS modules | MDX, headless CMS, JSON | Owner-authored, low-churn content. TypeScript validates shape at build time and enforces the `confidential` contract. A CMS is unjustified operational surface |
| **004** | CSS transitions + IntersectionObserver | `framer-motion` | PRD asks for fades only and forbids unnecessary deps. ~30 lines vs ~35KB gz |
| **005** | Client-side POST to Formspree | Server Action proxy, own SMTP | Keeps the route purely static; the form ID is not a secret. Clean additive upgrade path if spam appears |
| **006** | Tailwind v4 CSS-first `@theme` | Tailwind v3 + `tailwind.config.js` | v4 is current; tokens live beside the styles that use them. Note: v4 has no JS config file — do not scaffold one |
| **007** | Vercel Analytics over GA4 | Google Analytics 4, Plausible | Cookieless (no consent banner), first-party, no extra vendor. Custom events cover the PRD's CTA tracking need |
| **008** | No dark/light toggle | `next-themes` | Explicitly out of scope in PRD §10. Dark-only halves the styling surface |

---

## 13. Implementation Sequence

| Phase | Deliverable | Exit criterion |
|---|---|---|
| **0 — Foundation** | `git init` → GitHub → Vercel import; `create-next-app` (TS, App Router, Tailwind); tokens in `globals.css`; `Container`, `Button`, `SectionHeading` | Empty themed page deploys; preview URL live |
| **1 — Content layer** | `src/content/*` populated from CV + 4 `porto_*.md`; `types.ts` finalized | `next build` passes; content complete and typed |
| **2 — Static sections** | Hero, About, Skills, Experience (all server components) | Renders correctly 375px–1440px; one `<h1>` |
| **3 — Portfolio** | `ProjectCard` with the `confidential` branch; 4 projects | Projects 1 & 2 expose no company name, link, or screenshot |
| **4 — Interactive** | `SiteNav`, `ContactForm`, `Reveal` | Test submission lands in `hasbyalkaff@gmail.com`; nav works on mobile; keyboard-navigable |
| **5 — SEO & analytics** | Metadata, OG image, sitemap, robots, JSON-LD, analytics events | OG preview renders in a link-preview debugger; events fire |
| **6 — Hardening** | Lighthouse pass, a11y audit, security headers | Lighthouse ≥ 90 across all four categories on mobile; no horizontal scroll at 375px |

Phases 1 and 2 can overlap; everything else is sequential.

---

## 14. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Formspree free-tier submission cap | Lost inbound leads | Monitor volume; email + WhatsApp always visible as fallbacks; error state surfaces `mailto:` |
| Confidential project content leaks into commits | NDA exposure | `confidential: boolean` gates rendering, but the **content file itself must never contain** the company name, internal URLs, or screenshots — review Phase 1 commits specifically for this |
| **Employer inferable from timeline** — Experience names companies while Projects 1 & 2 omit them | Effective de-anonymization of "confidential" projects | Accepted by owner (§15.4). Confidentiality now rests on *project detail* — architecture, metrics, screenshots, internal URLs — not on employer identity. Keep project summaries free of internal system names and specific figures that are not already public |
| Content drift between `docs/` and `src/content/` | Site contradicts the CV | `docs/` is the source of record; `src/content/` is the published projection. Update `docs/` first, then port |
| Client-side JS bundle creep | Misses the 2s / Lighthouse targets | Review `next build` first-load JS output on every PR; the 100KB budget is a gate, not a guideline |
| Single accent color fails contrast on dark bg | WCAG AA failure, a11y score drop | Verify `#6366f1` on `#0d1117` at ≥ 4.5:1 for text during Phase 0; use `--color-accent-hover` (#818cf8) for small text if it falls short |
| `metadataBase` unset on preview builds | Build failure or broken OG previews | `NEXT_PUBLIC_SITE_URL` set in all three Vercel environments |

---

## 15. Resolved Decisions

Confirmed by the product owner on 2026-08-10. No open questions remain — the design is fully specified and ready to build.

| # | Decision | Resolution | Implementation impact |
|---|---|---|---|
| 15.1 | **Domain** | Vercel default `*.vercel.app`. No custom domain in v1 | `NEXT_PUBLIC_SITE_URL` = stable production alias. See §11.4 |
| 15.2 | **Font** | **Inter** via `next/font/google` | `--font-inter` → `--font-sans` in `@theme` (§5.4). Latin subset only |
| 15.3 | **Accent** | **Indigo `#6366f1`** | Already the value in `@theme` (§5.2). Teal dropped |
| 15.4 | **Experience company names** | **Publish real company names** — no NDA constraint on employer identity | `ExperienceEntry.company` renders literally. Adds `worksFor` to the `Person` JSON-LD (§8.3), which strengthens the entity signal for name searches |

### 15.4 note — confidentiality boundary after this decision

Naming employers in Experience while Projects 1 & 2 remain marked confidential means a reader can associate those projects with the named employer. That is an acceptable and common posture — but it relocates where confidentiality actually lives:

- **Still protected:** internal system names, architecture specifics, screenshots, live URLs, internal metrics, client names.
- **No longer protected:** which company the work was done for.

The practical rule for Phase 1 and Phase 3: `confidential: true` continues to suppress links and screenshots, and project summaries stay at the level already written in `prd.md` §6.5 — capability and outcome, not internals. That copy is already safe under this posture; no rewrite needed.

### SEO note on the default domain

A `*.vercel.app` subdomain ranks and indexes normally, and canonical/OG/sitemap all work unchanged. The tradeoff is brand signal, not visibility — a custom domain reads as more established to a recruiter. Since nothing hardcodes the host, this stays a one-env-var change whenever the owner wants it.
