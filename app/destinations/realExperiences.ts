import type { ExperienceCard, FactRow } from "./north-sardinia/ExperienceBrowser";
import type { SiteLang } from "../siteLang";
import { importedCatalogueCards, importedExperienceCard } from "../boat-tours/importedTours";
import { algheroCatalogueCards, algheroExperienceCard } from "../boat-tours/algheroTours";
import { luuxCatalogueCards, luuxExperienceCard } from "../boat-tours/luuxTours";
import { ESCURSIONI, type Copy, type StyledCard } from "../styled-experiences/data";
import { KAYAK } from "../styled-experiences/kayak";
import { SHEPHERD } from "../styled-experiences/shepherd";
import { WORKSHOP } from "../styled-experiences/workshop";

type Lang = SiteLang;
type RegionId = "north" | "south" | "west" | "east" | "interlands" | "islands";

const LABELS = {
  en: { included: "What's included", excluded: "Not included", itinerary: "Itinerary", options: "Options", notes: "Notes", gallery: "Gallery" },
  it: { included: "Cosa include", excluded: "Non incluso", itinerary: "Itinerario", options: "Opzioni", notes: "Note", gallery: "Galleria" },
};

function say(copy: Copy | undefined, lang: Lang) {
  return copy ? copy[lang] : "";
}

function regionsIn(text: string): RegionId[] {
  const value = text.toLowerCase();
  const found = new Set<RegionId>();
  if (/santa teresa|palau|cannigione|laconia|porto rafael|poltu quatu|stintino|porto torres|porto cervo|costa smeralda|luogosanto|priatu/.test(value)) found.add("north");
  if (/alghero|porto conte|capo caccia/.test(value)) found.add("west");
  if (/olbia|golfo aranci|san teodoro|arbatax|cala gonone|dorgali|oliena|baunei|navarrese|orosei|posada|torpè|torpe|tepilora|biderosa/.test(value)) found.add("east");
  if (/cagliari|sestu|villasimius|pula/.test(value)) found.add("south");
  if (/seulo|tonara|belvì|belvi|nelca|gennargentu|taccu/.test(value)) found.add("interlands");
  if (/maddalena|asinara|spargi|budelli|corsica|tavolara|molara|caprera/.test(value)) found.add("islands");
  return [...found];
}

function blockLines(card: StyledCard, lang: Lang, test: RegExp) {
  const block = card.blocks.find((item) => test.test(item.title.en));
  return block ? block.lines.map((line) => say(line, lang)).filter(Boolean) : [];
}

function styledCategory(card: StyledCard, lang: Lang) {
  const it = lang === "it";
  if (card.slug.includes("cowbell") || card.group === "workshop") return it ? "Artigianato" : "Artisan crafts";
  if (card.group === "cooking-class" || card.group === "food-and-wine") return it ? "Cibo e vino" : "Food & Wine";
  return it ? "Avventura" : "Adventure";
}

