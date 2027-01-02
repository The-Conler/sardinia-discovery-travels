import type { ExperienceCard } from "../destinations/north-sardinia/ExperienceBrowser";
import { cardsForRegion, regionIds } from "../destinations/experienceCatalog";
import { styledCard } from "../destinations/realExperiences";
import { canonicalBoatSlug, importedExperienceCard } from "../boat-tours/importedTours";
import type { SiteLang } from "../siteLang";
import { maxGuestsFrom } from "../experience-detail/guestCap";
import { packageBySlug, ZONES, type SamplePackage, type ZoneId } from "../pacchetti/packages";
import { packageStock } from "../stock/slots";
import { COOKING, ESCURSIONI, type StyledCard } from "../styled-experiences/data";
import { KAYAK } from "../styled-experiences/kayak";
import { SHEPHERD } from "../styled-experiences/shepherd";
import { WORKSHOP } from "../styled-experiences/workshop";
import { nadirWine } from "../styled-experiences/nadir";
import { slowFood } from "../styled-experiences/slow";
import { cheeseTastings } from "../styled-experiences/cheeseTastings";
import { BLUE_ZONE_EXPERIENCES } from "../blue-zone/experiences";
import { TOURS, tourHref } from "../off-road/offRoadData";
import { EVENTS } from "../events/events";
import { eventStock } from "../stock/slots";
import { STAYS } from "../hotels/hotelsData";
import { CARS } from "../rent-a-car/cars";

const PAGE: Record<string, string> = {
  north: "/destinations/north-sardinia",
  south: "/destinations/south-sardinia",
  west: "/destinations/west-sardinia",
  east: "/destinations/east-sardinia",
  interlands: "/destinations/interlands",
  islands: "/destinations/islands",
};

const ZONE_REGION: Record<ZoneId, string> = {
  nord: "north",
  sud: "south",
  est: "east",
  ovest: "west",
  interno: "interlands",
};

const AREA_WORDS: { region: string; test: RegExp }[] = [
  { region: "north", test: /olbia|tempio|costa smeralda|palau|santa teresa|cannigione|porto cervo|arzachena/i },
  { region: "south", test: /cagliari|chia|villasimius|pula|sestu|sant.?efisio/i },
  { region: "west", test: /oristano|cabras|tharros|bosa|alghero|piscinas|montevecchio|costa ovest|west coast/i },
  { region: "east", test: /dorgali|calagonone|cala gonone|orosei|baunei|tortol|arzachena|san teodoro|budoni/i },
  { region: "interlands", test: /seulo|mamoiada|orgosolo|bitti|nuoro|lollove|barbagia|supramonte|fonni|tonara|ottana|interno|inland/i },
];

export type BasketExperience = ExperienceCard & { region: string; page: string; location: string };

