import { emptyData } from "../contact/contactData";
import { submitContactRequest } from "../contact/submit";
import { EVENTS } from "../events/events";
const SHOW_EVENTS = false; // Restore the Top Events summary line by setting this to true.
import { packageLabel } from "../pacchetti/packages";
import { CATEGORIES, textOf, type Lng } from "./options";
import { readBasket } from "../basket/store";
import { experienceById } from "../basket/lookup";

export function needsPhysicalLevel(plan: { categories: string[]; specs: string[] }) {
  return plan.categories.includes("natura")
    || plan.categories.includes("sport")
    || plan.specs.includes("snorkeling")
    || plan.specs.includes("guida_gae");
}

export const HOW_IDS = ["mode", "time", "level", "langs", "pace"] as const;
export type HowId = (typeof HOW_IDS)[number];

export function howQuestionIds(plan: { categories: string[]; specs: string[] }): HowId[] {
  return HOW_IDS.filter((id) => id !== "level" || needsPhysicalLevel(plan));
}

export type PlanState = {
  kind: string;
  arrival: string;
  departure: string;
  preferred: string;
  month: string;
  flex: string;
  flexWindow: string;
  nights: string;
  adults: number;
  children: number;
  childAges: string[];
  older: number;
  group: string;
  access: string[];
  arrivalPoint: string;
  transfer: string;
  chauffeurTrip: string;
  chauffeurPickup: string;
  chauffeurDate: string;
  chauffeurTime: string;
  chauffeurReturnDate: string;
  chauffeurReturnTime: string;
  chauffeurFrom: string;
  chauffeurTo: string;
  chauffeurAdults: number;
  chauffeurChildren: number;
  chauffeurSeatInfant: number;
  chauffeurSeatToddler: number;
  chauffeurBooster: number;
  chauffeurBike: number;
  stay: string;
  rooms: string;
  wishes: string[];
  diets: string[];
  allergies: string;
  cuisine: string[];
  categories: string[];
  specs: string[];
  events: string[];
  blueZone: boolean;
  areas: string[];
  places: string;
  mode: string;
  bands: string[];
  level: string;
  langs: string[];
  pace: string;
  budgetScope: string;
  budget: string;
  includes: string[];
  occasion: string;
  notes: string;
  packageSlug: string;
  name: string;
  email: string;
  phone: string;
  country: string;
  channel: string;
  language: string;
  privacy: boolean;
};

const en = (id: string) => textOf(id, "en");

function readableMonths(value: string) {
  const parts = value.split(",").map((part) => part.trim()).filter(Boolean);
  if (!parts.length || parts.some((part) => !/^\d{4}-\d{2}$/.test(part))) return value;
  return parts.map((part) => {
    const [year, month] = part.split("-").map(Number);
    return new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(new Date(year, month - 1, 1));
  }).join(", ");
}
const join = (ids: string[]) => ids.map(en).filter(Boolean).join(", ");

