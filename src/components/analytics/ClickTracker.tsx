"use client";

import { track } from "@vercel/analytics";
import { useEffect } from "react";
import { isEventName } from "@/lib/analytics";

/**
 * One delegated click listener for every tracked CTA on the page.
 *
 * The alternative was an `onTrack` prop on Button (as sketched in
 * architecture.md §6.2), but that turns Button into a Client Component and
 * drags Hero, About, Contact and the footer across the boundary with it.
 * Delegation keeps all of them server-rendered: a CTA opts in by adding
 * `data-track="cv_download"` to its markup, which costs no JavaScript at all.
 *
 * This is the third and last client leaf on the page.
 *
 * `capture: true` matters — the CV link and the social links navigate away,
 * and a bubbling listener can lose the race with the unload. Capture runs
 * before the default action, and Vercel Analytics sends its beacon with
 * `navigator.sendBeacon`, which survives the navigation.
 */
export function ClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      const target = event.target;
      if (!(target instanceof Element)) return;

      const trigger = target.closest("[data-track]");
      const name = trigger?.getAttribute("data-track") ?? null;

      // Unknown names are dropped rather than forwarded: the dashboard is
      // only useful if every event in it is one we deliberately defined.
      if (!isEventName(name)) return;

      track(name);
    };

    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
