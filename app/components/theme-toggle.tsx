"use client";

import { useEffect, useState } from "react";
import { MoonIcon, SunIcon } from "./icons";

type Theme = "light" | "dark";
const STORAGE_KEY = "conectiva-theme";

function readTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  const attr = document.documentElement.getAttribute("data-theme");
  return attr === "light" ? "light" : "dark";
}

export function ThemeToggle({ className = "" }: { className?: string }) {
  // The theme-script already set data-theme synchronously before paint,
  // so we just read it on mount to stay in sync without flicker.
  const [theme, setTheme] = useState<Theme>("dark");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setTheme(readTheme());
    setMounted(true);
  }, []);

  const toggle = () => {
    const next: Theme = theme === "dark" ? "light" : "dark";
    setTheme(next);
    document.documentElement.setAttribute("data-theme", next);
    document.documentElement.style.colorScheme = next;
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      /* storage may be disabled */
    }
  };

  const isDark = theme === "dark";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={!isDark}
      aria-label={
        isDark ? "Cambiar a tema claro" : "Cambiar a tema oscuro"
      }
      onClick={toggle}
      className={`group relative inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--input-bg)] text-ink-200 backdrop-blur-md transition-all duration-300 hover:text-cyan-electric hover:border-cyan-electric/45 cursor-pointer ${className}`}
      suppressHydrationWarning
    >
      <span className="relative block h-4 w-4" suppressHydrationWarning>
        {/* Show the target action: in dark mode show sun (go to light), in light mode show moon (go to dark). */}
        <SunIcon
          className={`absolute inset-0 h-4 w-4 transition-all duration-500 ${
            !mounted || isDark
              ? "rotate-0 scale-100 opacity-100"
              : "rotate-90 scale-0 opacity-0"
          }`}
        />
        <MoonIcon
          className={`absolute inset-0 h-4 w-4 transition-all duration-500 ${
            mounted && !isDark
              ? "rotate-0 scale-100 opacity-100"
              : "-rotate-90 scale-0 opacity-0"
          }`}
        />
      </span>
    </button>
  );
}
