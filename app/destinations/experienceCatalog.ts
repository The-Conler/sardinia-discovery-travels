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

function slug(title: string) {
  return title.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "experience";
}

/** Stable id from the English title at the same index, so a language change keeps the basket item. */
export function cardsForRegion(region: string, lang: Lang): ExperienceCard[] {
  const list = regions[region]?.[lang] ?? [];
  const en = regions[region]?.en ?? list;
  const used = new Set<string>();
  return list.map((card, i) => {
    let id = `${region}--${slug(en[i]?.title || card.title)}`;
    if (used.has(id)) id = `${id}-${i + 1}`;
    used.add(id);
    return { ...card, id };
  });
}

export function regionIds() {
  return Object.keys(regions);
}

export function groupsFor(cards: ExperienceCard[]) {
  const present = new Set(cards.map((card) => card.category));
  return GROUP_ORDER.flatMap((group) => {
    if (present.has(group.en)) return [{ title: group.en }];
    if (present.has(group.it)) return [{ title: group.it }];
    return [];
  });
}
