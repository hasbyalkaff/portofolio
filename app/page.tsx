import { About } from "@/components/sections/About";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Portfolio } from "@/components/sections/Portfolio";
import { Skills } from "@/components/sections/Skills";

/**
 * The single route. Sections are components composed in order, not routes.
 * Anchor ids (#home, #about, ...) live on the <section> elements themselves.
 * Ref: docs/architecture.md §3.2
 *
 * Phases 2 and 3 ship Hero, About, Skills, Experience and Portfolio.
 * Contact (#contact) lands in phase 4 alongside the nav and scroll reveal.
 */
export default function Page() {
  return (
    <main className="flex-1">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Portfolio />
    </main>
  );
}
