"use client";

import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";

/** Italian and English are translated. Dutch is a real choice; pages without Dutch copy stay in English. */
export type SiteLang = "it" | "en" | "nl";

export const SITE_LANG_KEY = "sdt-site-lang";
export const SITE_LANG_EVENT = "sdt-lang";

const IT_TITLES: Record<string, string> = {
  "/": "Sardinia Discovery Travels",
  "/about": "Chi siamo | Sardinia Discovery Travels",
  "/boat-tours": "Tour in barca | Sardinia Discovery Travels",
  "/escursioni": "Adventure | Sardinia Discovery Travels",
  "/cooking-class": "Corso di cucina | Sardinia Discovery Travels",
  "/kayak": "Kayak | Sardinia Discovery Travels",
  "/off-road": "Fuoristrada | Sardinia Discovery Travels",
  "/hotels": "Hotel | Sardinia Discovery Travels",
  "/private-transfers": "Transfer privati | Sardinia Discovery Travels",
  "/rent-a-car": "Noleggio | Sardinia Discovery Travels",
  "/workshop": "Laboratorio | Sardinia Discovery Travels",
  "/shepherd-experiences": "Esperienze del pastore | Sardinia Discovery Travels",
  "/blue-zone": "La Blue Zone | Sardinia Discovery Travels",
  "/food-and-wine": "Cibo e vino | Sardinia Discovery Travels",
  "/contact": "Contatti | Sardinia Discovery Travels",
  "/contatti": "Contatti | Sardinia Discovery Travels",
  "/plan-your-trip": "Pianifica il viaggio | Sardinia Discovery Travels",
  "/pianifica-il-viaggio": "Pianifica il viaggio | Sardinia Discovery Travels",
  "/events": "Top Eventi | Sardinia Discovery Travels",
  "/about-sardinia": "Scopri la Sardegna | Sardinia Discovery Travels",
  "/pacchetti": "Pacchetti | Sardinia Discovery Travels",
  "/packages/longevity-in-sardinia": "Longevità in Sardegna: Esperienza nella Blue Zone in Ogliastra | Sardinia Discovery Travels",
  "/pacchetti/longevity-in-sardinia": "Longevità in Sardegna: Esperienza nella Blue Zone in Ogliastra | Sardinia Discovery Travels",
  "/termini-partner": "Termini e condizioni per i partner | Sardinia Discovery Travels",
};

const englishTitles = new Map<string, string>();

export function isSiteLang(code: string | null | undefined): code is SiteLang {
  return code === "it" || code === "en" || code === "nl";
}

export function pagePath() {
  if (typeof window === "undefined") return "/";
  const path = window.location.pathname.replace(/^\/sardinia-discovery-travels(?=\/|$)/, "") || "/";
  return path.length > 1 ? path.replace(/\/$/, "") : path;
}

function barePath(path: string) {
  const stripped = path.replace(/^\/sardinia-discovery-travels(?=\/|$)/, "") || "/";
  return stripped.length > 1 ? stripped.replace(/\/$/, "") : stripped;
}

function routeLang(path = pagePath()): SiteLang | null {
  const bare = barePath(path);
  const section = bare.split("/").filter(Boolean)[0] ?? "";
  if (section === "pacchetti" || section === "pianifica-il-viaggio" || section === "contatti" || bare.endsWith("termini-partner")) return "it";
  if (section === "packages") return "en";
  return null;
}

export function readSiteLang(): SiteLang {
  if (typeof window === "undefined") return "en";
  const q = new URLSearchParams(window.location.search).get("lang");
  if (isSiteLang(q)) return q;
  const forced = routeLang();
  if (forced) return forced;
  try {
    const saved = window.localStorage.getItem(SITE_LANG_KEY);
    if (isSiteLang(saved)) return saved;
  } catch { /* private mode */ }
  return "en";
}

export function writeSiteLang(code: string) {
  const lang: SiteLang = isSiteLang(code) ? code : "en";
  try { window.localStorage.setItem(SITE_LANG_KEY, lang); } catch { /* ignore */ }
  const url = new URL(window.location.href);
  if (url.searchParams.has("lang") || lang !== "en") url.searchParams.set("lang", lang);
  if (url.searchParams.get("lang") === lang) window.history.replaceState(window.history.state, "", url);
  applyDocumentLang(lang);
  window.dispatchEvent(new CustomEvent(SITE_LANG_EVENT, { detail: lang }));
}

export function applyDocumentLang(lang: SiteLang = readSiteLang()) {
  if (typeof document === "undefined") return;
  document.documentElement.lang = lang;
  const path = pagePath();
  const raw = window.location.pathname.replace(/\/$/, "") || "/";
  const bare = barePath(path);
  const italian = IT_TITLES[bare] || IT_TITLES[path] || IT_TITLES[raw] || IT_TITLES["/sardinia-discovery-travels" + bare];
  if (!englishTitles.has(path) && lang !== "it") englishTitles.set(path, document.title);
  if (lang === "it" && italian) {
    if (!englishTitles.has(path)) englishTitles.set(path, document.title);
    document.title = italian;
    return;
  }
  const english = englishTitles.get(path);
  if (english && document.title !== english) document.title = english;
}

/** Stored choice, including Dutch. Page copy uses English when Dutch text does not exist. */
export function useStoredLang(): SiteLang {
  const pathname = usePathname();
  const [lang, setLang] = useState<SiteLang>("en");
  useEffect(() => {
    const apply = () => setLang(readSiteLang());
    apply();
    window.addEventListener(SITE_LANG_EVENT, apply);
    return () => window.removeEventListener(SITE_LANG_EVENT, apply);
  }, []);
  useEffect(() => {
    applyDocumentLang(lang);
  }, [lang, pathname]);
  return lang;
}

export function useSiteLang(): "en" | "it" {
  const stored = useStoredLang();
  return stored === "it" ? "it" : "en";
}
