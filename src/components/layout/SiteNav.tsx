"use client";

import { List, X } from "@phosphor-icons/react/dist/ssr";
import { useEffect, useRef, useState } from "react";
import { Container } from "@/components/layout/Container";
import { useScrollSpy } from "@/hooks/useScrollSpy";
import { navItems } from "@/lib/site";

const NAV_IDS = navItems.map((item) => item.id);

/** Matches the `md:` breakpoint the panel is hidden at. */
const DESKTOP_QUERY = "(min-width: 48rem)";

/**
 * Sticky primary navigation (prd.md §7: sticky/hamburger nav on mobile).
 *
 * One of only two client components on the page. It needs state for the
 * mobile panel and an observer for the active link, and nothing else here
 * does, so the boundary stays on this leaf rather than a layout wrapper.
 *
 * 64px tall, single line at every desktop width.
 *
 * The mobile panel is a dropdown inside the header, not a full-screen
 * overlay, so it deliberately does NOT lock body scroll. Locking would race
 * with the browser's native anchor jump when a link is tapped and can land
 * the reader at the wrong offset. `overscroll-contain` plus a capped height
 * gives the same "the page does not move behind me" feel without the race.
 */
export function SiteNav() {
  const [isOpen, setIsOpen] = useState(false);
  const activeId = useScrollSpy(NAV_IDS);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;

    // Escape closes and hands focus back to the control that opened the
    // panel, so a keyboard user is never dropped at the top of the document.
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setIsOpen(false);
      toggleRef.current?.focus();
    };

    // Tapping anywhere outside dismisses, which is what a dropdown is
    // expected to do. pointerdown rather than click so it fires before the
    // browser follows a link underneath.
    const onPointerDown = (event: PointerEvent) => {
      const target = event.target as Node;
      if (panelRef.current?.contains(target)) return;
      if (toggleRef.current?.contains(target)) return;
      setIsOpen(false);
    };

    document.addEventListener("keydown", onKeyDown);
    document.addEventListener("pointerdown", onPointerDown);

    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.removeEventListener("pointerdown", onPointerDown);
    };
  }, [isOpen]);

  // Resizing past the breakpoint hides the panel via CSS but would leave the
  // state stale, so the toggle's aria-expanded would lie. Sync it.
  useEffect(() => {
    const query = window.matchMedia(DESKTOP_QUERY);
    const onChange = (event: MediaQueryListEvent) => {
      if (event.matches) setIsOpen(false);
    };

    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-bg/85 backdrop-blur-md">
      <Container>
        <nav aria-label="Primary" className="flex h-16 items-center justify-between">
          {/* Root-relative, not bare fragments. This nav renders from the
              root layout, so it is also on the 404 page — a bare "#about"
              there resolves against a document with no sections and does
              nothing. "/#about" works from any route, and from the home page
              it is still a same-document fragment jump, not a reload. */}
          {/* next/link is deliberately not used for any nav item. These are
              in-page anchors on a single-route site, so what we want is the
              browser's own fragment navigation: it ships no JavaScript and it
              honours `scroll-padding-top`, which is what keeps a section
              heading clear of the sticky bar. Routing through next/link would
              replace that with a programmatic scroll for no gain. The rule
              only fires here because the other six hrefs are template
              literals it cannot resolve statically; the reasoning covers all
              seven. */}
          {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
          <a
            href="/#home"
            className="rounded-lg text-base font-semibold tracking-tight text-fg"
          >
            Hasby Rifky
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navItems.map((item) => {
              const isActive = activeId === item.id;
              return (
                <li key={item.id}>
                  <a
                    href={`/#${item.id}`}
                    /* "location" rather than "page": these are positions
                       within one document, not separate pages. */
                    aria-current={isActive ? "location" : undefined}
                    className={`relative inline-flex rounded-lg px-3 py-2 text-sm transition-colors duration-200 ${
                      isActive
                        ? "text-accent-text"
                        : "text-fg-muted hover:text-fg"
                    }`}
                  >
                    {item.label}
                    {/* The active state is not carried by colour alone —
                        a rule under the label survives any colour-vision
                        difference and any forced-colours mode. */}
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-3 -bottom-px h-px transition-opacity duration-200 ${
                        isActive ? "bg-accent-text opacity-100" : "opacity-0"
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-nav"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            className="inline-flex size-11 items-center justify-center rounded-lg text-fg-muted transition-colors duration-200 hover:bg-surface hover:text-fg md:hidden"
          >
            {isOpen ? (
              <X size={22} weight="bold" aria-hidden="true" />
            ) : (
              <List size={22} weight="bold" aria-hidden="true" />
            )}
          </button>
        </nav>
      </Container>

      {isOpen ? (
        <div
          ref={panelRef}
          id="mobile-nav"
          /* starting: is the CSS @starting-style variant — the panel fades
             and slides down as it mounts, with no JS animation and no exit
             state to get stuck in. Browsers without @starting-style just
             show it immediately, which is a fine outcome.
             Motivation: it signals the panel is a temporary layer belonging
             to the bar above it, rather than content that was always there. */
          className="max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain border-t border-border bg-bg transition-[opacity,transform] duration-200 ease-out-soft starting:-translate-y-2 starting:opacity-0 motion-reduce:transition-none md:hidden"
        >
          <Container>
            <ul className="flex flex-col py-2">
              {navItems.map((item) => {
                const isActive = activeId === item.id;
                return (
                  <li key={item.id}>
                    <a
                      href={`/#${item.id}`}
                      onClick={() => setIsOpen(false)}
                      aria-current={isActive ? "location" : undefined}
                      className={`flex items-center gap-3 rounded-lg px-3 py-3 text-base transition-colors duration-200 ${
                        isActive
                          ? "bg-surface text-accent-text"
                          : "text-fg-muted hover:bg-surface hover:text-fg"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-4 w-0.5 rounded-full transition-colors duration-200 ${
                          isActive ? "bg-accent-text" : "bg-transparent"
                        }`}
                      />
                      {item.label}
                    </a>
                  </li>
                );
              })}
            </ul>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
