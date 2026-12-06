import data from "../../data/experiences-data.json";
import type { DetailBody, ExperienceCard, FactRow } from "./north-sardinia/ExperienceBrowser";
import type { SiteLang } from "../siteLang";

export const EXPERIENCE_GROUPS = [
  { slug: "boat-tours", label: "Boat tour" },
  { slug: "food-wine", label: "Food & Wine" },
  { slug: "culture-city-tours", label: "City tour" },
  { slug: "culture-artisan-crafts", label: "Artisan crafts" },
  { slug: "culture-historical-sites", label: "Historical sites" },
  { slug: "local-events", label: "Local events" },
  { slug: "adventure", label: "Adventure" },
] as const;

type Lang = SiteLang;

type Facts = {
  duration: string | null;
  duration_it?: string | null;
  times: string | null;
  times_it?: string | null;
  days: string | null;
  days_it?: string | null;
  period: string | null;
  period_it?: string | null;
  participants: string | null;
  participants_it?: string | null;
  participants_min?: number | null;
  participants_max?: number | null;
  location: string | null;
  location_it?: string | null;
  meeting_point: string | null;
  meeting_point_it?: string | null;
  departure_port: string | null;
  departure_port_it?: string | null;
  ports: string | null;
  ports_it?: string | null;
  boat_types: string | null;
  boat_types_it?: string | null;
  languages: string | null;
  languages_it?: string | null;
  ages: string | null;
  ages_it?: string | null;
  requirements: string | null;
  requirements_it?: string | null;
  what_to_bring: string | null;
  what_to_bring_it?: string | null;
  operator: string | null;
  operator_it?: string | null;
};

type Block = {
  short_description?: string | null;
  short_description_it?: string | null;
  text?: string | null;
  text_it?: string | null;
  mode?: string | null;
  mode_it?: string | null;
  included?: string[] | null;
  included_it?: string[] | null;
  not_included?: string[] | null;
  not_included_it?: string[] | null;
  itinerary?: string[] | null;
  itinerary_it?: string[] | null;
  notes?: string[] | null;
  notes_it?: string[] | null;
  options?: string[] | null;
  options_it?: string[] | null;
  facts?: Facts | null;
  other?: { label: string; value: string; value_it?: string | null }[] | null;
};

const LABELS = {
  en: {
    times: "Start times",
    days: "Days",
    period: "Period",
    duration: "Duration",
    participants: "Participants",
    languages: "Languages",
    ages: "Ages",
    location: "Location",
    meeting: "Meeting point",
    departure: "Departure port",
    ports: "Ports",
    boats: "Boat types",
    requirements: "Requirements",
    bring: "What to bring",
    operator: "Operator",
    mode: "How it works",
    included: "What's included",
    excluded: "Not included",
    itinerary: "Itinerary",
    options: "Options",
    notes: "Notes",
    gallery: "Gallery",
  },
  it: {
    times: "Orari",
    days: "Giorni",
    period: "Periodo",
    duration: "Durata",
    participants: "Partecipanti",
    languages: "Lingue",
    ages: "Età",
    location: "Luogo",
    meeting: "Punto d'incontro",
    departure: "Porto di partenza",
    ports: "Porti",
    boats: "Tipi di barca",
    requirements: "Requisiti",
    bring: "Cosa portare",
    operator: "Operatore",
    mode: "Come funziona",
    included: "Cosa include",
    excluded: "Non incluso",
    itinerary: "Itinerario",
    options: "Opzioni",
    notes: "Note",
    gallery: "Galleria",
  },
} as const;

function text(en: string | null | undefined, it: string | null | undefined, lang: Lang) {
  const chosen = lang === "it" && it && it.trim() ? it : en;
  const value = chosen?.trim();
  return value ? value : null;
}

function list(en: string[] | null | undefined, it: string[] | null | undefined, lang: Lang) {
  const chosen = lang === "it" && it && it.some((item) => item.trim()) ? it : en;
  return (chosen ?? []).map((item) => item.trim()).filter(Boolean);
}

function participants(facts: Facts, lang: Lang) {
  const written = text(facts.participants, facts.participants_it, lang);
  if (written) return written;
  const min = facts.participants_min;
  const max = facts.participants_max;
  if (min != null && max != null) return `Min ${min}, max ${max}`;
  if (min != null) return `Min ${min}`;
  if (max != null) return `Max ${max}`;
  return null;
}

