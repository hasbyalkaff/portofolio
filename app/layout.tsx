import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { ClickTracker } from "@/components/analytics/ClickTracker";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteNav } from "@/components/layout/SiteNav";
import { buildJsonLd } from "@/lib/jsonld";
import { siteConfig, siteUrl } from "@/lib/site";
import "./globals.css";

/**
 * Self-hosted at build time by next/font — no request to Google, no
 * render-blocking stylesheet, no layout shift. `variable` exposes it as a
 * CSS custom property that @theme inline consumes as --font-sans, so
 * next/font and Tailwind share one definition.
 * Ref: docs/architecture.md §5.4
 */
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

/**
 * Ref: docs/architecture.md §8.1, prd.md §9
 *
 * The Phase 0 `robots: { index: false }` block is gone — the site is now
 * meant to be found. Preview deployments are still kept out of the index by
 * app/robots.ts rather than by a meta tag, so production is never one
 * forgotten line away from being invisible.
 *
 * openGraph.images is omitted deliberately: app/opengraph-image.tsx is a file
 * convention, so Next wires the absolute URL, dimensions and type in for
 * both Open Graph and Twitter automatically. Restating it here would be a
 * second source of truth that silently goes stale.
 */
export const metadata: Metadata = {
  // Required: Open Graph image URLs must be absolute. Without this they
  // resolve relatively and every link preview breaks.
  metadataBase: new URL(siteUrl),
  title: siteConfig.title,
  description: siteConfig.description,
  // Spread because siteConfig is `as const`, and Metadata wants a mutable array.
  keywords: [...siteConfig.keywords],
  authors: [{ name: siteConfig.name, url: siteUrl }],
  creator: siteConfig.name,
  applicationName: siteConfig.name,

  alternates: { canonical: "/" },

  openGraph: {
    type: "profile",
    firstName: "Hasby",
    lastName: "Rifky",
    locale: siteConfig.locale,
    url: siteUrl,
    siteName: siteConfig.name,
    title: `${siteConfig.name} - ${siteConfig.role}`,
    description: siteConfig.ogDescription,
  },

  twitter: {
    card: "summary_large_image",
    title: `${siteConfig.name} - ${siteConfig.role}`,
    description: siteConfig.ogDescription,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, "max-image-preview": "large" },
  },

  // Stops iOS Safari turning the WhatsApp number in the contact section into
  // an auto-styled tel: link that ignores the page's own colours.
  formatDetection: { telephone: false },
};

/**
 * themeColor paints the mobile browser chrome to match the page, so the
 * address bar stops reading as a light band above a dark site. It has to be
 * a literal here — Next serializes this at build time and cannot read a CSS
 * custom property — so it is the one hex outside globals.css, and it must be
 * kept in step with `--color-bg`.
 *
 * No maximumScale / userScalable: pinch zoom stays available.
 */
export const viewport: Viewport = {
  themeColor: "#0d1117",
  colorScheme: "dark",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col font-sans">
        {/* Person + WebSite entity graph. In <body> rather than <head>: valid
            per schema.org, and it keeps the head free of a large inline
            script. Ref: docs/architecture.md §8.3 */}
        <script
          type="application/ld+json"
          // The payload is built from our own typed content, never from user
          // input, so there is no injection surface here.
          dangerouslySetInnerHTML={{ __html: JSON.stringify(buildJsonLd()) }}
        />

        {/* Targets the <main> landmark rather than the hero's #home id, so it
            also works on the 404 page, where #home does not exist. A skip
            link that lands nowhere is worse than no skip link. */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent-strong focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <SiteNav />
        {children}
        <SiteFooter />

        <ClickTracker />
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
