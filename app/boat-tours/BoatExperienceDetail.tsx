"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { cardsForRegion, regionIds } from "../destinations/experienceCatalog";
import { canonicalBoatSlug, importedExperienceCard } from "./importedTours";
import type { ExperienceCard } from "../destinations/north-sardinia/ExperienceBrowser";
import { toggleBasket, updateBasket, useBasket } from "../basket/store";
import { useSiteLang } from "../siteLang";
import { BookingCard } from "../experience-detail/BookingCard";
import { ExperienceDetailView } from "../experience-detail/ExperienceDetailView";
import { HeroFadeDetailView } from "../experience-detail/HeroFadeDetailView";
import { GuestSelect, maxGuestsFrom } from "../experience-detail/GuestSelect";
import { publicText } from "../experience-detail/copy";
import type { DetailModel } from "../experience-detail/model";
import type { ReactNode } from "react";

const FAV_KEY = "sdt-experience-favourites";

type Shot = { src: string; srcSet?: string; alt: string; stock?: boolean };
type Rate = { key: string; period: string; start?: string; end?: string; adult: number | null; reduced: number | null; child: number | null; private: number | null };
type Detail = {
  badge?: string;
  title?: string;
  subtitle?: string;
  duration?: string;
  participants?: string;
  departure?: string;
  season?: string;
  fromPrice?: number;
  priceBasis?: "person" | "exclusive";
  priceLine?: string;
  sourceUrl?: string;
  departures?: string[];
  gallery?: Shot[];
  introTitle?: string;
  intro?: string;
  introMore?: string;
  highlights?: (Shot & { caption?: string })[];
  dayTitle?: string;
  dayLead?: string;
  programme?: { time?: string; title?: string; text?: string }[];
  programmeNote?: string;
  tasteTitle?: string;
  tasteText?: string;
  tasteDiet?: string;
  tasteLimit?: string;
  tasteMore?: string;
  tasteImage?: Shot;
  inclusions?: { icon?: string; label?: string }[];
  boatTitle?: string;
  boatName?: string;
  boatText?: string;
  boatImage?: Shot;
  boatSpecs?: { icon?: string; label?: string }[];
  boatMore?: string;
  rates?: Rate[];
  rateNote?: string;
  includedLong?: string;
  excludedLong?: string;
  bring?: string;
  meetingAddress?: string;
  meetingTime?: string;
  meetingQuery?: string;
  useful?: { label?: string; value?: string }[];
  reviewsEmpty?: string;
  confirmNote?: string;
  choices?: (Omit<Detail, "choices"> & { id: string; label: string })[];
};

type IconName = "arrow-left" | "arrow-right" | "heart" | "bookmark" | "clock" | "users" | "map-pin" | "calendar" | "chevron-down" | "x" | "leaf" | "catamaran" | "sailboat" | "ship-wheel" | "fish" | "swimmer" | "utensils" | "pasta" | "wine" | "fruit" | "check" | "trees" | "fuel" | "shield" | "ruler" | "width" | "bed" | "shower" | "bath" | "speaker" | "sun" | "ladder" | "shirt" | "towel" | "hat" | "glasses" | "globe" | "tag" | "list" | "anchor" | "bag" | "info" | "message" | "share" | "boat";


function isDetail(value: unknown): value is Detail {
  return !!value && typeof value === "object";
}

function findCard(slug: string, lang: "en" | "it"): ExperienceCard | null {
  const imported = importedExperienceCard(slug, lang);
  if (imported) return imported;
  const regions = ["north", ...regionIds().filter((region) => region !== "north")];
  for (const region of regions) {
    const card = cardsForRegion(region, lang).find((item) => item.sourceId === slug);
    if (card) return card;
  }
  return null;
}