const STYLED_CARDS: StyledCard[] = [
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

function styledHref(card: StyledCard) {
  return card.href ?? `/${card.group}/${card.slug}`;
}

function findStyled(id: string) {
  return STYLED_CARDS.find((card) => id === `${card.group}:${card.slug}` || id === `${card.group}--${card.slug}`) ?? null;
}

function emptyBody() {
  return { lead: null, extra: null, modeLabel: null, mode: null, facts: [], included: [], notIncluded: [], itinerary: [], options: [], notes: [], other: [] };
}

function areaLabel(region: string, lang: SiteLang) {
  const zone = ZONES.find((item) => ZONE_REGION[item.id] === region);
  if (!zone) return "";
  const name = lang === "it" ? zone.it : zone.en;
  if (lang === "it") {
    if (region === "north") return "Nord Sardegna";
    if (region === "south") return "Sud Sardegna";
    if (region === "east") return "Est Sardegna";
    if (region === "west") return "Ovest Sardegna";
    if (region === "interlands") return "Entroterra";
  }
  if (region === "interlands") return "Inland Sardinia";
  return `${name} Sardinia`;
}

function packageRegions(pkg: SamplePackage) {
  if (pkg.zone) return [ZONE_REGION[pkg.zone]];
  const blob = [pkg.en.title, pkg.en.intro, pkg.it.title, pkg.it.intro, ...pkg.en.days.map((day) => `${day.title} ${day.text}`), ...pkg.it.days.map((day) => `${day.title} ${day.text}`)].join(" ");
  const found = AREA_WORDS.filter((item) => item.test.test(blob)).map((item) => item.region);
  return [...new Set(found)];
}

function cardShell( partial: Partial<BasketExperience> & Pick<BasketExperience, "id" | "title" | "category" | "image" | "page" | "location" | "region">): BasketExperience {
  return {
    gallery: partial.image ? [partial.image] : [],
    labels: { included: "", excluded: "", itinerary: "", options: "", notes: "", gallery: "" },
    body: emptyBody(),
    variants: [],
    ...partial,
  };
}

export function experienceById(id: string, lang: SiteLang): BasketExperience | null {
  if (id.startsWith("pkg:")) {
    const slug = id.slice(4) === "living-better-blue-zone" ? "longevity-in-sardinia" : id.slice(4);
    const pkg = packageBySlug(slug);
    if (!pkg) return null;
    const copy = lang === "it" ? pkg.it : pkg.en;
    const image = pkg.images[0] || packageStock(pkg.slug) || null;
    const regions = packageRegions(pkg);
    const location = regions.map((region) => areaLabel(region, lang)).filter(Boolean).join(" · ");
    return {
      id,
      title: copy.title,
      category: lang === "it" ? "Pacchetto" : "Package",
      image,
      gallery: pkg.images,
      labels: { included: "", excluded: "", itinerary: "", options: "", notes: "", gallery: "" },
      body: emptyBody(),
      variants: [],
      region: regions[0] || "",
      page: `${lang === "it" ? "/pacchetti" : "/packages"}/${pkg.slug}`,
      location,
    };
  }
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
  const styled = findStyled(id);
  if (styled) {
    const card = styledCard(styled, lang);
    const pin = card.body?.facts?.find((fact) => fact.icon === "pin")?.value?.trim() ?? "";
    return { ...card, id, region: "north", page: styledHref(styled), location: pin.length > 42 ? "" : pin };
  }
  const tour = TOURS.find((item) => item.id === id);
  if (tour) {
    const it = lang === "it";
    const title = it && tour.nameIt ? tour.nameIt : tour.name;
    const lead = it && tour.textIt ? tour.textIt : tour.text;
    return {
      id: tour.id,
      title,
      category: it ? "Fuoristrada" : "Off-road",
      image: tour.img,
      gallery: tour.photos?.length ? tour.photos : [tour.img],
      labels: { included: "", excluded: "", itinerary: "", options: "", notes: "", gallery: "" },
      body: {
        lead,
        extra: null,
        modeLabel: null,
        mode: null,
        facts: tour.facts
          .filter((fact) => fact.icon === "users")
          .map((fact) => ({ icon: "users" as const, label: it ? "Partecipanti" : "Participants", value: fact.label })),
        included: [],
        notIncluded: [],
        itinerary: [],
        options: [],
        notes: [],
        other: [],
      },
      variants: [],
      region: tour.area === "Gallura" ? "north" : tour.area === "Ogliastra" ? "east" : "interlands",
      page: tourHref(tour),
      location: tour.area || "",
    };
  }
  if (id.startsWith("event:")) {
    const event = EVENTS.find((item) => item.id === id.slice(6));
    if (!event) return null;
    const copy = lang === "it" ? event.it : event.en;
    const image = event.image || eventStock(event.id);
    return cardShell({
      id,
      title: copy.name,
      category: lang === "it" ? "Evento" : "Event",
      image,
      page: "/events",
      location: copy.place,
      region: "",
    });
  }
  if (id.startsWith("hotel:")) {
    const stay = STAYS.find((item) => item.id === id.slice(6));
    if (!stay) return null;
    const region = stay.area === "Inland" ? "interlands" : stay.area.toLowerCase();
    return cardShell({
      id,
      title: stay.name,
      category: lang === "it" ? "Soggiorno" : "Stay",
      image: stay.img,
      page: "/hotels",
      location: areaLabel(region, lang) || stay.area,
      region,
    });
  }
  if (id.startsWith("car:")) {
    const car = CARS.find((item) => item.id === id.slice(4));
    if (!car) return null;
    return cardShell({
      id,
      title: lang === "it" ? car.nameIt : car.name,
      category: lang === "it" ? "Noleggio auto" : "Rent a car",
      image: car.image,
      page: "/rent-a-car",
      location: lang === "it" ? "Sardegna" : "Sardinia",
      region: "",
    });
  }
  if (id === "transfer:private") {
    return cardShell({
      id,
      title: lang === "it" ? "Transfer privato" : "Private transfer",
      category: lang === "it" ? "Transfer" : "Transfer",
      image: "/transfers/opening.webp",
      page: "/private-transfers",
      location: lang === "it" ? "Sardegna" : "Sardinia",
      region: "",
    });
  }
  return null;
}

function listedMax(text: string | undefined) {
  const nums = (text || "").match(/\d+/g)?.map(Number).filter((n) => Number.isFinite(n) && n > 0) || [];
  if (!nums.length) return null;
  return Math.max(...nums);
}

/** Participants maximum from the experience data, or null when none is listed. */
export function listedMaxGuests(id: string, lang: SiteLang) {
  const tour = TOURS.find((item) => item.id === id);
  if (tour) return listedMax(tour.facts.find((fact) => fact.icon === "users")?.label);
  const item = experienceById(id, lang);
  const users = item?.body.facts.find((fact) => fact.icon === "users" || /participant|partecipant|guest|grupp/i.test(fact.label));
  return listedMax(users?.value || users?.label);
}

/** Real guest cap for a basket line. Off-road tours without a listed cap stay at 8, matching the detail page. */
export function maxGuestsFor(id: string, lang: SiteLang) {
  const listed = listedMaxGuests(id, lang);
  if (listed) return listed;
  const tour = TOURS.find((item) => item.id === id);
  if (tour) return maxGuestsFrom(tour.facts.find((fact) => fact.icon === "users")?.label, 8);
  return 12;
}
