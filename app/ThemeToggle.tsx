"use client";

import { useEffect, useState } from "react";

type Theme = "light" | "dark";

function readTheme(): Theme {
  if (typeof document === "undefined") return "light";
  return document.documentElement.getAttribute("data-theme") === "dark" ? "dark" : "light";
}

function applyTheme(theme: Theme) {
  const root = document.documentElement;
  root.setAttribute("data-theme", theme);
  root.style.colorScheme = theme;
  try { localStorage.setItem("sdt-theme", theme); } catch { /* private mode */ }
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", theme === "dark" ? "#121313" : "#FAFAF8");
  window.dispatchEvent(new Event("sdt-theme"));
}

export function ThemeToggle({ lang }: { lang: string }) {
  const [theme, setTheme] = useState<Theme>("light");
  useEffect(() => {
    const sync = () => setTheme(readTheme());
    sync();
    window.addEventListener("sdt-theme", sync);
    return () => window.removeEventListener("sdt-theme", sync);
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
        applyTheme(next);
        setTheme(next);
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
