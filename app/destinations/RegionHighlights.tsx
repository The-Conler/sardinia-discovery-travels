"use client";

import { useMemo } from "react";
import { ExperienceBrowser } from "./north-sardinia/ExperienceBrowser";
import { cardsForRegion, groupsFor } from "./experienceCatalog";
import { useSiteLang } from "../siteLang";

const TITLES: Record<string, { en: string; it: string }> = {
  north: { en: "North Sardinia", it: "Nord della Sardegna" },
  south: { en: "South Sardinia", it: "Sud della Sardegna" },
  east: { en: "East Sardinia", it: "Est della Sardegna" },
  west: { en: "West Sardinia", it: "Ovest della Sardegna" },
  interlands: { en: "Interior", it: "Entroterra" },
  islands: { en: "Islands", it: "Isole" },
};

const PLACE: Record<string, { en: string; it: string }> = {
  north: { en: "Gallura and the coast", it: "Gallura e la costa" },
  south: { en: "Cagliari and the south", it: "Cagliari e il sud" },
  east: { en: "Ogliastra and the gulf", it: "Ogliastra e il golfo" },
  west: { en: "Cliffs and open coast", it: "Scogliere e costa aperta" },
  interlands: { en: "Villages inland", it: "Paesi dell'entroterra" },
  islands: { en: "Island crossings", it: "Traversate tra le isole" },
};

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    </svg>
  );
}

export function RegionHighlights({ region, titleId }: { region: string; titleId: string }) {
  const lang = useSiteLang();
  const highlights = useMemo(() => cardsForRegion(region, lang), [region, lang]);
  const groups = useMemo(() => groupsFor(highlights), [highlights]);
  const title = TITLES[region]?.[lang] ?? region;
  const place = PLACE[region]?.[lang] ?? (lang === "it" ? "Sardegna" : "Sardinia");
  const count = highlights.length;
  const heading = (
    <div className="north-discovery-heading dest-hero-copy">
      <p className="dest-hero-badge">{lang === "it" ? "Destinazione" : "Destination"}</p>
      <h1 id={titleId}>{title}</h1>
      <p>{lang === "it" ? "Trova la tua prossima esperienza sull'isola." : "Find your next island experience."}</p>
      <div className="dest-hero-meta">
        <span><PinIcon />{place}</span>
        <span className="dest-hero-rule" aria-hidden="true" />
        <span><SparkIcon />{lang === "it" ? `${count} esperienze` : `${count} experiences`}</span>
      </div>
    </div>
  );
  return <ExperienceBrowser experiences={groups} highlights={highlights} heading={heading} />;
}
