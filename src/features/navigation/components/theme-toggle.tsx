"use client";

import { useEffect, useRef } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_STORAGE_KEY } from "@/lib/theme";

type ViewTransitionDocument = Document & {
  startViewTransition?: (update: () => void) => unknown;
};

/**
 * Stateless theme toggle. The theme lives on <html data-theme>, set before paint by an inline script.
 * The click handler flips the attribute inside a View Transition (a single cross-fade of the page
 * snapshot) so nothing re-renders and no element-level transitions run. Falls back to an instant switch.
 */
export function ThemeToggle({ label }: { label: string }) {
  const buttonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => buttonRef.current?.setAttribute("aria-pressed", String(root.dataset.theme === "dark"));
    sync();

    // Follow system changes until the visitor makes an explicit choice.
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const onSystemChange = (event: MediaQueryListEvent) => {
      try {
        if (localStorage.getItem(THEME_STORAGE_KEY)) return;
      } catch {
        return;
      }
      const next = event.matches ? "dark" : "light";
      root.dataset.theme = next;
      root.style.colorScheme = next;
      sync();
    };
    media.addEventListener("change", onSystemChange);
    return () => media.removeEventListener("change", onSystemChange);
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const apply = () => {
      root.dataset.theme = next;
      root.style.colorScheme = next;
      try {
        localStorage.setItem(THEME_STORAGE_KEY, next);
      } catch {
        /* storage unavailable: the choice simply is not persisted */
      }
      buttonRef.current?.setAttribute("aria-pressed", String(next === "dark"));
    };

    const doc = document as ViewTransitionDocument;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!doc.startViewTransition || reduced) {
      apply();
      return;
    }
    doc.startViewTransition(apply);
  }

  return (
    <button
      ref={buttonRef}
      type="button"
      className="icon-btn"
      onClick={toggle}
      aria-label={label}
      aria-pressed="false"
      title={label}
    >
      <span className="grid place-items-center">
        <Sun className="theme-icon theme-icon-sun" size={20} aria-hidden="true" />
        <Moon className="theme-icon theme-icon-moon" size={20} aria-hidden="true" />
      </span>
    </button>
  );
}
