import type { NextConfig } from "next";

/**
 * Security headers. A Content-Security-Policy is deliberately NOT set yet —
 * it needs connect-src entries for formspree.io and the Vercel analytics
 * beacons, and a wrong CSP silently breaks the contact form. It lands in
 * Phase 6 once those origins are known and testable.
 * Ref: docs/architecture.md §11.4
 */
const securityHeaders = [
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
