import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteNav } from "@/components/layout/SiteNav";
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

export const metadata: Metadata = {
  // Required: Open Graph image URLs must be absolute. Without this they
  // resolve relatively and every link preview breaks.
  metadataBase: new URL(siteUrl),
  title: siteConfig.title,
  description: siteConfig.description,
  authors: [{ name: siteConfig.name }],

  // PHASE 0 ONLY — keep the half-built site out of search results.
  // Remove this block in Phase 5 when the real SEO metadata lands.
  robots: { index: false, follow: false },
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
        <a
          href="#home"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent-strong focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-white"
        >
          Skip to content
        </a>
        <SiteNav />
        {children}
        <SiteFooter />
      </body>
    </html>
  );
}
