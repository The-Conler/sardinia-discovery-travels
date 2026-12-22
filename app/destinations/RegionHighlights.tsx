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

export function RegionHighlights({ region, titleId }: { region: string; titleId: string }) {
  const lang = useSiteLang();
  const highlights = useMemo(() => cardsForRegion(region, lang), [region, lang]);
  const groups = useMemo(() => groupsFor(highlights), [highlights]);
  const title = TITLES[region]?.[lang] ?? region;
  const heading = (
    <div className="north-discovery-heading">
      <h1 id={titleId}>{title}</h1>
      <p>{lang === "it" ? "Trova la tua prossima esperienza sull'isola." : "Find your next island experience."}</p>
    </div>
  );
  return <ExperienceBrowser experiences={groups} highlights={highlights} heading={heading} />;
}
