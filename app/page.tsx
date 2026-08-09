import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { siteConfig } from "@/lib/site";

/**
 * PHASE 0 PLACEHOLDER.
 *
 * Its only job is to prove the pipeline end to end: tokens resolve, the font
 * loads, the base components render, and a git push reaches the CDN.
 *
 * Phase 2 replaces this entirely with the six real sections
 * (Hero, About, Experience, Skills, Portfolio, Contact) — see
 * docs/architecture.md §13. Nothing here is intended to ship as final UI.
 */
export default function Page() {
  return (
    <main id="home" className="flex flex-1 items-center py-24">
      <Container>
        <p className="mb-4 text-sm font-medium tracking-wide text-accent-text uppercase">
          Site in development
        </p>

        <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-balance text-fg sm:text-6xl">
          {siteConfig.name}
        </h1>

        <p className="mt-4 max-w-2xl text-lg text-fg-muted sm:text-xl">
          {siteConfig.role} · 9+ years building enterprise web applications for
          Telecommunications &amp; Manufacturing.
        </p>

        <div className="mt-10 flex flex-wrap gap-3">
          <Button href="#home">Primary action</Button>
          <Button href="#home" variant="secondary">
            Secondary action
          </Button>
          <Button href="#home" variant="ghost">
            Ghost action
          </Button>
        </div>

        <p className="mt-12 border-t border-border pt-6 text-sm text-fg-muted">
          Phase 0 complete — foundation deployed. Content and sections land in
          phases 1–3.
        </p>
      </Container>
    </main>
  );
}