function readFavs(): string[] {
  try {
    const raw = JSON.parse(window.localStorage.getItem(FAV_KEY) || "[]");
    return Array.isArray(raw) ? raw.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function euro(value: number, lang: "en" | "it") {
  return new Intl.NumberFormat(lang === "it" ? "it-IT" : "en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
}

function rateFor(iso: string, rates: Rate[]) {
  if (rates.some((rate) => rate.start && rate.end)) {
    const day = iso.slice(5);
    return rates.find((rate) => rate.start && rate.end && day >= rate.start && day <= rate.end);
  }
  const parts = iso.split("-").map(Number);
  const month = parts[1];
  const day = parts[2];
  const key = month === 4 ? "apr" : month === 5 ? "may" : month === 6 ? "jun" : month === 7 ? "jul" : month === 8 ? "aug" : month === 10 ? "oct" : month === 9 ? (day <= 15 ? "sep1" : "sep2") : "";
  return rates.find((rate) => rate.key === key);
}


function factValue(card: ExperienceCard, test: RegExp) {
  return card.body.facts.find((fact) => test.test(fact.label))?.value.trim() || "";
}

function splitMeeting(address: string) {
  const cleaned = address.trim();
  const piped = cleaned.split(/\s*\|\s*/).filter(Boolean);
  if (piped.length > 1) {
    return { place: piped[0], lines: piped.slice(1).join(", ").split(/\s*,\s*/).filter(Boolean) };
  }
  const bits = cleaned.split(/\s*,\s*/).filter(Boolean);
  if (bits.length > 1) return { place: bits[0], lines: bits.slice(1) };
  return { place: cleaned, lines: [] as string[] };
}

function clockText(value: string) {
  return value.replace(/^Meeting time:\s*|^Orario di ritrovo:\s*/i, "").trim();
}

function bringIcon(label: string): IconName {
  const text = label.toLowerCase();
  if (/sunglass|occhiali/.test(text)) return "glasses";
  if (/hat|copricapo|headgear|cappell/.test(text)) return "hat";
  if (/sunscreen|crema|solar|spf|sun\b/.test(text)) return "sun";
  if (/cloth|abbigliament|beachwear|\bwear\b/.test(text)) return "shirt";
  if (/towel|telo|teli/.test(text)) return "towel";
  return "bag";
}

function isWarning(line: string) {
  return /attention|attenzione|not included|non sono inclusi|non è incluso|non inclusi|non è consentito|not permitted|olio solare|tanning oil/i.test(line);
}

function bringParts(text: string) {
  const lines = text.split(/\n+/).map((line) => line.replace(/^[-•]\s*/, "").trim()).filter(Boolean);
  const items: { icon: IconName; label: string }[] = [];
  const notes: string[] = [];
  for (let index = 0; index < lines.length; index += 1) {
    const line = lines[index];
    const next = lines[index + 1] || "";
    if (isWarning(line) && !/^[^(]+\([^)]+\)$/.test(line)) {
      notes.push(line.replace(/^ATTENTION:\s*|^ATTENZIONE:\s*/i, ""));
      continue;
    }
    if (/teli\s+mare|beach towels?/i.test(line) && isWarning(next)) {
      notes.push(`${line}. ${next.replace(/^ATTENTION:\s*|^ATTENZIONE:\s*/i, "")}`);
      index += 1;
      continue;
    }
    const aside = line.match(/^(.*?)\s*\((.+)\)\s*$/);
    if (aside && isWarning(aside[2])) {
      items.push({ icon: bringIcon(aside[1]), label: aside[1].trim() });
      notes.push(aside[2].replace(/\.$/, ""));
      continue;
    }
    items.push({ icon: bringIcon(line), label: line });
  }
  return { items, notes };
}


function joinAnd(parts: string[], it: boolean) {
  if (!parts.length) return "";
  const line = parts.length === 1 ? parts[0] : `${parts.slice(0, -1).join(", ")} ${it ? "e" : "and"} ${parts[parts.length - 1]}`;
  return line.charAt(0).toUpperCase() + line.slice(1);
}

function lunchPresentation(meal: string, diet: string, included: string, it: boolean) {
  const source = `${meal}\n${included}`;
  const hasAperitif = /aperitif|aperitivo/i.test(meal);
  const hasPasta = /fish-based pasta|pasta a base di pesce|pasta al pesce/i.test(meal);
  const hasSeafood = /seafood first and second|primo e secondo di mare/i.test(meal);
  const hasLight = /light lunch/i.test(meal);
  const drinks: string[] = [];
  if (/sardinian wines|vini sardi/i.test(source)) drinks.push(it ? "Vini sardi" : "Sardinian wines");
  else if (/vermentino/i.test(source)) drinks.push("Vermentino");
  else if (/\bwine\b|\bvino\b/i.test(source)) drinks.push(it ? "Vino" : "Wine");
  if (/prosecco/i.test(source)) drinks.push("Prosecco DOCG");
  if (/craft beer|birre artigian/i.test(source)) drinks.push(it ? "birre artigianali" : "craft beers");
  else if (/\bbeer\b|\bbeers\b|birra/i.test(source)) drinks.push(it ? "birra" : "beer");
  if (/alcoholic and soft|bibite alcoliche e analcoliche/i.test(source)) drinks.push(it ? "bibite alcoliche e analcoliche" : "alcoholic and soft drinks");
  else if (/soft drink|analcolic|bibite analcoliche/i.test(source)) drinks.push(it ? "bibite analcoliche" : "soft drinks");
  if (/\bwater\b|\bacqua\b/i.test(source)) drinks.push(it ? "acqua" : "water");
  const finish: string[] = [];
  if (/fruit|frutta/i.test(meal)) finish.push(it ? "Frutta" : "Fruit");
  if (/biscuit|dolci|sweet/i.test(meal)) finish.push(it ? "dolci sardi" : "Sardinian biscuits");
  if (/local dessert|dessert locale/i.test(meal)) finish.push(it ? "dessert locale" : "local dessert");
  if (/mirto/i.test(meal)) finish.push("Mirto");
  if (/coffee|caff/i.test(source)) finish.push(it ? "caffè" : "coffee");
  const items: { icon: IconName; title: string; text: string }[] = [];
  if (hasAperitif) items.push({ icon: "utensils", title: it ? "Aperitivo locale" : "Local aperitif", text: it ? "Prodotti tipici locali" : "Traditional local products" });
  else if (/specialt|starter|cured meat|di terra o di mare/i.test(meal)) items.push({ icon: "utensils", title: it ? "Aperitivo" : "Aperitif", text: it ? "Specialità sarde, di terra o di mare" : "Sardinian specialties, seafood starters or cured meats" });
  if (hasPasta) items.push({ icon: "pasta", title: it ? "Piatto principale" : "Main course", text: it ? "Pasta sarda a base di pesce" : "Fish-based Sardinian pasta" });
  if (hasSeafood) items.push({ icon: "pasta", title: it ? "Piatto principale" : "Main course", text: it ? "Primo e secondo di mare" : "Seafood first and second course" });
  if (hasLight) items.push({ icon: "utensils", title: "Light lunch", text: it ? "Light lunch a bordo" : "Onboard light lunch" });
  if (drinks.length) items.push({ icon: "wine", title: it ? "Bevande" : "Drinks", text: joinAnd(drinks, it) });
  if (/\bsnacks?\b/i.test(source)) items.push({ icon: "fruit", title: it ? "Snack" : "Snacks", text: "" });
  if (finish.length) items.push({ icon: "fruit", title: it ? "Per finire" : "To finish", text: joinAnd(finish, it) });
  const lead = hasAperitif && hasPasta
    ? (it ? "Un aperitivo tradizionale sardo, pasta a base di pesce e sapori locali, serviti a bordo." : "A traditional Sardinian aperitif, fish-based pasta and local flavours, served on board.")
    : meal.replace(/\s+/g, " ").trim();
  const options = diet.split(/\n/).map((line) => line.replace(/^[-•]\s*/, "").trim()).filter((line) => /men[uù]/i.test(line)).map((line) => line.charAt(0).toUpperCase() + line.slice(1));
  const notes: string[] = [];
  if (/unable to accommodate|cannot be accommodated|non è possibile|non possono|eccezion/i.test(diet)) {
    notes.push(it ? "Sono disponibili solo queste alternative. Altre richieste alimentari individuali non possono essere gestite a bordo." : "Only these alternatives are available. Other individual dietary requests cannot be accommodated on board.");
  }
  if (/packed lunch|pranzo al sacco/i.test(diet)) {
    notes.push(it ? "Per altre esigenze specifiche, consigliamo di portare un proprio packed lunch fornito dalla struttura ricettiva." : "For other dietary requirements, we recommend bringing a packed lunch provided by your accommodation.");
  }
  return { lead, items, options, notes };
}


function exclusionItems(text: string) {
  return text.split(/\s*·\s*|\n+/).map((line) => line.replace(/^[-•]\s*/, "").replace(/^ATTENTION:\s*|^ATTENZIONE:\s*/i, "").trim()).filter((line) => line && !/^(it does not include|non include|non incluso|mandatory extras:?|fuel not included:?)$/i.test(line));
}


type BoatCell = { icon: IconName; value: string; label: string };

function titleCase(value: string) {
  return value.toLowerCase().replace(/\p{L}+/gu, (word) => word.charAt(0).toUpperCase() + word.slice(1));
}

function metres(raw: string) {
  const match = raw.match(/(\d+(?:[.,]\d+)?)/);
  return match ? `${match[1]} m` : "";
}

function boatModel(header: string) {
  const lagoon = header.match(/lagoon(?:\s+(\d{2,4}))?/i);
  if (lagoon) {
    const after = header.slice((lagoon.index || 0) + lagoon[0].length);
    if (lagoon[1] && /^\s*(?:metr|mt\b|m\b)/i.test(after)) return "Lagoon";
    return lagoon[1] ? `Lagoon ${lagoon[1]}` : "Lagoon";
  }
  const named = header.match(/sun\s+odyssey\s+[\d.]+|bavaria\s+[\d.]+(?:\s+cruiser|\s+geco)?|beneteau\s+cyclades\s+[\d.]+|lomac\s+[\d.]+/i);
  return named ? titleCase(named[0]) : "";
}

function boatSubtitle(header: string, it: boolean) {
  const collectionMatch = header.match(/\b(premium|luxury|comfort|sport)\b/i);
  const collection = collectionMatch ? titleCase(collectionMatch[1]) : "";
  const model = boatModel(header);
  if (model && /catamaran|catamarano/i.test(header)) {
    const type = it ? "catamarano" : "catamaran";
    return collection ? `${model} ${type} · ${collection}` : `${model} ${type}`;
  }
  if (model) return model;
  if (collection && /a vela|sailing/i.test(header)) return it ? `Catamarano a vela · ${collection}` : `Sailing catamaran · ${collection}`;
  return collection;
}

function boatPresentation(text: string, it: boolean, guestMax?: string) {
  const raw = text.split("\n").map((line) => line.trim()).filter(Boolean);
  const header = raw[0] && !/^[-•]/.test(raw[0]) ? raw[0] : "";
  const bullets = raw.filter((line) => /^[-•]/.test(line)).map((line) => line.replace(/^[-•]\s*/, "").trim());
  const prose = raw.filter((line, index) => index > 0 && !/^[-•]/.test(line)).join("\n");
  const cells: BoatCell[] = [];
  let length = "";
  let width = "";
  let guests = "";
  let cabins = "";
  let cabinsClosed = false;
  let bathrooms = "";
  let bathroomNote = "";
    let shower: "" | "outdoor" | "plain" = "";
    let dinghy = false;
  let hifiForMusic = false;
  let hifi = false;
  const extras: BoatCell[] = [];
  for (const line of bullets) {
    const lengthMatch = line.match(/(?:lunghezza|length)\s*:?\s*(\d+(?:[.,]\d+)?)/i);
    const widthMatch = line.match(/(?:larghezza|width|beam)\s*:?\s*(\d+(?:[.,]\d+)?)/i);
    const capacityMatch = line.match(/(?:capienza massima|maximum capacity)\s*:?\s*(\d+)/i);
    const cabinMatch = line.match(/(\d+)\s*(?:cabine|cabins)\b/i);
    const bathMatch = line.match(/(\d+)\s*(?:bagni|bathrooms)\b/i);
    if (lengthMatch) length = metres(lengthMatch[1]);
    else if (widthMatch) width = metres(widthMatch[1]);
    else if (capacityMatch) guests = capacityMatch[1];
    else if (cabinMatch) {
      cabins = cabinMatch[1];
      cabinsClosed = /non disponibil|not available/i.test(line);
    } else if (bathMatch) {
      bathrooms = bathMatch[1];
      const available = line.match(/only\s+(\d+)\s+(?:bathroom\s+)?available|solo\s+(\d+)\s+bagno\s+disponibile/i);
      const count = available?.[1] || available?.[2] || "";
      if (count) {
        bathroomNote = it
          ? `Durante l'escursione, ${count} ${count === "1" ? "bagno è disponibile" : "bagni sono disponibili"} per gli ospiti.`
          : `During the excursion, ${count} bathroom${count === "1" ? " is" : "s are"} available to guests.`;
      }
    } else if (/doccia|shower/i.test(line)) shower = /esterna|outdoor/i.test(line) ? "outdoor" : "plain";
    else if (/tender|dinghy/i.test(line)) dinghy = /fuoribordo|outboard/i.test(line);
    else if (/hi-?\s*fi/i.test(line)) {
      hifi = true;
      hifiForMusic = /musica|music/i.test(line);
    } else {
      const icon: IconName = /prendisole|sunbath|tendalino|sunroof|sole/i.test(line) ? "sun"
        : /scaletta|ladder/i.test(line) ? "ladder"
          : /gavon|storage|bag/i.test(line) ? "bag"
            : "anchor";
      extras.push({ icon, value: line, label: "" });
    }
  }
  if (!guests && guestMax) guests = guestMax;
  if (length) cells.push({ icon: "ruler", value: length, label: it ? "Lunghezza" : "Length" });
  if (width) cells.push({ icon: "width", value: width, label: it ? "Larghezza" : "Width" });
  if (guests) cells.push({ icon: "users", value: guests, label: it ? "Ospiti max." : "Max. guests" });
  if (cabins) cells.push({ icon: "bed", value: cabins, label: it ? "Cabine" : "Cabins" });
  if (bathrooms) cells.push({ icon: "bath", value: bathrooms, label: it ? "Bagni a bordo" : "Bathrooms on board" });
  if (shower === "outdoor") cells.push({ icon: "shower", value: it ? "Doccia esterna" : "Outdoor shower", label: it ? "In coperta" : "On deck" });
  else if (shower) cells.push({ icon: "shower", value: it ? "Doccia" : "Shower", label: "" });
  if (dinghy) cells.push({ icon: "boat", value: it ? "Tender" : "Dinghy", label: it ? "Con motore fuoribordo" : "With outboard motor" });
  else if (bullets.some((line) => /tender|dinghy/i.test(line))) cells.push({ icon: "boat", value: it ? "Tender" : "Dinghy", label: "" });
  if (hifi) {
    cells.push({
      icon: "speaker",
      value: it ? "Impianto Hi-Fi" : "Hi-Fi system",
      label: hifiForMusic ? (it ? "Per la musica" : "For music") : (it ? "Audio di bordo" : "Onboard audio"),
    });
  }
  const notes = [
    cabinsClosed ? (it ? "Le cabine non sono disponibili per i tour giornalieri." : "Cabins are not available for day trips.") : "",
    bathroomNote,
  ].filter(Boolean);
  return { subtitle: header ? boatSubtitle(header, it) : "", cells: [...cells, ...extras], notes, prose };
}

export function BoatExperienceDetail({ slug }: { slug: string }) {
  const lang = useSiteLang();
  const it = lang === "it";
  const router = useRouter();
  const basket = useBasket();
  const card = useMemo(() => findCard(slug, lang), [slug, lang]);
  const source = isDetail(card?.detail) ? card.detail : null;
  const choices = source?.choices || [];
  const [choiceId, setChoiceId] = useState("");
  const choice = choices.find((item) => item.id === choiceId) || choices[0];
  const detail = source && choice ? {
    ...source,
    ...choice,
    // The title, badge and combined gallery describe the merged tour.
    title: source.title,
    badge: source.badge,
    boatName: source.boatName,
    gallery: source.gallery,
  } : source;
  const [favs, setFavs] = useState<string[]>(() => readFavs());
  const [copied, setCopied] = useState(false);
  const [date, setDate] = useState("");
  const [departureChoice, setDepartureChoice] = useState("");
  const [adults, setAdults] = useState(2);
  const [reduced, setReduced] = useState(0);
  const [children, setChildren] = useState(0);
  const [exclusive, setExclusive] = useState(false);
  const [guestCount, setGuestCount] = useState(2);
  const [needDate, setNeedDate] = useState(false);
  const departure = departureChoice || detail?.departures?.[0] || "";

  useEffect(() => {
    const next = canonicalBoatSlug(slug);
    if (next) router.replace(`/boat-tours/${next}${window.location.search}`);
  }, [slug, router]);

  const shots = detail?.gallery?.filter((shot) => shot.src) || (card?.gallery || []).map((src) => ({ src, alt: card?.title || "", stock: false }));
  const lightShots = detail?.boatImage?.src ? [...shots, detail.boatImage] : shots;
  const id = card?.id || "";
  const saved = favs.includes(id);
  const savedBasket = basket.some((line) => line.id === id);
  const rate = date && detail?.rates ? rateFor(date, detail.rates) : undefined;
  const guests = Math.max(0, adults) + Math.max(0, reduced) + Math.max(0, children);
  const perPerson = !!detail?.rates?.some((row) => row.adult != null || row.reduced != null || row.child != null);
  const exclusiveOn = exclusive || !perPerson;
  const estimate = !rate ? null : exclusiveOn ? (rate.private ?? null) : (rate.adult ?? 0) * adults + (rate.reduced ?? 0) * reduced + (rate.child ?? 0) * children;

  if (!card) return null;
  const t = {
    back: it ? "Esperienze in barca" : "Boat experiences",
    share: it ? "Condividi" : "Share",
    copied: it ? "Link copiato" : "Link copied",
    diet: it ? "Opzioni alimentari" : "Dietary options",
    notIncluded: it ? "Non incluso" : "Not included",
    bringTitle: it ? "Cosa portare" : "What to bring",
    languages: it ? "Lingue" : "Languages",
    know: it ? "Da sapere" : "Good to know",
    directionsGo: it ? "Indicazioni ↗" : "Get directions ↗",
    view: it ? "Foto" : "Photographs",
    more: it ? "Leggi tutto" : "Read more",
    less: it ? "Mostra meno" : "Show less",
    included: it ? "Cosa include" : "What's included",
    before: it ? "Prima di partire" : "Before you go",
    duration: it ? "Durata" : "Duration",
    participants: it ? "Partecipanti" : "Participants",
    departure: it ? "Partenza" : "Departure",
    season: it ? "Stagione" : "Season",
    directions: it ? "Indicazioni" : "Directions",
    from: it ? "Da, a persona" : "From, per person",
    check: it ? "Verifica disponibilità" : "Check availability",
    close: it ? "Chiudi" : "Close",
    prev: it ? "Foto precedente" : "Previous photograph",
    next: it ? "Foto successiva" : "Next photograph",
    date: it ? "Data" : "Date",
    adults: it ? "Adulti" : "Adults",
    reduced: it ? "Ridotti" : "Reduced",
    children: it ? "Bambini" : "Children",
    exclusive: it ? "Uscita esclusiva / privata" : "Exclusive / private booking",
    estimate: it ? "Stima" : "Estimate",
    privateBoat: it ? "Barca privata" : "Private boat",
    noRate: detail?.rates?.some((rate) => rate.start) ? (it ? "Per questa data non c'è una tariffa nel listino pubblicato." : "This date has no rate in the published table.") : (it ? "Per questa data non c'è una tariffa in tabella. La stagione indicata è aprile–ottobre." : "This date has no rate in the table. The listed season is April–October."),
    add: it ? "Aggiungi alla richiesta" : "Add to your request",
    basketNote: it ? "La richiesta viene aggiunta alla tua selezione di viaggio. Non è una prenotazione confermata." : "The request is added to your trip selection. It is not a confirmed booking.",
    onboard: it ? "A BORDO" : "ON BOARD",
    lunch: it ? "Pranzo preparato al momento" : "Freshly prepared lunch",
    wine: it ? "Vino e rinfreschi" : "Wine & refreshments",
    full: it ? "Descrizione completa dell'esperienza" : "Full experience description",
    length: it ? "Lunghezza" : "Length",
    cabins: it ? "Cabine" : "Cabins",
    shower: it ? "Doccia" : "Shower",
    guests: it ? "Ospiti max." : "Max. guests",
    favOn: it ? `Rimuovi ${card.title} dai preferiti` : `Remove ${card.title} from favourites`,
    favOff: it ? `Aggiungi ${card.title} ai preferiti` : `Save ${card.title}`,
    markOn: it ? `Rimuovi ${card.title} dalla selezione` : `Remove ${card.title} from your trip`,
    markOff: it ? `Aggiungi ${card.title} al tuo viaggio` : `Add ${card.title} to your trip`,
  };

  const inclusions = detail?.inclusions?.filter((item) => item.label) || card.body.included.map((label) => ({ icon: "anchor", label }));
  const guestMax = detail?.participants?.match(/\d+/g)?.at(-1);
  const maxGuests = maxGuestsFrom(detail?.participants, 12);
  const boatFacts = boatPresentation(detail?.boatText || "", it, guestMax);
  const lunchStep = detail?.programme?.find((step) => /aperitif|aperitivo|lunch|pranzo|tasting|degustazione/i.test(step.title || ""));
  const lunch = detail?.tasteText ? lunchPresentation(detail.tasteText, detail.tasteDiet || "", detail.includedLong || "", it) : null;
  const languages = detail?.useful?.find((row) => /language|lingue/i.test(row.label || ""))?.value || "";
  const goodToKnow = (detail?.useful ?? []).filter((row) => !/language|lingue/i.test(row.label || "") && /difficulty|season|participant|pets|recommended|reduced|difficolt|stagion|partecipant|animal|consigliat|riduz|et[aà]|age/i.test(row.label || ""));
  const people = Math.min(maxGuests, Math.max(1, perPerson ? guests || guestCount : guestCount));
  const meetingRaw = detail?.meetingAddress || factValue(card, /meeting|incontro/i);
  const meeting = meetingRaw ? splitMeeting(meetingRaw) : null;
  const clock = detail?.meetingTime ? clockText(detail.meetingTime) : "";
  const bring = bringParts(detail?.bring || factValue(card, /bring|portare/i));
  const tenderListed = (detail?.inclusions ?? []).some((item) => /tender/i.test(item.label || ""));
  if (!tenderListed && /tender/i.test(detail?.includedLong || "")) inclusions.push({ icon: "boat", label: "Tender" });
  const notIncludedText = detail?.excludedLong || card.body.notIncluded.join(" · ");
  const boatType = (detail?.badge || "").split("·")[0]?.trim() || "";
  const foodTitle = (lunchStep?.title || (it ? "Aperitivo e pranzo" : "Aperitif and lunch")).replace(/\.$/, "");
  const descriptionSource = ([detail?.intro, detail?.introMore].filter(Boolean).join("\n\n") || card.body.lead || "")
    .replace(/^\s*(Highlights|Da non perdere|Cosa faremo)\s*[-–:]?\s*/i, "")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
  const toggleFav = () => {
    if (!id) return;
    setFavs((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      try { window.localStorage.setItem(FAV_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };
  const submit = () => {
    if (!id || !date || !estimate || (perPerson && guests < 1)) return;
    const booked = perPerson ? guests : people;
    if (!basket.some((line) => line.id === id)) toggleBasket(id);
    const labels = it
      ? { departure: "Partenza", adults: "Adulti", reduced: "Ridotti", children: "Bambini", exclusive: "Esclusiva", estimate: "Stima", note: "Nota" }
      : { departure: "Departure", adults: "Adults", reduced: "Reduced", children: "Children", exclusive: "Exclusive", estimate: "Estimate", note: "Note" };
    updateBasket(id, {
      date,
      people: booked,
      answers: {
        ...(choice ? { [it ? "Barca" : "Boat"]: choice.label } : {}),
        [labels.departure]: departure,
        [labels.adults]: String(adults),
        [labels.reduced]: String(reduced),
        [labels.children]: String(children),
        [labels.exclusive]: exclusiveOn ? (it ? "Sì" : "Yes") : (it ? "No" : "No"),
        [labels.estimate]: euro(estimate, lang),
        [labels.note]: detail?.confirmNote || "",
      },
    });
    router.push("/experience-basket");
  };
  const share = async () => {
    const title = detail?.title || card.title;
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title, text: title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } catch { /* clipboard unavailable */ }
    }
  };

  const title = publicText(detail?.title || card.title);
  const lead = publicText(detail?.subtitle || card.body.lead || descriptionSource.split("\n")[0] || "");
  const about = [
    detail?.duration ? { label: t.duration, value: detail.duration } : null,
    detail?.participants ? { label: t.participants, value: detail.participants } : null,
    detail?.departure ? { label: t.departure, value: detail.departure } : null,
    detail?.season ? { label: t.season, value: detail.season } : null,
    languages ? { label: t.languages, value: languages } : null,
    meeting?.place ? { label: it ? "Punto d'incontro" : "Meeting point", value: meeting.place } : null,
  ].filter((item): item is { label: string; value: string } => !!item?.value).map((item) => ({ ...item, value: publicText(item.value) }));
  const model: DetailModel = {
    it,
    backHref: "/boat-tours",
    backLabel: t.back,
    crumbs: [{ href: "/", label: "Home" }, { href: "/boat-tours", label: it ? "Tour in barca" : "Boat tours" }, { label: title }],
    badges: [...new Set([boatType, detail?.badge].filter((item): item is string => !!item).map(publicText))],
    title,
    lead,
    meta: about.slice(0, 4),
    photos: lightShots.map((shot) => ({ src: shot.src, srcSet: "srcSet" in shot ? shot.srcSet : undefined, alt: shot.alt || title })),
    about: about.slice(0, 6),
    highlights: (detail?.programme || []).map((step) => publicText(step.text || step.title || "")).filter(Boolean).slice(0, 6),
    overview: [publicText(descriptionSource)].filter(Boolean),
    overviewTitle: detail?.boatName || detail?.boatTitle ? (it ? "Panoramica e la barca" : "Overview and your boat") : undefined,
    cancelBoat: true,
    specs: boatFacts.cells.map((cell) => ({ label: cell.label || "", value: publicText(cell.value) })),
    included: inclusions.map((item) => publicText(item.label || "")).filter(Boolean),
    excluded: exclusionItems(notIncludedText).map(publicText),
    steps: (detail?.programme || []).map((step) => ({ time: step.time, title: publicText(step.title || ""), text: step.text ? publicText(step.text) : undefined })),
    stepNote: detail?.programmeNote ? publicText(detail.programmeNote) : undefined,
    extras: lunch ? [{ title: foodTitle, eyebrow: it ? "A bordo" : "Included on board", lines: [lunch.lead, ...lunch.items.map((item) => [item.title, item.text].filter(Boolean).join(" · ")), ...lunch.options].filter(Boolean).map(publicText) }] : [],
    departure: meeting ? publicText([clock, meeting.place].filter(Boolean).join(" · ")) : detail?.departure,
    returning: publicText(detail?.programme?.at(-1)?.time || detail?.programme?.at(-1)?.title || detail?.duration || "") || undefined,
    bring: bring.items.map((item) => item.label),
    know: goodToKnow.map((row) => publicText([row.label, row.value].filter(Boolean).join(": "))).filter(Boolean),
    priceLine: detail?.priceLine || (detail?.fromPrice ? `${it ? "Da" : "From"} ${euro(detail.fromPrice, lang)}` : undefined),
    saved,
    onSave: toggleFav,
    onShare: share,
    shareLabel: copied ? t.copied : t.share,
  };

  const booking = (
        <BookingCard
          it={it}
          priceLine={model.priceLine}
          note={detail?.confirmNote}
          basketOn={savedBasket}
          onBasket={() => {
            if (!id) return;
            const adding = !basket.some((line) => line.id === id);
            toggleBasket(id);
            if (adding) updateBasket(id, { date, people });
          }}
          onCheck={() => {
            if (!date) { setNeedDate(true); return; }
            setNeedDate(false);
            if (detail?.rates?.length) submit();
            else {
              if (id && !basket.some((line) => line.id === id)) toggleBasket(id);
              if (id) updateBasket(id, { date, people, answers: departure ? { [it ? "Partenza" : "Departure"]: departure } : {} });
              router.push("/experience-basket");
            }
          }}
        >
          <label>{t.date}<input type="date" value={date} onChange={(event) => { setDate(event.target.value); setNeedDate(false); }} /></label>
          {needDate ? <p className="ed-alert">{it ? "Scegli una data per verificare la disponibilità." : "Choose a date to check availability."}</p> : null}
          {choices.length > 1 ? (
            <label>{it ? "Barca" : "Boat"}
              <select value={choice?.id || ""} onChange={(event) => setChoiceId(event.target.value)}>
                {choices.map((item) => <option key={item.id} value={item.id}>{item.label}</option>)}
              </select>
            </label>
          ) : null}
          {detail?.departures?.length ? (
            <label>{t.departure}
              <select value={departure} onChange={(event) => setDepartureChoice(event.target.value)}>
                {detail.departures.map((place) => <option key={place}>{place}</option>)}
              </select>
            </label>
          ) : null}
          {perPerson ? (
            <>
              <label>{t.adults}<input type="number" min={0} max={30} value={adults} onChange={(event) => setAdults(Number(event.target.value))} /></label>
              <label>{t.reduced}<input type="number" min={0} max={30} value={reduced} onChange={(event) => setReduced(Number(event.target.value))} /></label>
              <label>{t.children}<input type="number" min={0} max={30} value={children} onChange={(event) => setChildren(Number(event.target.value))} /></label>
              <div className="ed-options">
                <button type="button" className={`ed-option${exclusive ? "" : " is-on"}`} onClick={() => setExclusive(false)}>{it ? "Tour condiviso" : "Shared tour"}</button>
                <button type="button" className={`ed-option${exclusive ? " is-on" : ""}`} onClick={() => setExclusive(true)}>{t.exclusive}</button>
              </div>
            </>
          ) : null}
          <GuestSelect it={it} value={guestCount} max={maxGuests} onChange={setGuestCount} />
          {date && detail?.rates?.length && !rate ? <p>{t.noRate}</p> : null}
          {estimate != null ? <p>{exclusiveOn ? t.privateBoat : t.estimate}: {euro(estimate, lang)}</p> : null}
        </BookingCard>
  );

  return (
    <BoatDetailSwitch
      model={model}
      basketOn={savedBasket}
      onBasket={() => {
        if (!id) return;
        const adding = !basket.some((line) => line.id === id);
        toggleBasket(id);
        if (adding) updateBasket(id, { date, people });
      }}
      booking={booking}
    />
  );
}

function BoatDetailSwitch({
  model,
  booking,
  basketOn,
  onBasket,
}: {
  model: DetailModel;
  booking: ReactNode;
  basketOn: boolean;
  onBasket: () => void;
}) {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  if (phone) {
    return <HeroFadeDetailView model={model} booking={booking} basketOn={basketOn} onBasket={onBasket} />;
  }
  return <ExperienceDetailView model={model} booking={booking} />;
}
