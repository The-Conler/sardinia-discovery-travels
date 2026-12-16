import type { StyledCard } from "./data";

const title = { en: "Cowbell making in Tonara", it: "Campanacci a Tonara" };
const text = {
  en: "In Tonara, spend 1.5 to 2 hours watching part of how Sardinian cowbells are made. You see the handwork behind these bronze bells: the patience, the metal, and the tuning that gives each one its own sound. Shepherds from different parts of Sardinia look for different tones, and the same craft belongs to the island's traditional masks. It is a close look at a workshop tradition carried on for generations.",
  it: "A Tonara, in un'ora e mezza o due ore, si vede una parte di come nascono i campanacci sardi. Si osserva il lavoro manuale dietro queste campane di bronzo: la pazienza, il metallo e l'accordatura che dà a ogni pezzo un suono proprio. I pastori delle diverse zone della Sardegna cercano tonalità diverse, e la stessa arte appartiene alle maschere tradizionali dell'isola. È uno sguardo ravvicinato a una tradizione di bottega portata avanti da generazioni.",
};
const duration = { en: "1.5 to 2 hours", it: "1 ora e mezza o 2 ore" };
const place = { en: "Tonara", it: "Tonara" };
const photos = [
  ...Array.from({ length: 14 }, (_, index) => `/workshop/cowbell/${index + 1}.webp`),
  "/workshop/cowbell/vertical.webp",
];

export function cowbellCard(group: "shepherd-experiences" | "workshop"): StyledCard {
  return {
    group,
    slug: "cowbell-making-tonara",
    title,
    badge: group === "workshop"
      ? { en: "Workshop", it: "Laboratorio" }
      : { en: "Experience", it: "Esperienza" },
    text,
    image: photos[0],
    gallery: photos,
    duration,
    place,
    blocks: [],
  };
}
