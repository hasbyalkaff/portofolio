import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Skills } from "@/components/sections/Skills";

/**
 * The single route. Sections are components composed in order, not routes.
 * Anchor ids (#home, #about, ...) live on the <section> elements themselves.
 * Ref: docs/architecture.md §3.2
 *
 * Phase 2 ships Hero, About, Skills and Experience. Portfolio (#portfolio)
 * and Contact (#contact) land in phases 3 and 4.
 */
export default function Page() {
  return (
    <main className="flex-1">
      <Hero />
      <About />
      <Skills />
      <Experience />
    </main>
  );
}