function bodyFrom(block: Block, lang: Lang): DetailBody {
  const L = LABELS[lang];
  const facts = block.facts;
  const rows: FactRow[] = [];
  if (facts) {
    const times = text(facts.times, facts.times_it, lang);
    const days = text(facts.days, facts.days_it, lang);
    const period = text(facts.period, facts.period_it, lang);
    if (times) rows.push({ icon: "clock", label: L.times, value: [times, days, period].filter(Boolean).join(" · ") });
    else {
      if (days) rows.push({ icon: "calendar", label: L.days, value: days });
      if (period) rows.push({ icon: "calendar", label: L.period, value: period });
    }
    const add = (icon: FactRow["icon"], label: string, value: string | null) => {
      if (value) rows.push({ icon, label, value });
    };
    add("timer", L.duration, text(facts.duration, facts.duration_it, lang));
    add("users", L.participants, participants(facts, lang));
    add("globe", L.languages, text(facts.languages, facts.languages_it, lang));
    add("users", L.ages, text(facts.ages, facts.ages_it, lang));
    add("pin", L.location, text(facts.location, facts.location_it, lang));
    add("pin", L.meeting, text(facts.meeting_point, facts.meeting_point_it, lang));
    add("pin", L.departure, text(facts.departure_port, facts.departure_port_it, lang));
    add("pin", L.ports, text(facts.ports, facts.ports_it, lang));
    add("check", L.boats, text(facts.boat_types, facts.boat_types_it, lang));
    add("check", L.requirements, text(facts.requirements, facts.requirements_it, lang));
    add("check", L.bring, text(facts.what_to_bring, facts.what_to_bring_it, lang));
    add("users", L.operator, text(facts.operator, facts.operator_it, lang));
  }
  const lead = text(block.short_description, block.short_description_it, lang);
  const prose = text(block.text, block.text_it, lang);
  const mode = text(block.mode, block.mode_it, lang);
  return {
    lead,
    extra: prose && prose !== lead ? prose : null,
    modeLabel: mode ? L.mode : null,
    mode,
    facts: rows,
    included: list(block.included, block.included_it, lang),
    notIncluded: list(block.not_included, block.not_included_it, lang),
    itinerary: list(block.itinerary, block.itinerary_it, lang),
    options: list(block.options, block.options_it, lang),
    notes: list(block.notes, block.notes_it, lang),
    other: (block.other ?? [])
      .map((row) => ({ label: row.label.trim(), value: text(row.value, row.value_it, lang) ?? "" }))
      .filter((row) => row.label && row.value),
  };
}

function hasBody(body: DetailBody) {
  return Boolean(
    body.lead || body.extra || body.mode || body.facts.length || body.included.length || body.notIncluded.length
    || body.itinerary.length || body.options.length || body.notes.length || body.other.length,
  );
}

export function cardsForRegion(region: string, lang: Lang): ExperienceCard[] {
  const labels = LABELS[lang];
  const base = data._meta.image_base_path;
  return data.experiences
    .filter((item) => (item.regions ?? []).includes(region))
    .map((item) => {
      const category = EXPERIENCE_GROUPS.find((group) => group.slug === item.group_slug)?.label ?? item.group;
      const variants = (item.variants ?? [])
        .map((variant) => ({ label: text(variant.label, variant.label_it, lang) ?? variant.label, body: bodyFrom(variant, lang) }))
        .filter((variant) => variant.label && hasBody(variant.body));
      return {
        title: item.name,
        category,
        image: item.image ? `${base}${item.image}` : null,
        gallery: (item.gallery ?? []).map((file) => `${base}${file}`),
        labels: {
          included: labels.included,
          excluded: labels.excluded,
          itinerary: labels.itinerary,
          options: labels.options,
          notes: labels.notes,
          gallery: labels.gallery,
        },
        body: bodyFrom(item, lang),
        variants,
      };
    });
}

export function groupsFor(cards: ExperienceCard[]) {
  const present = new Set(cards.map((card) => card.category));
  return EXPERIENCE_GROUPS.filter((group) => present.has(group.label)).map((group) => ({ title: group.label }));
}
