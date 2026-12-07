"use client";

import { useMemo, type ReactNode } from "react";
import { ExperienceBrowser } from "./north-sardinia/ExperienceBrowser";
import { cardsForRegion, groupsFor } from "./experienceCatalog";
import { useSiteLang } from "../siteLang";

export function RegionHighlights({ region, heading }: { region: string; heading: ReactNode }) {
  const lang = useSiteLang();
  const highlights = useMemo(() => cardsForRegion(region, lang), [region, lang]);
  const groups = useMemo(() => groupsFor(highlights), [highlights]);
  return <ExperienceBrowser experiences={groups} highlights={highlights} heading={heading} />;
}
