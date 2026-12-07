import catalog from "../../data/experiences-public.json";
import type { ExperienceCard } from "./north-sardinia/ExperienceBrowser";
import type { SiteLang } from "../siteLang";

type Lang = SiteLang;
const regions = (catalog as { regions: Record<string, Record<Lang, ExperienceCard[]>> }).regions;

const GROUP_ORDER = [
  { en: "Boat tour", it: "Tour in barca" },
  { en: "Food & Wine", it: "Cibo e vino" },
  { en: "City tour", it: "Tour della città" },
  { en: "Artisan crafts", it: "Artigianato" },
  { en: "Historical sites", it: "Siti storici" },
  { en: "Local events", it: "Eventi locali" },
  { en: "Adventure", it: "Avventura" },
];

export function cardsForRegion(region: string, lang: Lang): ExperienceCard[] {
  return regions[region]?.[lang] ?? [];
}

export function groupsFor(cards: ExperienceCard[]) {
  const present = new Set(cards.map((card) => card.category));
  return GROUP_ORDER.flatMap((group) => {
    if (present.has(group.en)) return [{ title: group.en }];
    if (present.has(group.it)) return [{ title: group.it }];
    return [];
  });
}
