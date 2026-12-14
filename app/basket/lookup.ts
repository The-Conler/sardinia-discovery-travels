import type { ExperienceCard } from "../destinations/north-sardinia/ExperienceBrowser";
import { cardsForRegion, regionIds } from "../destinations/experienceCatalog";
import { canonicalBoatSlug, importedExperienceCard } from "../boat-tours/importedTours";
import type { SiteLang } from "../siteLang";

const PAGE: Record<string, string> = {
  north: "/destinations/north-sardinia",
  south: "/destinations/south-sardinia",
  west: "/destinations/west-sardinia",
  east: "/destinations/east-sardinia",
  interlands: "/destinations/interlands",
  islands: "/destinations/islands",
};

export type BasketExperience = ExperienceCard & { region: string; page: string; location: string };

export function experienceById(id: string, lang: SiteLang): BasketExperience | null {
  if (id.startsWith("boat--")) {
    const slug = id.slice("boat--".length);
    const card = importedExperienceCard(canonicalBoatSlug(slug) || slug, lang === "it" ? "it" : "en");
    if (card) {
      const pin = card.body?.facts?.find((fact) => fact.icon === "pin")?.value?.trim() ?? "";
      return { ...card, region: "north", page: `/boat-tours/${card.sourceId}`, location: pin.length > 42 ? "" : pin };
    }
  }
  for (const region of regionIds()) {
    const card = cardsForRegion(region, lang).find((item) => item.id === id);
    if (!card) continue;
    const pin = card.body?.facts?.find((fact) => fact.icon === "pin")?.value?.trim() ?? "";
    return { ...card, region, page: PAGE[region] ?? "", location: pin.length > 42 ? "" : pin };
  }
  return null;
}
