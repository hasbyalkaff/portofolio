import type { NextConfig } from "next";

/**
 * Content-Security-Policy. Ref: docs/architecture.md §11.4, Phase 6
 *
 * WHY script-src CARRIES 'unsafe-inline'
 *
 * Next's prerendered HTML contains two inline bootstrap scripts (the RSC
 * payload push and the hydration entry). Dropping 'unsafe-inline' means
 * nonces, and nonces must be generated per request, which forces the route
 * out of static prerendering and off the CDN edge cache. That would trade
 * ADR-002 and the PRD's "<= 2s on 4G" target for a hardening measure this
 * page cannot actually benefit from: nothing here renders user-controlled
 * input. There are no search params (the route is fully static), no user
 * content, and the one dangerouslySetInnerHTML is our own typed JSON-LD.
 * With no reflection point there is no XSS to inject.
 *
 * So the policy is scoped to what it genuinely enforces here:
 *   - connect-src pins outbound requests to Formspree and Vercel's beacons,
 *     which is the directive that would actually contain an exfiltration
 *     attempt if a dependency ever turned hostile
 *   - style-src is strict, because the five inline style attributes that used
 *     to exist were moved into generated classes (see Hero)
 *   - object-src / base-uri / frame-ancestors close off plugin embedding,
 *     base-tag hijacking and clickjacking
 *
 * If a route is ever added that reflects input, revisit script-src FIRST.
 *
 * WHY 'unsafe-eval' IS ADDED IN DEVELOPMENT ONLY
 *
 * headers() serves `next dev` as well as production, and React's development
 * build needs eval() for its debugging machinery (reconstructing call stacks
 * across environments). Without it the dev console reports "eval() is not
 * supported in this environment" and those features silently stop working.
 * React never uses eval() in a production build, so the allowance must not
 * leak past the dev server — verify with `curl -I` against `next start` if you
 * touch this.
 */

/** Compared against "development" so an unset NODE_ENV fails closed onto the
    strict policy rather than quietly enabling eval. */
const isDev = process.env.NODE_ENV === "development";

const csp = [
  "default-src 'self'",

  // See the note above. va.vercel-scripts.com is where the analytics and
  // speed-insights scripts come from when they are not proxied same-origin
  // (dev, and non-Vercel hosting); production serves them from /_vercel/*.
  `script-src 'self' 'unsafe-inline'${isDev ? " 'unsafe-eval'" : ""} https://va.vercel-scripts.com`,

  // Strict: no inline style attributes remain on the page.
  "style-src 'self'",

  // next/font self-hosts at build time, so no external font origin.
  "font-src 'self'",

  // data: covers data-URI images emitted by the build.
  "img-src 'self' data:",

  // The contact form posts here from the browser (architecture.md §7.3). The
  // two Vercel beacons post to same-origin /_vercel/* paths, covered by 'self'.
  "connect-src 'self' https://formspree.io https://va.vercel-scripts.com",

  "object-src 'none'",
  "base-uri 'self'",

  // The form is submitted with fetch, never natively, so this is really the
  // no-JS fallback target rather than a third party.
  "form-action 'self'",

  // frame-ancestors is authoritative in modern browsers; X-Frame-Options
  // below is kept for older ones. Both say the same thing.
  "frame-ancestors 'none'",

  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "Content-Security-Policy", value: csp },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

const nextConfig: NextConfig = {
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