export function planSummary(p: PlanState): string {
  const lines: string[] = [];
  const row = (k: string, v: string) => {
    if (v.trim()) lines.push(`${k}: ${v.trim()}`);
  };
  row("Planning", en(p.kind));
  row("Package", packageLabel(p.packageSlug));
  if (typeof window !== "undefined") {
    const selected = readBasket().map((line) => {
      const item = experienceById(line.id, "en");
      const when = [line.date, line.period, line.people ? `${line.people} people` : ""].filter(Boolean).join(", ");
      return item ? `${item.title}${when ? ` (${when})` : ""}` : "";
    }).filter(Boolean);
    row("Selected experiences", selected.join("; "));
  }
  row("Arrival date", p.arrival);
  row("Departure date", p.departure);
  row("Preferred date", p.preferred);
  row("Month or rough timing", readableMonths(p.month));
  row("Flexibility", [en(p.flex), p.flexWindow ? en(p.flexWindow) : ""].filter(Boolean).join(", "));
  row("Nights", p.nights);
  row("Adults", String(p.adults));
  row("Children", p.children ? `${p.children} (ages ${p.childAges.filter(Boolean).join(", ")})` : "0");
  row("Older guests", p.older ? String(p.older) : "");
  row("Group", en(p.group));
  row("Accessibility", join(p.access));
  row("Arrival point", en(p.arrivalPoint));
  row("Transfer", en(p.transfer));
  if (p.transfer === "noleggio_conducente") {
    const trip = p.chauffeurTrip === "return" ? "Return" : p.chauffeurTrip === "oneway" ? "One-way" : "";
    const pickup = p.chauffeurPickup === "airport" ? "Airport" : p.chauffeurPickup === "hotel" ? "Hotel" : p.chauffeurPickup === "other" ? "Other" : "";
    row("Chauffeur trip", trip);
    row("Pickup type", pickup);
    row("Pickup date", p.chauffeurDate);
    row("Pickup time", p.chauffeurTime);
    if (p.chauffeurTrip === "return") {
      row("Return date", p.chauffeurReturnDate);
      row("Return time", p.chauffeurReturnTime);
    }
    row("Pickup location", p.chauffeurFrom);
    row("Drop-off location", p.chauffeurTo);
    row("Chauffeur adults", String(p.chauffeurAdults));
    row("Chauffeur children", String(p.chauffeurChildren));
    const extras = [
      p.chauffeurSeatInfant ? `Child seat (0–1 yr) × ${p.chauffeurSeatInfant}` : "",
      p.chauffeurSeatToddler ? `Child seat (3+ yr) × ${p.chauffeurSeatToddler}` : "",
      p.chauffeurBooster ? `Booster seat × ${p.chauffeurBooster}` : "",
      p.chauffeurBike ? `Bike box × ${p.chauffeurBike}` : "",
    ].filter(Boolean).join(", ");
    row("Chauffeur extras", extras);
  }
  row("Stay", en(p.stay));
  row("Stay wishes", join(p.wishes));
  row("Dietary needs", join(p.diets));
  row("Allergies", p.allergies);
  row("Cuisine", join(p.cuisine));
  for (const cat of CATEGORIES) {
    if (!p.categories.includes(cat.id)) continue;
    const picked = cat.items.filter((item) => p.specs.includes(item.id)).map((item) => item.en);
    row(cat.en, picked.length ? picked.join(", ") : "Selected");
  }
  if (SHOW_EVENTS) row("Events", p.events.map((id) => EVENTS.find((event) => event.id === id)?.en.name || id).join(", "));
  row("Blue Zone", p.blueZone ? "Yes" : "");
  row("Areas", join(p.areas));
  row("Places in mind", p.places);
  row("Private or shared", en(p.mode));
  row("Time of day", join(p.bands));
  if (needsPhysicalLevel(p)) row("Physical level", en(p.level));
  row("Guide languages", join(p.langs));
  row("Pace", en(p.pace));
  row("Total budget for the whole trip (EUR)", p.budget);
  row("Budget includes", join(p.includes));
  row("Occasion", en(p.occasion));
  row("Notes", p.notes);
  row("Country", p.country);
  row("Preferred contact", en(p.channel));
  row("Language", en(p.language));
  row("Privacy consent", p.privacy ? "Yes" : "No");
  return lines.join("\n");
}

/** Same delivery as the contact wizard: build the summary and hand it to submitContactRequest. */
export async function submitPlan(p: PlanState, uiLang: Lng) {
  const [firstName, ...rest] = p.name.trim().split(/\s+/);
  const summary = planSummary(p);
  const replyVia = p.channel === "whatsapp" ? "whatsapp" : "email";
  return submitContactRequest({
    ...emptyData,
    mode: "guided",
    firstName: firstName || "",
    lastName: rest.join(" "),
    email: p.email.trim(),
    phone: p.phone.trim(),
    country: p.country.trim(),
    replyVia,
    adults: p.adults,
    children: p.children,
    childAges: p.childAges,
    tripArrival: p.arrival || p.preferred,
    tripDeparture: p.departure,
    datesFlexible: p.flex === "flex" || p.flex === "idea",
    datesNote: [p.month, p.flex ? en(p.flex) : ""].filter(Boolean).join(" · "),
    budget: p.budget.trim(),
    message: `Plan your trip (${uiLang})\n\n${summary}`,
    interests: p.categories,
    stayType: p.stay,
    stayAmenities: p.wishes,
    needs: p.diets,
    celebration: p.occasion === "none" ? "" : p.occasion,
  });
}