export function styledCard(card: StyledCard, lang: Lang): ExperienceCard {
  const it = lang === "it";
  const facts: FactRow[] = [];
  const duration = say(card.duration, lang);
  const people = say(card.people, lang);
  const place = say(card.place, lang);
  const when = say(card.when, lang);
  if (duration) facts.push({ icon: "clock", label: it ? "Durata" : "Duration", value: duration });
  if (when) facts.push({ icon: "calendar", label: it ? "Quando" : "When", value: when });
  if (people) facts.push({ icon: "users", label: it ? "Partecipanti" : "Participants", value: people });
  if (place) facts.push({ icon: "pin", label: it ? "Luogo" : "Meeting point", value: place });
  const bring = blockLines(card, lang, /bring|portare|attrezzatura|abbigliamento/i);
  if (bring.length) facts.push({ icon: "check", label: it ? "Cosa portare" : "What to bring", value: bring.join(". ") });
  return {
    id: `${card.group}--${card.slug}`,
    sourceId: card.slug,
    title: say(card.title, lang),
    category: styledCategory(card, lang),
    image: card.image,
    gallery: card.gallery?.length ? card.gallery : [card.image],
    labels: LABELS[lang],
    body: {
      lead: say(card.text, lang) || null,
      extra: null,
      modeLabel: null,
      mode: null,
      facts,
      included: blockLines(card, lang, /^(what's included|incluso|cosa include|cosa è incluso)$/i),
      notIncluded: blockLines(card, lang, /not included|non include|non incluso|cosa non/i),
      itinerary: blockLines(card, lang, /route|percorso|programme|programma|the trip|l'escursione|l’escursione|the visit|la visita|the ride|the walk|the experience|l'esperienza|l’esperienza|the workshop|il laboratorio/i),
      options: blockLines(card, lang, /on request|su richiesta/i),
      notes: blockLines(card, lang, /good to know|da sapere|note/i),
      other: [],
    },
    variants: [],
  };
}

function boatSlug(href: string) {
  return href.replace(/^.*\/boat-tours\//, "").replace(/\/$/, "");
}

type Placed = { regions: RegionId[]; card: ExperienceCard };

function placed(lang: Lang): Placed[] {
  const boats = [...importedCatalogueCards(lang), ...algheroCatalogueCards(lang), ...luuxCatalogueCards(lang)];
  const seen = new Set<string>();
  const titles = new Map<string, number>();
  const out: Placed[] = [];
  for (const item of boats) {
    if (seen.has(item.id)) continue;
    seen.add(item.id);
    const slug = boatSlug(item.href);
    const card = importedExperienceCard(slug, lang) || algheroExperienceCard(slug, lang) || luuxExperienceCard(slug, lang);
    if (!card) continue;
    const regions = regionsIn([item.departure, item.locations.join(" "), item.title].join(" \n "));
    if (!regions.length) continue;
    const used = titles.get(card.title) || 0;
    titles.set(card.title, used + 1);
    const place = item.departure.split("/")[0]?.trim() || "";
    const title = used > 0 && place && !card.title.toLowerCase().includes(place.toLowerCase()) ? `${card.title} · ${place}` : card.title;
    const detail = card.detail as { meetingAddress?: string; meetingTime?: string; useful?: { label: string; value: string }[] } | null;
    const facts = [...card.body.facts];
    const meeting = [detail?.meetingAddress, detail?.meetingTime].filter(Boolean).join(" ");
    if (meeting && !facts.some((fact) => fact.icon === "pin")) facts.push({ icon: "pin", label: lang === "it" ? "Punto d'incontro" : "Meeting point", value: meeting });
    const languages = detail?.useful?.find((row) => /language|lingue/i.test(row.label))?.value;
    if (languages && !facts.some((fact) => /language|lingue/i.test(fact.label))) facts.push({ icon: "globe", label: lang === "it" ? "Lingue" : "Languages", value: languages });
    out.push({ regions, card: { ...card, id: item.id, title, category: lang === "it" ? "Tour in barca" : "Boat tour", labels: LABELS[lang], body: { ...card.body, facts } } });
  }
  const styled = [...ESCURSIONI, ...KAYAK, ...SHEPHERD, ...WORKSHOP].filter((card) => card.slug !== "trekking" && card.slug !== "shared");
  const styledSeen = new Set<string>();
  for (const card of styled) {
    if (styledSeen.has(card.slug)) continue;
    styledSeen.add(card.slug);
    const regions = regionsIn(`${say(card.place, "en")} ${say(card.title, "en")}`);
    if (!regions.length) continue;
    out.push({ regions, card: styledCard(card, lang) });
  }
  return out;
}

export function realCardsForRegion(region: string, lang: Lang): ExperienceCard[] {
  return placed(lang).filter((item) => item.regions.includes(region as RegionId)).map((item) => item.card);
}
