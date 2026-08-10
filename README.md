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
- **No inline `style` attributes.** They are what forces `style-src 'unsafe-inline'` into the CSP. Use an arbitrary-property class (`[animation-delay:80ms]`) instead. Related trap: never use the `animation:` shorthand in `globals.css` for something a utility also sets — unlayered CSS outranks `@layer utilities`, so the shorthand silently resets `animation-delay` and the hero stagger collapses. `.rise` uses longhand for exactly this reason.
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
- [x] **Phase 6** — Hardening (Lighthouse, a11y, CSP)

### Lighthouse

Measured on mobile against `next start` with a production-env build
(`VERCEL_ENV=production`), which matters: the `robots.txt` preview branch
otherwise scores SEO 66 with "blocked from indexing", and that is the header
doing its job, not a regression.

| Category | Score |
|---|---|
| Performance | 97 |
| Accessibility | 100 |
| Best Practices | 96 |
| SEO | 100 |

FCP 0.9s · LCP 2.5s · TBT 40ms · CLS 0. No horizontal scroll at 375px or
320px, and no element overflows the viewport at either width.

**LCP is the one number short of its internal budget** (architecture.md §9.1
wants < 2.0s; lab simulated is 2.5s). The PRD's binding gate is Lighthouse
>= 90, which passes. The lever, if it ever needs pulling, is the hero
entrance: `.rise` uses `animation-fill-mode: both`, so hero text starts at
opacity 0 and Lighthouse attributes LCP to the unanimated nav instead.
Dropping the animation from the `<h1>` would improve the metric at the cost
of the effect PRD §7 asked for. Confirm against Speed Insights field data
before trading design for a lab number.

### Content-Security-Policy

`script-src` carries `'unsafe-inline'` and this is deliberate — see the long
comment in `next.config.ts`. Short version: Next's prerendered HTML has two
inline bootstrap scripts, removing them means per-request nonces, and nonces
force the route off static prerendering and out of the CDN edge cache. That
trades ADR-002 and the 4G target for protection this page cannot use, because
nothing here renders user-controlled input: no search params, no user content,
and the single `dangerouslySetInnerHTML` is our own typed JSON-LD.

What the policy does enforce: `connect-src` pins outbound requests to
Formspree and Vercel's beacons, `style-src` is strict, and
`object-src`/`base-uri`/`frame-ancestors` close off plugin embedding, base-tag
hijacking and clickjacking. **If a route is ever added that reflects input,
revisit `script-src` first.**

`'unsafe-eval'` is added **in development only**. `headers()` serves `next dev`
too, and React's development build needs `eval()` for its debugging features;
without it the dev console reports "eval() is not supported in this
environment". React never uses `eval()` in a production build, so the
allowance must not leak. Do not unify the two policies. If you touch
`script-src`, check both:

```bash
npm run dev   & curl -sI localhost:3000 | grep -io "script-src[^;]*"  # expect 'unsafe-eval'
npm run build && npx next start & curl -sI localhost:3000 | grep -io "script-src[^;]*"  # expect NO 'unsafe-eval'
```

Verified with zero CSP violations in Chrome against both a development and a
production build.

### Notes on the SEO surface

- **`robots.txt` disallows everything outside production.** It branches on `VERCEL_ENV`, so preview deployments are not crawlable and cannot compete with the real page. Local `npm run dev` therefore serves `Disallow: /`, which is expected, not a bug.
- **The OG card is generated, not designed.** `app/opengraph-image.tsx` builds it from `src/content/`, so it cannot drift from the page. It reads Inter from `assets/*.woff` — Satori needs a real font file and cannot use `next/font`. Those two files exist only for the build and are never served to visitors.
- **Brand colour is restated in exactly three places** outside `globals.css`: `themeColor` in `layout.tsx`, `app/icon.svg`, and `COLOR` in `opengraph-image.tsx`. None of them can read a CSS custom property. Change one, change all three.

### Carried gaps

- **Live form delivery is still unverified.** The submit path was checked against a stubbed `fetch` (correct endpoint, correct fields), not by sending a real message. Send one test submission and confirm it reaches `hasbyalkaff@gmail.com` before launch.
- **The OG card has not been through a real link-preview debugger.** It was verified locally as a valid 1200×630 PNG with correct content. Confirming how Facebook, LinkedIn and WhatsApp actually render it needs a public URL, so it is a post-deploy check.
- **Custom analytics events need Web Analytics enabled** in the Vercel project. All five fire correctly (verified in dev, where the SDK logs instead of sending), but they land nowhere until the feature is switched on in the dashboard.
