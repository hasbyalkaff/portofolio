import { ArrowLeft } from "@phosphor-icons/react/dist/ssr";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Button } from "@/components/ui/Button";
import { navItems } from "@/lib/site";

/**
 * 404. Ref: docs/architecture.md §4
 *
 * The site is a single route, so almost every 404 is a stale or mistyped
 * link rather than a removed page. That makes the useful response a way
 * straight back in, not an apology: the primary action returns home and the
 * section list lets someone who was sent a deep link jump to what they were
 * probably after.
 */
export const metadata: Metadata = {
  title: "Page not found",
  // An error page has nothing worth indexing, and letting it in dilutes the
  // one URL that matters.
  robots: { index: false, follow: false },
};

export default function NotFound() {
  const sections = navItems.filter((item) => item.id !== "home");

  return (
    <main id="main-content" className="flex flex-1 items-center py-24">
      <Container>
        <p className="text-sm font-medium tracking-wide text-accent-text uppercase">
          404
        </p>

        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-fg sm:text-4xl">
          That page does not exist
        </h1>

        <p className="mt-4 max-w-xl text-lg leading-relaxed text-fg-muted">
          This portfolio lives on a single page. The link that brought you here
          is probably out of date.
        </p>

        <div className="mt-8">
          <Button href="/">
            <ArrowLeft size={18} weight="bold" aria-hidden="true" />
            Back to the portfolio
          </Button>
        </div>

        <nav aria-label="Sections" className="mt-12 border-t border-border pt-6">
          <ul className="flex flex-wrap gap-x-6 gap-y-3">
            {sections.map((item) => (
              <li key={item.id}>
                <a
                  href={`/#${item.id}`}
                  className="text-fg-muted underline underline-offset-4 transition-colors duration-200 hover:text-fg"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Container>
    </main>
  );
}
