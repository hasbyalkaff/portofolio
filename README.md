# Hasby Rifky — Portfolio

Single-page personal portfolio positioning Hasby Rifky as a senior Fullstack Developer.

**Stack:** Next.js 16 (App Router) · React 19 · TypeScript · Tailwind CSS v4 · Vercel

## Documentation

| Doc | What it answers |
|---|---|
| [`docs/website_strategy.md`](docs/website_strategy.md) | Why and for whom — positioning, audience, design references |
| [`docs/prd.md`](docs/prd.md) | What to build — sections, content, design requirements, SEO |
| [`docs/architecture.md`](docs/architecture.md) | How to build it — stack, structure, ADRs, phased plan |

`docs/` is the source of record. `src/content/` is the published projection of it.

## Local development

```bash
npm install
cp .env.example .env.local   # then fill in the values
npm run dev                  # http://localhost:3000
```

| Script | Purpose |
|---|---|
| `npm run dev` | Dev server (Turbopack) |
| `npm run build` | Production build — must pass before every push |
| `npm run typecheck` | `tsc --noEmit` |
| `npm run lint` | ESLint |
| `npm run bundle` | First-load budget check (run after `build`; exits 1 when over) |

## Environment variables

Both are `NEXT_PUBLIC_` because both are read in the browser. Neither is a secret.
See [`.env.example`](.env.example).

| Variable | Notes |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Stable production alias, **not** a per-deployment URL |
| `NEXT_PUBLIC_FORMSPREE_ID` | Contact form endpoint id |

## Conventions

- **Content lives in `src/content/`**, never inline in JSX. Components take data as props.
- **Server Components by default.** `"use client"` lives on exactly four modules — `SiteNav`, `ContactForm`, `useScrollSpy`, `ClickTracker` — and only on the smallest leaf, never a section wrapper. `Reveal` is deliberately **not** one of them: architecture.md §3.3 planned it as an IntersectionObserver client component, but it ships as a server component driving a CSS `animation-timeline: view()` reveal, so it costs no client JS and has no JS-disabled failure mode.
- **No hex values outside `app/globals.css`.** Add a token instead. Tailwind v4 is CSS-first — there is no `tailwind.config.js`. The one exception is `themeColor` in `app/layout.tsx`, which Next serializes at build time and cannot read from a CSS custom property; keep it in step with `--color-bg`.
- **Accent has three roles:** `accent` (decorative only), `accent-strong` (button backgrounds), `accent-text` (accent-coloured text). Using `accent` for text fails WCAG AA.
- **`danger` is the only non-accent hue,** and it is semantic: form validation, nothing else. Reusing indigo for both "this link is active" and "this field is wrong" would make the accent ambiguous.
- **Analytics events are never raw strings.** Add the event to `EVENTS` in `src/lib/analytics.ts`, then put `data-track={EVENTS.x}` on the markup. `ClickTracker` is one delegated listener that drops any name not in `EVENTS`, so sections stay server components and the dashboard only ever contains events we defined.
- **First-load JS budget: < 160 KB gzipped.** Run `npm run bundle` after building. The Next 16 + React 19 baseline is 129.8 KB, so headroom is thin — currently 140.3 KB with 19.7 KB left. Spend it on client components and nothing else.

## Build phases

Tracked in [`docs/architecture.md`](docs/architecture.md) §13.

- [x] **Phase 0** — Foundation: repo, Vercel, scaffold, tokens, base components
- [x] **Phase 1** — Content layer (`src/content/*`)
- [x] **Phase 2** — Static sections (Hero, About, Skills, Experience)
- [x] **Phase 3** — Portfolio cards + confidentiality branch
- [x] **Phase 4** — Interactive (nav, contact form, scroll reveal)
- [x] **Phase 5** — SEO & analytics (metadata, OG image, sitemap, robots, JSON-LD, events)
- [ ] **Phase 6** — Hardening (Lighthouse, a11y, CSP)

### Notes on the SEO surface

- **`robots.txt` disallows everything outside production.** It branches on `VERCEL_ENV`, so preview deployments are not crawlable and cannot compete with the real page. Local `npm run dev` therefore serves `Disallow: /`, which is expected, not a bug.
- **The OG card is generated, not designed.** `app/opengraph-image.tsx` builds it from `src/content/`, so it cannot drift from the page. It reads Inter from `assets/*.woff` — Satori needs a real font file and cannot use `next/font`. Those two files exist only for the build and are never served to visitors.
- **Brand colour is restated in exactly three places** outside `globals.css`: `themeColor` in `layout.tsx`, `app/icon.svg`, and `COLOR` in `opengraph-image.tsx`. None of them can read a CSS custom property. Change one, change all three.

### Carried gaps

- **Live form delivery is still unverified.** The submit path was checked against a stubbed `fetch` (correct endpoint, correct fields), not by sending a real message. Send one test submission and confirm it reaches `hasbyalkaff@gmail.com` before launch.
- **The OG card has not been through a real link-preview debugger.** It was verified locally as a valid 1200×630 PNG with correct content. Confirming how Facebook, LinkedIn and WhatsApp actually render it needs a public URL, so it is a post-deploy check.
- **Custom analytics events need Web Analytics enabled** in the Vercel project. All five fire correctly (verified in dev, where the SDK logs instead of sending), but they land nowhere until the feature is switched on in the dashboard.
