import index from "../../data/boat-tours-index.json";
import records from "../../data/boat-tours-import.json";
import type { ExperienceCard } from "../destinations/north-sardinia/ExperienceBrowser";
import { ALGHERO_SLUGS, algheroCatalogueCards, algheroExperienceCard } from "./algheroTours";
import { LUUX_SLUGS, luuxCatalogueCards, luuxExperienceCard } from "./luuxTours";
import { PARTNER_SLUGS, partnerCatalogueCards, partnerExperienceCard } from "./partnerTours";

type Lang = "en" | "it";
type Photo = {
  srcset?: string | null;
  largestWebp?: string | null;
  sourceUrl?: string | null;
};
type PriceRow = { period?: string; prices?: string };
type Tour = {
  slug: string;
  sourceUrl: string;
  title: string;
  cardSummary?: { summary?: string | null; categoryLabel?: string | null } | null;
  categories?: string[] | null;
  coordinates?: { lat?: number | null; lng?: number | null } | null;
  descriptionText?: string | null;
  programSections?: Record<string, string> | null;
  inclusions?: string[] | null;
  exclusions?: string[] | null;
  recommendedFor?: string[] | null;
  whatToBring?: string[] | null;
  meetingPoint?: string | null;
  seasonalPriceList?: PriceRow[] | null;
  details?: Record<string, string | null> | null;
  duration?: string | null;
  departurePoint?: string | null;
  meetingTime?: string | null;
  languages?: string | null;
  bookingBoxPrices?: string[] | null;
  reviews?: string | null;
  english?: {
    title?: string | null;
    metaDescription?: string | null;
    bookingBoxPrices?: string[] | null;
    details?: Record<string, string | null> | null;
    otherSections?: Record<string, string> | null;
    reviews?: string | null;
  } | null;
  photos?: Photo[] | null;
  minParticipants?: number | null;
  maxParticipants?: number | null;
};

const batch = (index as { slug: string }[]).slice(0, 23).map((row) => {
  const tour = (records as Tour[]).find((item) => item.slug === row.slug);
  if (!tour) throw new Error(`Missing boat tour record ${row.slug}`);
  return tour;
});

const SPORT_3 = "la-maddalena-catamarano-sport-da-la-maddalena-palau";
const SPORT_2 = "escursione-giornaliera-catamarano-arcipelago-la-maddalena--imbarco-cannigione--porto-cervo-";
export const MERGED_PALAU_SLUG = "standard-catamaran-tour-from-palau";
const SPORT_5 = "tour-catamarano-arcipelago-la-maddalena";
const SPORT_4 = "arcipelago-la-maddalena-catamarano-sport4";
export const MERGED_CATAMARAN_SLUG = "standard-catamaran-day-tour-la-maddalena";
const CANNIGIONE_CAT = "escursione-giornaliera-catamarano-arcipelago-di-la-maddalena--cannigione-";
const LACONIA_STANDARD = "escursione-giornaliera-catamarano-arcipelago-la-maddalena-palau-porto-cervo";
export const MERGED_CANNIGIONE_SLUG = "la-maddalena-archipelago-standard-catamaran-tour";
const MERGED_FROM: Record<string, string> = {
  [SPORT_3]: MERGED_PALAU_SLUG,
  [SPORT_2]: MERGED_PALAU_SLUG,
  [MERGED_PALAU_SLUG]: MERGED_CATAMARAN_SLUG,
  [SPORT_5]: MERGED_CATAMARAN_SLUG,
  [SPORT_4]: MERGED_CATAMARAN_SLUG,
  "boat-la-maddalena": MERGED_CATAMARAN_SLUG,
  [CANNIGIONE_CAT]: MERGED_CANNIGIONE_SLUG,
  [LACONIA_STANDARD]: MERGED_CANNIGIONE_SLUG,
};

export function canonicalBoatSlug(slug: string) {
  let next = MERGED_FROM[slug] || "";
  const seen = new Set<string>();
  while (next && MERGED_FROM[next] && !seen.has(next)) {
    seen.add(next);
    next = MERGED_FROM[next];
  }
  return next;
}

export function importedBoatSlugs() {
  return [...batch.map((tour) => tour.slug), MERGED_CATAMARAN_SLUG, MERGED_PALAU_SLUG, MERGED_CANNIGIONE_SLUG, ...ALGHERO_SLUGS, ...LUUX_SLUGS, ...PARTNER_SLUGS];
}

function clean(value: string | null | undefined) {
  return (value || "").replace(/\u00a0/g, " ").trim();
}

function numbered(value: string) {
  return /^\d+$/.test(value) ? Number(value) : null;
}

