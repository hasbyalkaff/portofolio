import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Portfolio } from "@/components/sections/Portfolio";
import { Skills } from "@/components/sections/Skills";

/**
 * The single route. Sections are components composed in order, not routes.
 * Anchor ids (#home, #about, ...) live on the <section> elements themselves.
 * Ref: docs/architecture.md §3.2
 *
 * All six sections from prd.md §5 are present. The nav and footer live in
 * app/layout.tsx.
 */
export default function Page() {
  return (
    <main id="main-content" className="flex-1">
      <Hero />
      <About />
      <Skills />
      <Experience />
      <Portfolio />
      <Contact />
    </main>
  );
}
