import { importedCatalogueCards } from "../boat-tours/importedTours";
import { canonicalBoatSlug } from "../boat-tours/importedTours";
import { experienceById } from "../basket/lookup";
import { TOURS } from "../off-road/offRoadData";
import { COOKING, ESCURSIONI, type StyledCard } from "../styled-experiences/data";
import { KAYAK } from "../styled-experiences/kayak";
import { SHEPHERD } from "../styled-experiences/shepherd";
import { WORKSHOP } from "../styled-experiences/workshop";
import { nadirWine } from "../styled-experiences/nadir";
import { slowFood } from "../styled-experiences/slow";
import { cheeseTastings } from "../styled-experiences/cheeseTastings";
import { BLUE_ZONE_EXPERIENCES } from "../blue-zone/experiences";

export type CardFace = {
  photo: string;
  photoPos?: string;
  category: string;
  title: string;
  meta: string[];
};

const STYLED: StyledCard[] = [
  ...ESCURSIONI,
  ...COOKING,
  ...KAYAK,
  ...SHEPHERD,
  ...WORKSHOP,
  nadirWine,
  ...slowFood,
  ...cheeseTastings,
  ...BLUE_ZONE_EXPERIENCES,
];

function boatLabel(type: string, it: boolean) {
  if (type === "Sailboat") return it ? "Barca a vela" : "Sailboat";
  if (type === "Monomaran") return it ? "Monomarano" : "Monomaran";
  if (type === "Motorboat") return it ? "Motoscafo" : "Motorboat";
  if (type === "RIB") return it ? "Gommone" : "RIB";
  return it ? "Catamarano" : "Catamaran";
}

function catalogueTitle(title: string) {
  return title.replace(/\s+(?:from\s+|dall['’]\s*|dalla\s+|dallo\s+|dagli\s+|dalle\s+|dai\s+|dal\s+|da\s+).+$/i, "").trim();
}

function styledFace(card: StyledCard, it: boolean): CardFace {
  const duration = card.duration ?? card.when;
  return {
    photo: card.image,
    category: it ? card.badge.it : card.badge.en,
    title: it ? card.title.it : card.title.en,
    meta: [
      duration ? (it ? duration.it : duration.en) : "",
      card.place ? (it ? card.place.it : card.place.en) : "",
      card.people ? (it ? card.people.it : card.people.en) : "",
    ].filter(Boolean),
  };
}

export function cardFaceFor(id: string, lang: "en" | "it"): CardFace | null {
  const it = lang === "it";
  const tour = TOURS.find((item) => item.id === id);
  if (tour) {
    const distance = tour.facts.find((fact) => fact.icon === "route")?.label || "";
    const people = tour.facts.find((fact) => fact.icon === "users")?.label || "";
    return {
      photo: tour.img,
      photoPos: tour.pos,
      category: it && tour.metaIt ? tour.metaIt : tour.meta,
      title: it && tour.nameIt ? tour.nameIt : tour.name,
      meta: [tour.length, tour.area || distance, people].filter(Boolean),
    };
  }

  const styled = STYLED.find((card) => id === `${card.group}:${card.slug}` || id === `${card.group}--${card.slug}`);
  if (styled) return styledFace(styled, it);

  const slug = id.startsWith("boat--") ? id.slice("boat--".length) : id;
  const canonical = canonicalBoatSlug(slug) || slug;
  const boat = importedCatalogueCards(lang).find((card) => card.id === id || card.href === `/boat-tours/${canonical}` || card.href === `/boat-tours/${slug}`);
  if (boat) {
    const badge = boat.boats[0] || "";
    return {
      photo: boat.image,
      category: badge ? `${boatLabel(badge, it)}${boat.tier ? ` · ${boat.tier}` : ""}` : "",
      title: catalogueTitle(boat.title),
      meta: [boat.duration, boat.departure, boat.capacity].filter(Boolean),
    };
  }

  const item = experienceById(id, lang);
  if (!item) return null;
  const duration = item.body.facts.find((fact) => fact.icon === "clock" || fact.icon === "timer")?.value || "";
  const place = item.body.facts.find((fact) => fact.icon === "pin")?.value || item.location || "";
  const people = item.body.facts.find((fact) => fact.icon === "users")?.value || "";
  return {
    photo: item.image || "",
    category: item.category || "",
    title: item.title,
    meta: [duration, place, people].filter(Boolean),
  };
}