function bullets(text: string) {
  return text.split("\n").map((line) => line.trim()).filter((line) => /^[-•]/.test(line)).map((line) => line.replace(/^[-•]\s*/, "").trim()).filter(Boolean);
}

function proseAfterBullets(text: string) {
  return text.split("\n").filter((line) => line.trim() && !/^[-•]/.test(line.trim())).join("\n").replace(/\n{3,}/g, "\n\n").trim();
}

function englishBlocks(text: string) {
  const parts = (`\n${text}`).split(/\n(?=Itinerary\n|Aperitif & Lunch\n|On Board Experience\n|Boat Specifications\n)/);
  const out: Record<string, string> = {};
  for (const part of parts) {
    const match = part.match(/^(Itinerary|Aperitif & Lunch|On Board Experience|Boat Specifications)\s*\n([\s\S]*)$/);
    if (match) out[match[1]] = match[2].trim();
  }
  return out;
}

function notIncluded(text: string) {
  const items = bullets(text);
  const extra = text.split("\n").map((line) => line.trim()).filter((line) => line && !/^[-•]/.test(line) && !/^(mandatory extras:?|fuel not included:?|it does not include)$/i.test(line));
  return [...extra, ...items];
}

function portsFrom(itinerary: string, lang: Lang) {
  const found: string[] = [];
  for (const line of bullets(itinerary)) {
    const match = lang === "it"
      ? (line.match(/^Partenza\s+da(?:ll[’']Isola\s+di)?\s+(.+?)\s+alle(?:\s+ore)?\b/i)
        || line.match(/^Partenza\s+dal\s+(.+?)\s+alle(?:\s+ore)?\b/i)
        || line.match(/^Partenza\s+dal\s+(.+?)\s+ore\b/i)
        || line.match(/^Partenza\s+da\s+(.+?)\s+ore\b/i)
        || line.match(/^Imbarco\s+da\s+(.+?)\s+alle(?:\s+ore)?\b/i))
      : line.match(/^Departure from\s+(.+?)\s+at\s+/i);
    if (!match) continue;
    const raw = match[1].trim().replace(/[\s,–—-]+$/u, "").replace(/^the\s+/i, "");
    const name = /^(?:la\s+)?maddalena$/i.test(raw) || /^isola di la maddalena$/i.test(raw) ? "La Maddalena" : raw;
    if (!found.includes(name)) found.push(name);
  }
  if (!found.length) {
    const first = bullets(itinerary)[0];
    if (first) found.push(first);
  }
  return found;
}

function splitLunch(text: string) {
  const parts = clean(text).split(/\n\s*\n/).map((part) => part.trim()).filter(Boolean);
  const meal = parts[0] || "";
  const rest = parts.slice(1).join("\n\n").trim();
  const diet = /men[uù]|intolleran|packed lunch|dietary/i.test(rest) ? rest : "";
  return { meal: diet ? meal : [meal, rest].filter(Boolean).join("\n\n"), diet };
}

function splitBoat(text: string) {
  const source = clean(text);
  const at = source.search(/SPORT,\s*COMFORT/i);
  return {
    specs: (at >= 0 ? source.slice(0, at) : source).trim(),
    more: at >= 0 ? source.slice(at).trim() : "",
  };
}

function specTiles(specs: string, lang: Lang) {
  const tiles: { label: string }[] = [];
  const length = specs.match(/(?:Lunghezza|Length):\s*([\d.,]+)\s*m/i);
  const cabins = specs.match(/(\d+)\s*(?:cabine|cabins)/i);
  if (length) tiles.push({ label: lang === "it" ? `${length[1]} metri` : `${length[1]} metres` });
  if (cabins) tiles.push({ label: lang === "it" ? `${cabins[1]} cabine` : `${cabins[1]} cabins` });
  if (/doccia esterna|outdoor shower/i.test(specs)) tiles.push({ label: lang === "it" ? "Doccia esterna" : "Outdoor shower" });
  return tiles;
}

type BoatFilter = "Catamaran" | "Sailboat" | "Monomaran" | "RIB" | "Motorboat";

function boatKind(tour: Tour, lang: Lang): { word: string; filter: BoatFilter } {
  const label = `${tour.categories?.[0] || ""} ${tour.cardSummary?.categoryLabel || ""} ${tour.title} ${tour.english?.title || ""}`.toLowerCase();
  if (/gommone|\brib\b/.test(label)) return { word: lang === "it" ? "Gommone" : "RIB", filter: "RIB" };
  if (/motore|motor/.test(label)) return { word: lang === "it" ? "Barca a motore" : "Motorboat", filter: "Motorboat" };
  if (/monomaran/.test(label)) return { word: lang === "it" ? "Monomarano" : "Monomaran", filter: "Monomaran" };
  if (/vela|sail/.test(label)) return { word: lang === "it" ? "Barca a vela" : "Sailboat", filter: "Sailboat" };
  return { word: lang === "it" ? "Catamarano" : "Catamaran", filter: "Catamaran" };
}

function collectionOf(specs: string) {
  const head = specs.split("\n").map((line) => line.trim()).find(Boolean) || "";
  if (/premium/i.test(head)) return "Premium";
  if (/luxury/i.test(head)) return "Luxury";
  if (/comfort/i.test(head)) return "Comfort";
  if (/sport/i.test(head)) return "Sport";
  return "";
}

function iconFor(label: string) {
  const text = label.toLowerCase();
  if (/park|parco/.test(text)) return "trees";
  if (/skipper/.test(text)) return "ship-wheel";
  if (/fuel|carburante/.test(text)) return "fuel";
  if (/tender|dinghy/.test(text)) return "boat";
  if (/aperitif|aperitivo|lunch|pranzo/.test(text)) return "utensils";
  if (/coffee|caff/.test(text)) return "coffee";
  if (/water|acqua|wine|vino|beer|birra/.test(text)) return "wine";
  if (/insurance|assicurazione/.test(text)) return "shield";
  if (/snorkel/.test(text)) return "fish";
  if (/catamaran|catamarano|excursion|escursione/.test(text)) return "catamaran";
  return "anchor";
}

function amount(blob: string, pattern: RegExp) {
  const match = blob.match(pattern);
  return match ? Number(match[1]) : null;
}

function ratesFrom(text: string, lang: Lang) {
  const flat = text.replace(/\s+/g, " ").trim();
  const rows: { key: string; period: string; start: string; end: string; adult: number | null; reduced: number | null; child: number | null; private: number | null }[] = [];
  const re = /(?:dal|from)\s+(\d{2})\/(\d{2})\s+(?:al|to)\s+(\d{2})\/(\d{2})\s+(.*?)(?=(?:dal|from)\s+\d{2}\/|$)/gi;
  for (const match of flat.matchAll(re)) {
    const blob = match[5] || "";
    const day = match[1];
    const month = match[2];
    const endDay = match[3];
    const endMonth = match[4];
    rows.push({
      key: `${month}-${day}-${endMonth}-${endDay}`,
      period: lang === "it" ? `dal ${day}/${month} al ${endDay}/${endMonth}` : `from ${day}/${month} to ${endDay}/${endMonth}`,
      start: `${month}-${day}`,
      end: `${endMonth}-${endDay}`,
      adult: amount(blob, /(?:Intero|Full price):\s*([\d.]+)/i),
      reduced: amount(blob, /(?:Ridotto|Reduced price):\s*([\d.]+)/i),
      child: amount(blob, /(?:Bambini|Children):\s*([\d.]+)/i),
      private: amount(blob, /(?:Esclusiva|Exclusive reservation):\s*([\d.]+)/i),
    });
  }
  return rows;
}

function boatSection(sections: Record<string, string> | null | undefined) {
  const source = sections || {};
  const named = clean(source.Imbarcazione);
  if (named) return named;
  const key = Object.keys(source).find((item) => /imbarc|della barca|boat/i.test(item));
  return key ? clean(source[key]) : "";
}

const TOUR_TITLES: Record<string, Record<Lang, string>> = {
  "corsica-catamarano-tour-da-santa-teresa-gallura": { en: "Private Catamaran Tour to South Corsica", it: "Tour privato in catamarano in Corsica del Sud" },
  "la-maddalena-catamarano-santa-teresa-gallura": { en: "La Maddalena Catamaran Tour", it: "Tour in catamarano a La Maddalena" },
  "arcipelago-la-maddalena-catamarano-luxury-cannigione": { en: "La Maddalena Archipelago Luxury Catamaran Tour", it: "Tour in catamarano Luxury nell'Arcipelago di La Maddalena" },
  "arcipelago-la-maddalena-catamarano-luxury-da-porto-cervo-": { en: "Luxury Catamaran Tour from Porto Cervo", it: "Tour in catamarano Luxury da Porto Cervo" },
  "escursione-giornaliera-catamarano-arcipelago-di-la-maddalena--cannigione-": { en: "La Maddalena Catamaran Tour from Cannigione", it: "Tour in catamarano a La Maddalena da Cannigione" },
  "catamarano-luxury-olbia-tavolara-delfini": { en: "Tavolara Luxury Catamaran Tour", it: "Tour in catamarano Luxury a Tavolara" },
  "escursione-giornaliera-catamarano-arcipelago-la-maddalena-porto-rafael-palau-": { en: "La Maddalena Archipelago Luxury Catamaran Tour", it: "Tour in catamarano Luxury nell'Arcipelago di La Maddalena" },
  "escursione-giornaliera-catamarano-arcipelago-la-maddalena-palau-": { en: "Luxury Catamaran Tour from Palau", it: "Tour in catamarano Luxury da Palau" },
  "escursione-giornaliera-catamarano-arcipelago-la-maddalena-palau-porto-cervo": { en: "La Maddalena Archipelago Standard Catamaran Tour", it: "Tour in catamarano Standard nell'Arcipelago di La Maddalena" },
  "catamarano-la-maddalena-da-cannigione": { en: "La Maddalena Archipelago Comfort Catamaran Tour", it: "Tour in catamarano Comfort nell'Arcipelago di La Maddalena" },
  "la-maddalena-catamarano-sport-da-la-maddalena-palau": { en: "Standard Catamaran Tour from Palau", it: "Tour in catamarano Standard da Palau" },
  "escursione-giornaliera-catamarano-arcipelago-la-maddalena--imbarco-cannigione--porto-cervo-": { en: "Standard Catamaran Tour from Palau", it: "Tour in catamarano Standard da Palau" },
  "tour-vela-arcipelago-la-maddalena-da-palau": { en: "Maddalena Archipelago Monomaran Tour", it: "Tour in monomarano nell'Arcipelago di La Maddalena" },
  "escursione-barca-a-vela-olbia-san-teodoro-tavolara-molara-puntaldia-dolphin-watch": { en: "Tavolara & Molara Sailing Tour", it: "Tour in barca a vela a Tavolara e Molara" },
  "escursione-giornaliera-golfo-aranci--olbia-tavolara-molara-alla-ricerca-dei-delfini-": { en: "Tavolara Sailing Tour", it: "Tour in barca a vela a Tavolara" },
  "escursione-giornaliera-barca-a-vela--arcipelago-la-maddalena--imbarco-la-maddalena---palau-": { en: "La Maddalena Monomaran Tour", it: "Tour in monomarano a La Maddalena" },
  "tour-vela-arcipelago-la-maddalena-da-cannigione": { en: "La Maddalena Archipelago Sailing Tour", it: "Tour in barca a vela nell'Arcipelago di La Maddalena" },
  "escursione-giornaliera-barca-vela-corsica-teresa-gallura": { en: "Private Sailing Tour to South Corsica", it: "Tour privato in barca a vela in Corsica del Sud" },
  "maddalena-arcipelago-escursione-barca-vela-palau": { en: "Maddalena Archipelago Sailing Tour", it: "Tour in barca a vela nell'Arcipelago di La Maddalena" },
  "vela-la-maddalena-santa-teresa": { en: "La Maddalena Sailing Tour", it: "Tour in barca a vela a La Maddalena" },
  "tour-gommone-arcipelago-la-maddalena-palau": { en: "Maddalena Archipelago RIB Tour", it: "Tour in gommone nell'Arcipelago di La Maddalena" },
};

function copyOf(tour: Tour, lang: Lang) {
  const en = tour.english?.otherSections || {};
  const blocks = lang === "en" ? englishBlocks(en["Complete program"] || "") : {};
  const itinerary = lang === "it" ? clean(tour.programSections?.Itinerario) : clean(blocks.Itinerary);
  const lunch = lang === "it" ? clean(tour.programSections?.["Aperitivo e Pranzo"]) : clean(blocks["Aperitif & Lunch"]);
  const boat = lang === "it" ? boatSection(tour.programSections) : clean(blocks["Boat Specifications"]);
  const details = (lang === "it" ? tour.details : tour.english?.details) || {};
  const detail = (key: string) => clean(details[key]);
  const priceLines = (lang === "it" ? tour.bookingBoxPrices : tour.english?.bookingBoxPrices) || [];
  const priceText = lang === "it"
    ? (tour.seasonalPriceList || []).map((row) => `${row.period || ""} ${row.prices || ""}`).join("\n")
    : (en["Price list"] || "");
  return {
    title: TOUR_TITLES[tour.slug]?.[lang] || (lang === "it" ? tour.title : clean(tour.english?.title) || tour.title),
    lead: lang === "it" ? clean(tour.cardSummary?.summary) : clean(tour.english?.metaDescription) || clean(tour.cardSummary?.summary),
    description: [
      lang === "it" ? clean(tour.descriptionText) : clean(en["What we will do"]),
      lang === "it" ? clean(tour.programSections?.["Esperienza a bordo"]) : clean(blocks["On Board Experience"]),
    ].filter(Boolean).join("\n\n"),
    itinerary,
    ports: portsFrom(itinerary, lang),
    lunch: splitLunch(lunch),
    boat: splitBoat(boat),
    inclusions: lang === "it" ? (tour.inclusions || []).filter(Boolean) : bullets(en["What's included"] || ""),
    exclusions: lang === "it" ? (tour.exclusions || []).filter(Boolean) : notIncluded(en["What's not included"] || ""),
    bring: lang === "it" ? (tour.whatToBring || []).filter(Boolean) : bullets(en["What to bring"] || ""),
    recommended: lang === "it" ? (tour.recommendedFor || []).filter(Boolean) : bullets(en["Recommended to"] || ""),
    meeting: clean(lang === "it" ? (tour.meetingPoint || detail("Luogo di ritrovo")) : (en["Meeting point"] || detail("Meeting point") || tour.meetingPoint)),
    languages: detail("Lingue") || detail("Languages") || (lang === "it" ? clean(tour.languages) : ""),
    duration: detail("Durata (ore)") || detail("Duration (hours)") || clean(tour.duration),
    season: detail("Quando") || detail("When"),
    difficulty: detail("Difficoltà") || detail("Difficulty"),
    pets: detail("Animali") || detail("Pets"),
    reductions: detail("Riduzioni") || detail("Reductions"),
    minimumAge: detail("Età minima") || detail("Minimum age"),
    maximumAge: detail("Età massima") || detail("Maximum age"),
    meetingTime: detail("Orario di ritrovo") || detail("Meeting time") || clean(tour.meetingTime),
    min: numbered(detail("Min Partecipanti") || detail("Min Participants")),
    max: numbered(detail("Max Partecipanti") || detail("Max Participants")),
    priceLines: priceLines.map(clean).filter(Boolean),
    rates: ratesFrom(priceText, lang),
    reviews: lang === "it" ? clean(tour.reviews) : clean(tour.english?.reviews) || clean(en.Reviews),
  };
}

const GOLFO_ARANCI = "escursione-giornaliera-golfo-aranci--olbia-tavolara-molara-alla-ricerca-dei-delfini-";
const PORTO_RAFAEL = "escursione-giornaliera-catamarano-arcipelago-la-maddalena-porto-rafael-palau-";
const PALAU_MONOMARAN = "tour-vela-arcipelago-la-maddalena-da-palau";

function isDolphinPhoto(photo: Photo) {
  return /avvistamento-delfini/i.test(photo.sourceUrl || "");
}

function shotsOf(tour: Tour, title: string) {
  return (tour.photos || []).flatMap((photo) => {
    const src = photo.largestWebp || "";
    if (!src || (tour.slug === GOLFO_ARANCI && isDolphinPhoto(photo))) return [];
    if (tour.slug === "catamarano-luxury-olbia-tavolara-delfini" && /\/03-/.test(src)) return [];
    return [{ src, srcSet: photo.srcset || undefined, alt: title, stock: false }];
  });
}

function tourCard(slug: string, lang: Lang): ExperienceCard | null {
  const tour = batch.find((item) => item.slug === slug);
  if (!tour) return null;
  const copy = copyOf(tour, lang);
  const collection = collectionOf(copy.boat.specs);
  const boatWord = boatKind(tour, lang).word;
  const min = copy.min ?? tour.minParticipants;
  const max = copy.max ?? tour.maxParticipants;
  const participants = min != null && max != null ? `${min}–${max}` : min != null ? String(min) : max != null ? String(max) : "";
  const fullPrice = copy.priceLines.find((line) => /^(Intero|Full price)\b/i.test(line));
  const exclusiveLine = copy.priceLines.find((line) => /^(Esclusiva|Exclusive)\b/i.test(line));
  const shown = fullPrice || exclusiveLine || "";
  const fromMatch = shown.match(/([\d.]+)\s*€/);
  const coords = tour.coordinates;
  const meetingQuery = coords?.lat != null && coords?.lng != null ? `${coords.lat},${coords.lng}` : copy.meeting;
  const shots = shotsOf(tour, copy.title);
  const useful = [
    copy.difficulty ? { label: lang === "it" ? "Difficoltà" : "Difficulty", value: copy.difficulty } : null,
    copy.season ? { label: lang === "it" ? "Stagione" : "Season", value: copy.season } : null,
    participants ? { label: lang === "it" ? "Partecipanti" : "Participants", value: participants } : null,
    copy.reductions ? { label: lang === "it" ? "Riduzioni" : "Reductions", value: copy.reductions } : null,
    copy.minimumAge ? { label: "Età minima", value: copy.minimumAge } : null,
    copy.maximumAge ? { label: "Età massima", value: copy.maximumAge } : null,
    copy.pets ? { label: lang === "it" ? "Animali" : "Pets", value: copy.pets } : null,
    copy.recommended.length ? { label: lang === "it" ? "Consigliato" : "Recommended", value: copy.recommended.join(", ") } : null,
    copy.languages ? { label: lang === "it" ? "Lingue" : "Languages", value: copy.languages } : null,
  ].filter((row): row is { label: string; value: string } => !!row);
  const card: ExperienceCard = {
    id: `boat--${tour.slug}`,
    sourceId: tour.slug,
    title: copy.title,
    category: lang === "it" ? "Tour in barca" : "Boat tour",
    image: shots[0]?.src || null,
    gallery: shots.map((shot) => shot.src),
    labels: {
      included: lang === "it" ? "Include" : "Included",
      excluded: lang === "it" ? "Non include" : "Not included",
      itinerary: lang === "it" ? "Itinerario" : "Itinerary",
      options: lang === "it" ? "Opzioni" : "Options",
      notes: lang === "it" ? "Note" : "Notes",
      gallery: lang === "it" ? "Galleria" : "Gallery",
    },
    variants: [],
    body: {
      lead: copy.lead || null,
      extra: null,
      modeLabel: null,
      mode: null,
      facts: [
        copy.duration ? { icon: "timer" as const, label: lang === "it" ? "Durata" : "Duration", value: copy.duration } : null,
        participants ? { icon: "users" as const, label: lang === "it" ? "Partecipanti" : "Participants", value: participants } : null,
        { icon: "check" as const, label: lang === "it" ? "Tipo di barca" : "Boat type", value: boatWord },
        copy.ports.length ? { icon: "pin" as const, label: lang === "it" ? "Porti" : "Ports", value: copy.ports.join(", ") } : null,
      ].filter((row): row is { icon: "timer" | "users" | "check" | "pin"; label: string; value: string } => !!row),
      included: copy.inclusions,
      notIncluded: copy.exclusions,
      itinerary: bullets(copy.itinerary),
      options: [],
      notes: [],
      other: [],
    },
    detail: {
      sourceUrl: tour.sourceUrl,
      badge: collection ? `${boatWord} · ${collection}` : boatWord,
      title: copy.title,
      duration: copy.duration,
      participants,
      departure: copy.ports.join(" / ") || tour.departurePoint || "",
      season: copy.season,
      fromPrice: fromMatch ? Number(fromMatch[1]) : undefined,
      priceBasis: fullPrice ? "person" : "exclusive",
      priceLine: fullPrice ? "" : shown,
      departures: copy.ports,
      gallery: shots,
      intro: copy.description,
      dayTitle: lang === "it" ? "Itinerario" : "Itinerary",
      programme: bullets(copy.itinerary).map((title) => ({ title })),
      programmeNote: proseAfterBullets(copy.itinerary),
      tasteText: copy.lunch.meal,
      tasteDiet: copy.lunch.diet,
      tasteMore: copy.lunch.meal,
      includedLong: copy.inclusions.join(", "),
      inclusions: copy.inclusions.map((label) => ({ icon: iconFor(label), label })),
      excludedLong: copy.exclusions.join(" · "),
      boatName: collection,
      boatText: copy.boat.specs,
      boatMore: copy.boat.more,
      boatSpecs: specTiles(copy.boat.specs, lang),
      bring: copy.bring.join("\n"),
      meetingAddress: copy.meeting,
      meetingTime: copy.meetingTime ? (lang === "it" ? `Orario di ritrovo: ${copy.meetingTime}` : `Meeting time: ${copy.meetingTime}`) : "",
      meetingQuery,
      useful,
      rates: copy.rates,
      rateNote: copy.priceLines.join("\n"),
      reviewsEmpty: copy.reviews,
      confirmNote: lang === "it"
        ? "I prezzi finali e la disponibilità devono essere confermati dall'operatore."
        : "Final prices and availability must be confirmed by the operator.",
    },
  };
  if (tour.slug === PORTO_RAFAEL) {
    const note = lang === "it" ? "Porto Rafael, a 10 minuti da Palau" : "Porto Rafael, 10 minutes from Palau";
    card.detail = { ...(card.detail as object), departure: note, departures: [note] };
  }
  return card;
}

type GalleryShot = { src: string; srcSet?: string; alt: string; stock?: boolean };
type BoatChoice = {
  subtitle?: string;
  id: string;
  label: string;
  rates?: { key: string; period: string; start?: string; end?: string; adult: number | null; reduced: number | null; child: number | null; private: number | null }[];
  rateNote?: string;
  fromPrice?: number;
  priceLine?: string;
  programme?: { title?: string }[];
  programmeNote?: string;
  boatText?: string;
  boatSpecs?: { label?: string }[];
  boatMore?: string;
  intro?: string;
  tasteText?: string;
  tasteMore?: string;
};

function choiceFrom(card: ExperienceCard, label: string): BoatChoice {
  // Keep the full original detail, including meeting, inclusions and price basis.
  return { ...(card.detail as BoatChoice), id: card.sourceId || card.id, label, subtitle: card.body.lead || undefined };
}

function mergedPalauCard(lang: Lang): ExperienceCard | null {
  const primary = tourCard(SPORT_3, lang);
  const other = tourCard(SPORT_2, lang);
  if (!primary || !other) return null;
  const primaryDetail = primary.detail as BoatChoice & { gallery?: GalleryShot[] };
  const otherDetail = other.detail as BoatChoice & { gallery?: GalleryShot[] };
  const title = lang === "it"
    ? "Tour in catamarano Standard da Palau"
    : "Standard Catamaran Tour from Palau";
  const seen = new Set<string>();
  const gallery = [...(primaryDetail.gallery || []), ...(otherDetail.gallery || [])].flatMap((shot) => {
    if (!shot.src || seen.has(shot.src)) return [];
    seen.add(shot.src);
    return [{ ...shot, alt: title }];
  });
  return {
    ...primary,
    id: `boat--${MERGED_PALAU_SLUG}`,
    sourceId: MERGED_PALAU_SLUG,
    title,
    image: gallery[0]?.src || primary.image,
    gallery: gallery.map((shot) => shot.src),
    detail: {
      ...primaryDetail,
      title,
      badge: `${lang === "it" ? "Catamarano" : "Catamaran"} · Standard`,
      boatName: "Standard",
      gallery,
      choices: [choiceFrom(primary, "Sport 3"), choiceFrom(other, "Sport 2")],
    },
  };
}

function mergedCatamaranCard(lang: Lang): ExperienceCard | null {
  const primary = tourCard(SPORT_5, lang);
  const other = tourCard(SPORT_4, lang);
  const palau = mergedPalauCard(lang);
  if (!primary || !other || !palau) return null;
  const primaryDetail = (primary.detail || {}) as BoatChoice & { gallery?: GalleryShot[]; badge?: string; title?: string; boatName?: string };
  const otherDetail = (other.detail || {}) as { gallery?: GalleryShot[] };
  const palauDetail = (palau.detail || {}) as { gallery?: GalleryShot[]; choices?: BoatChoice[] };
  const seen = new Set<string>();
  const title = lang === "it"
    ? "Tour in catamarano Standard nell'Arcipelago di La Maddalena"
    : "Maddalena Archipelago Catamaran Standard Tour";
  const gallery = [...(primaryDetail.gallery || []), ...(otherDetail.gallery || []), ...(palauDetail.gallery || [])].flatMap((shot) => {
    if (!shot.src || seen.has(shot.src)) return [];
    seen.add(shot.src);
    return [{ ...shot, alt: title }];
  });
  const boatWord = lang === "it" ? "Catamarano" : "Catamaran";
  const ports = ["La Maddalena", "Palau"];
  return {
    ...primary,
    id: `boat--${MERGED_CATAMARAN_SLUG}`,
    sourceId: MERGED_CATAMARAN_SLUG,
    title,
    image: gallery[0]?.src || primary.image,
    gallery: gallery.map((shot) => shot.src),
    detail: {
      ...primaryDetail,
      title,
      badge: `${boatWord} · Standard`,
      boatName: "Standard",
      departure: "La Maddalena / Palau",
      departures: ports,
      gallery,
      choices: [
        { ...choiceFrom(primary, lang === "it" ? "La Maddalena" : "La Maddalena"), departure: "La Maddalena / Palau", departures: ports },
        ...(palauDetail.choices || []).map((choice) => ({ ...choice, label: `Palau · ${choice.label}` })),
      ],
    },
  };
}

function mergedCannigioneCard(lang: Lang): ExperienceCard | null {
  const comfort = tourCard(CANNIGIONE_CAT, lang);
  const standard = tourCard(LACONIA_STANDARD, lang);
  if (!comfort || !standard) return null;
  const standardDetail = (standard.detail || {}) as BoatChoice & { gallery?: GalleryShot[] };
  const comfortDetail = (comfort.detail || {}) as { gallery?: GalleryShot[] };
  const seen = new Set<string>();
  const title = lang === "it"
    ? "Tour in catamarano Standard nell'Arcipelago di La Maddalena"
    : "La Maddalena Archipelago Standard Catamaran Tour";
  const gallery = [...(standardDetail.gallery || []), ...(comfortDetail.gallery || [])].flatMap((shot) => {
    if (!shot.src || seen.has(shot.src)) return [];
    seen.add(shot.src);
    return [{ ...shot, alt: title }];
  });
  const boatWord = lang === "it" ? "Catamarano" : "Catamaran";
  return {
    ...standard,
    id: `boat--${MERGED_CANNIGIONE_SLUG}`,
    sourceId: MERGED_CANNIGIONE_SLUG,
    title,
    image: gallery[0]?.src || standard.image,
    gallery: gallery.map((shot) => shot.src),
    detail: {
      ...standardDetail,
      title,
      badge: `${boatWord} · Standard`,
      boatName: "Standard",
      gallery,
      choices: [
        choiceFrom(standard, "Laconia, Cannigione"),
        choiceFrom(comfort, "Cannigione"),
      ],
    },
  };
}

export function importedExperienceCard(slug: string, lang: Lang): ExperienceCard | null {
  const canonical = canonicalBoatSlug(slug) || slug;
  if (canonical === MERGED_PALAU_SLUG) return mergedPalauCard(lang);
  if (canonical === MERGED_CATAMARAN_SLUG) return mergedCatamaranCard(lang);
  if (canonical === MERGED_CANNIGIONE_SLUG) return mergedCannigioneCard(lang);
  return algheroExperienceCard(slug, lang) || luuxExperienceCard(slug, lang) || partnerExperienceCard(slug, lang) || tourCard(slug, lang);
}

export type ImportedCatalogueCard = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageSrcSet?: string;
  href: string;
  boats: ("Catamaran" | "Sailboat" | "Monomaran" | "RIB" | "Motorboat")[];
  departure: string;
  locations: string[];
  duration: string;
  capacity: string;
  tier?: string;
};

export function importedCatalogueCards(lang: Lang): ImportedCatalogueCard[] {
  const hidden = new Set([SPORT_5, SPORT_4, SPORT_3, SPORT_2, CANNIGIONE_CAT, LACONIA_STANDARD]);
  const cards = batch.flatMap((tour) => {
    if (hidden.has(tour.slug)) return [];
    const card = tourCard(tour.slug, lang);
    const detail = card?.detail as { departure?: string; departures?: string[]; duration?: string; participants?: string } | undefined;
    const photo = (tour.photos || []).find((item) => item.largestWebp && !(tour.slug === GOLFO_ARANCI && isDolphinPhoto(item)));
    const listed = tour.slug === PORTO_RAFAEL || tour.slug === PALAU_MONOMARAN
      ? { departure: "Palau", locations: ["Palau"] }
      : { departure: detail?.departure || "", locations: detail?.departures || [] };
    return [{
      id: card?.id || `boat--${tour.slug}`,
      title: card?.title || tour.title,
      description: card?.body.lead || "",
      image: photo?.largestWebp || "",
      imageSrcSet: photo?.srcset || undefined,
      href: `/boat-tours/${tour.slug}`,
      boats: [boatKind(tour, lang).filter],
      departure: listed.departure,
      locations: listed.locations,
      duration: detail?.duration || "",
      capacity: detail?.participants || "",
    }];
  });
  for (const merged of [mergedCatamaranCard(lang), mergedCannigioneCard(lang)]) {
    const mergedDetail = merged?.detail as { departure?: string; departures?: string[]; duration?: string; participants?: string; gallery?: GalleryShot[] } | undefined;
    if (!merged || !mergedDetail) continue;
    const cover = mergedDetail.gallery?.[0];
    cards.push({
      id: merged.id,
      title: merged.title,
      description: merged.body.lead || "",
      image: cover?.src || merged.image || "",
      imageSrcSet: cover?.srcSet,
      href: `/boat-tours/${merged.sourceId}`,
      ...(merged.sourceId === MERGED_PALAU_SLUG ? { tier: "Standard" } : {}),
      boats: ["Catamaran"],
      departure: merged.sourceId === MERGED_CANNIGIONE_SLUG ? "La Conia, Cannigione" : (mergedDetail.departure || ""),
      locations: merged.sourceId === MERGED_CANNIGIONE_SLUG ? ["La Conia, Cannigione"] : (mergedDetail.departures || []),
      duration: mergedDetail.duration || "",
      capacity: mergedDetail.participants || "",
    });
  }
  for (const card of [...algheroCatalogueCards(lang), ...luuxCatalogueCards(lang), ...partnerCatalogueCards(lang)]) {
    cards.push({ ...card, imageSrcSet: card.imageSrcSet });
  }
  return cards;
}
