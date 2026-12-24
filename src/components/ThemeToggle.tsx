"use client";

import type { MouseEvent } from "react";

/**
 * Flips the `dark` class on <html> and remembers the choice.
 * The initial class is set by the inline script in the root layout,
 * so there is no flash and no state to hydrate here.
 *
 * Where the browser supports view transitions, the new theme emerges
 * radially from the toggle button and flows across the viewport (see
 * "Theme sweep" in globals.css). Elsewhere, and for people who prefer
 * reduced motion, it switches instantly.
 */
export function ThemeToggle() {
  function apply() {
    const root = document.documentElement;
    const next = root.classList.contains("dark") ? "light" : "dark";
    root.classList.toggle("dark", next === "dark");
    try {
      localStorage.setItem("theme", next);
    } catch {
      // storage unavailable — the toggle still works for this visit
    }
  }

  function toggle(event: MouseEvent<HTMLButtonElement>) {
    const reduceMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (!document.startViewTransition || reduceMotion) {
      apply();
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const endRadius = Math.hypot(
      Math.max(x, window.innerWidth - x),
      Math.max(y, window.innerHeight - y),
    );
    const root = document.documentElement;
    root.style.setProperty("--toggle-x", `${x}px`);
    root.style.setProperty("--toggle-y", `${y}px`);
    // Extend past the farthest corner so the feathered edge clears the whole viewport.
    root.style.setProperty("--toggle-r", `${Math.ceil(endRadius * 1.25)}px`);

    // If the animation can't run (e.g. the tab is in the background) the theme
    // still switches; only the sweep is skipped.
    document.startViewTransition(apply).ready.catch(() => {});
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      className="theme-toggle"
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        aria-hidden="true"
        className="theme-toggle-icon scale-100 rotate-0 transition-transform duration-500 dark:scale-0 dark:-rotate-90"
      >
        <circle cx="12" cy="12" r="4.5" fill="currentColor" />
        <g stroke="currentColor" strokeWidth={2.2} strokeLinecap="round">
          <line x1="12" y1="2.2" x2="12" y2="4.6" />
          <line x1="12" y1="19.4" x2="12" y2="21.8" />
          <line x1="5.07" y1="5.07" x2="6.77" y2="6.77" />
          <line x1="17.23" y1="17.23" x2="18.93" y2="18.93" />
          <line x1="2.2" y1="12" x2="4.6" y2="12" />
          <line x1="19.4" y1="12" x2="21.8" y2="12" />
          <line x1="5.07" y1="18.93" x2="6.77" y2="17.23" />
          <line x1="17.23" y1="6.77" x2="18.93" y2="5.07" />
        </g>
      </svg>
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        aria-hidden="true"
        className="theme-toggle-icon scale-0 rotate-90 transition-transform duration-500 dark:scale-100 dark:rotate-0"
      >
        <path d="M20.35 14.95A8.5 8.5 0 0 1 9.05 3.65a.55.55 0 0 0-.69-.7 9.5 9.5 0 1 0 12.69 12.69.55.55 0 0 0-.7-.69Z" />
      </svg>
    </button>
  );
}
