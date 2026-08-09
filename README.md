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
- **Server Components by default.** `"use client"` only on `SiteNav`, `ContactForm`, `Reveal` — and only on the smallest leaf, never a section wrapper.
- **No hex values outside `app/globals.css`.** Add a token instead. Tailwind v4 is CSS-first — there is no `tailwind.config.js`.
- **Accent has three roles:** `accent` (decorative only), `accent-strong` (button backgrounds), `accent-text` (accent-coloured text). Using `accent` for text fails WCAG AA.
- **First-load JS budget: < 160 KB gzipped.** Run `npm run bundle` after building. The Next 16 + React 19 baseline is already 129.8 KB, so there is only ~30 KB of headroom — spend it on the three client components and nothing else.

## Build phases

Tracked in [`docs/architecture.md`](docs/architecture.md) §13.

- [x] **Phase 0** — Foundation: repo, Vercel, scaffold, tokens, base components
- [x] **Phase 1** — Content layer (`src/content/*`)
- [ ] **Phase 2** — Static sections (Hero, About, Skills, Experience)
- [ ] **Phase 3** — Portfolio cards + confidentiality branch
- [ ] **Phase 4** — Interactive (nav, contact form, scroll reveal)
- [ ] **Phase 5** — SEO & analytics
- [ ] **Phase 6** — Hardening (Lighthouse, a11y, CSP)
