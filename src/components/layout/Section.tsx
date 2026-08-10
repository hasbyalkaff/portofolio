import type { ReactNode } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { Container } from "./Container";

/**
 * Page section wrapper. Owns the anchor id, the landmark, and the vertical
 * rhythm so no section invents its own spacing.
 *
 * aria-labelledby points at the id SectionHeading generates, which is what
 * gives each landmark an accessible name.
 */
export function Section({
  id,
  children,
  className = "",
}: {
  id: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`py-20 sm:py-28 ${className}`}
    >
      <Container>
        <Reveal>{children}</Reveal>
      </Container>
    </section>
  );
}
