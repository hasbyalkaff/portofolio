import type { ReactNode } from "react";

/**
 * The ONLY place horizontal page padding and max-width are defined.
 * Every section wraps its content in this so the 1200px measure and the
 * gutter stay identical sitewide. Ref: docs/architecture.md §6.2
 */
export function Container({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={`mx-auto w-full max-w-content px-5 sm:px-6 lg:px-8 ${className}`}>
      {children}
    </div>
  );
}
