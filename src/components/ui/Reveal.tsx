import type { ReactNode } from "react";

/**
 * Scroll-reveal wrapper. A SERVER component: the animation is pure CSS
 * (see `.reveal` in globals.css), so this ships no client JavaScript.
 *
 * Deliberately not an IntersectionObserver client component. A JS-driven
 * reveal has to render its children hidden, which means anyone whose JS
 * fails sees an empty page. Here the hidden state only exists inside an
 * @supports block, so unsupported browsers render normally.
 */
export function Reveal({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`reveal ${className}`}>{children}</div>;
}
