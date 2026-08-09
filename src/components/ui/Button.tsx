import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "primary" | "secondary" | "ghost";

/**
 * Renders an <a> when `href` is present, a <button> otherwise — so a CTA that
 * navigates stays a real link (right-click, open-in-new-tab, crawlable) and a
 * CTA that acts stays a real button. Ref: docs/architecture.md §6.2
 *
 * Contrast note: `primary` uses --color-accent-strong, not --color-accent.
 * White on #6366f1 is 3.68:1 and fails AA; on #4f46e5 it is 6.28:1.
 */
const base =
  "inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3 " +
  "text-sm font-medium whitespace-nowrap " +
  "transition-colors duration-200 ease-out-soft " +
  "disabled:pointer-events-none disabled:opacity-50";

const variants: Record<Variant, string> = {
  primary: "bg-accent-strong text-white hover:bg-accent-strong-hover",
  secondary:
    "border border-border bg-surface text-fg hover:bg-surface-hover hover:border-border-strong",
  ghost: "text-fg-muted hover:text-fg hover:bg-surface",
};

type BaseProps = {
  variant?: Variant;
  children: ReactNode;
  className?: string;
};

type ButtonAsLink = BaseProps &
  Omit<ComponentPropsWithoutRef<"a">, "className" | "children"> & {
    href: string;
  };

type ButtonAsButton = BaseProps &
  Omit<ComponentPropsWithoutRef<"button">, "className" | "children"> & {
    href?: undefined;
  };

export function Button(props: ButtonAsLink): React.ReactElement;
export function Button(props: ButtonAsButton): React.ReactElement;
export function Button({
  variant = "primary",
  children,
  className = "",
  ...rest
}: ButtonAsLink | ButtonAsButton) {
  const cls = `${base} ${variants[variant]} ${className}`;

  if (typeof rest.href === "string") {
    const { href, ...anchorProps } = rest as ComponentPropsWithoutRef<"a"> & {
      href: string;
    };
    return (
      <a href={href} className={cls} {...anchorProps}>
        {children}
      </a>
    );
  }

  const buttonProps = rest as ComponentPropsWithoutRef<"button">;
  return (
    <button className={cls} {...buttonProps}>
      {children}
    </button>
  );
}
