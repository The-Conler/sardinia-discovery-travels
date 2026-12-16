import type { ExperienceCard } from "./north-sardinia/ExperienceBrowser";
import type { SiteLang } from "../siteLang";
import { realCardsForRegion } from "./realExperiences";

type Lang = SiteLang;

const GROUP_ORDER = [
  { en: "Boat tour", it: "Tour in barca" },
  { en: "Food & Wine", it: "Cibo e vino" },
  { en: "City tour", it: "Tour della città" },
  { en: "Artisan crafts", it: "Artigianato" },
  { en: "Historical sites", it: "Siti storici" },
  { en: "Local events", it: "Eventi locali" },
  { en: "Adventure", it: "Avventura" },
];

/** Real partner experiences for this region. Stock catalogue cards are not shown. */
export function cardsForRegion(region: string, lang: Lang): ExperienceCard[] {
  return realCardsForRegion(region, lang);
}

export function regionIds() {
  return ["north", "south", "west", "east", "interlands", "islands"];
}

export function groupsFor(cards: ExperienceCard[]) {
  const present = new Set(cards.map((card) => card.category));
  return GROUP_ORDER.flatMap((group) => {
    if (present.has(group.en)) return [{ title: group.en }];
    if (present.has(group.it)) return [{ title: group.it }];
    return [];
  });
}
