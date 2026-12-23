"use client";

import { useEffect, useState } from "react";
import { applyDocumentTheme, isBoatToursPath, readStoredTheme, type ThemeName } from "./themeScope";

function readTheme(): ThemeName {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

export function ThemeToggle({ lang }: { lang: string }) {
  const [theme, setTheme] = useState<ThemeName>("light");

  useEffect(() => {
    const sync = () => {
      const boat = isBoatToursPath();
      if (boat) {
        applyDocumentTheme(readStoredTheme(), true);
        setTheme(readTheme());
      } else {
        applyDocumentTheme("dark", false);
      }
    };
    sync();
    window.addEventListener("sdt-theme", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("sdt-theme", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  const next = theme === "light" ? "dark" : "light";
  const label = lang === "it"
    ? (theme === "light" ? "Passa al tema scuro" : "Passa al tema chiaro")
    : (theme === "light" ? "Switch to dark mode" : "Switch to light mode");

  return (
    <button
      type="button"
      className="theme-toggle"
      aria-label={label}
      aria-pressed={theme === "dark"}
      onClick={() => {
        try { localStorage.setItem("sdt-theme", next); } catch { /* private mode */ }
        applyDocumentTheme(next, true);
        setTheme(next);
        window.dispatchEvent(new Event("sdt-theme"));
      }}
    >
      <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true">
        <circle cx="12" cy="12" r="9" fill="none" stroke="currentColor" strokeWidth="1.6" />
        <path d="M12 3a9 9 0 0 0 0 18V3z" fill="currentColor" />
        <circle cx="12" cy="12" r="4.15" fill="none" stroke="currentColor" strokeWidth="1.5" />
        <path d="M12 7.85a4.15 4.15 0 0 1 0 8.3V7.85z" fill="currentColor" />
      </svg>
    </button>
  );
}
