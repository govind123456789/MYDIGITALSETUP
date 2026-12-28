"use client";

import { useEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { THEME_KEY } from "@/lib/theme";

const stored = () => {
  try {
    return localStorage.getItem(THEME_KEY);
  } catch {
    return null;
  }
};

export default function ThemeToggle() {
  useEffect(() => {
    const device = matchMedia("(prefers-color-scheme: dark)");
    const follow = () => {
      if (!stored()) document.documentElement.classList.toggle("dark", device.matches);
    };
    device.addEventListener("change", follow);
    return () => device.removeEventListener("change", follow);
  }, []);

  function toggle() {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem(THEME_KEY, dark ? "dark" : "light");
    } catch {
      // Storage is blocked: the choice lasts until the page is reloaded.
    }
  }

  // Both icons are in the page and CSS shows one, so the server does not need to know the theme.
  return (
    <button
      type="button"
      onClick={toggle}
      className="grid place-items-center w-11 h-11 shrink-0 rounded-lg text-ink hover:bg-ink/5 transition-colors"
    >
      <Moon size={20} className="dark:hidden" aria-hidden="true" />
      <Sun size={20} className="hidden dark:block" aria-hidden="true" />
      <span className="sr-only dark:hidden">Switch to dark mode</span>
      <span className="sr-only hidden dark:inline">Switch to light mode</span>
    </button>
  );
}
