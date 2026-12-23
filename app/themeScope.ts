export function sitePath(pathname = typeof window === "undefined" ? "/" : window.location.pathname) {
  return pathname.replace(/^\/sardinia-discovery-travels(?=\/|$)/, "") || "/";
}

export function isBoatToursPath(pathname?: string) {
  const path = pathname ?? (typeof window === "undefined" ? "/" : window.location.pathname);
  return /(^|\/)boat-tours(\/|$)/.test(path);
}

export type ThemeName = "light" | "dark";

export function readStoredTheme(): ThemeName {
  try {
    return localStorage.getItem("sdt-theme") === "dark" ? "dark" : "light";
  } catch {
    return "light";
  }
}

export function applyDocumentTheme(theme: ThemeName, boat: boolean) {
  const root = document.documentElement;
  const next = boat ? theme : "dark";
  root.setAttribute("data-theme", next);
  root.style.colorScheme = next;
  if (boat) root.setAttribute("data-boat-theme", "");
  else root.removeAttribute("data-boat-theme");
  const meta = document.querySelector('meta[name="theme-color"]');
  if (meta) meta.setAttribute("content", next === "dark" ? "#121313" : "#FAFAF8");
}
