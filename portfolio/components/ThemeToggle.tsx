"use client";

import { MoonIcon, SunIcon } from "./icons";

export default function ThemeToggle() {
  const toggle = () => {
    const next = document.documentElement.dataset.theme === "dark" ? "light" : "dark";
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {
      // Storage can be blocked; the theme still switches for this visit.
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle light and dark theme"
      className="grid size-10 place-items-center rounded-full border border-line text-ink transition-colors hover:bg-accent-soft"
    >
      <SunIcon className="show-light" />
      <MoonIcon className="show-dark" />
    </button>
  );
}
