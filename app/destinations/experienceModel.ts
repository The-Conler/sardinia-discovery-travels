import data from "../../data/experiences-data.json";
import clientCopy from "../../data/experience-copy.json";
import type { DetailBody, ExperienceCard, FactRow } from "./north-sardinia/ExperienceBrowser";
import type { SiteLang } from "../siteLang";

export const EXPERIENCE_GROUPS = [
  { slug: "boat-tours", label: "Boat tour", labelIt: "Tour in barca" },
  { slug: "food-wine", label: "Food & Wine", labelIt: "Cibo e vino" },
  { slug: "culture-city-tours", label: "City tour", labelIt: "Tour della città" },
  { slug: "culture-artisan-crafts", label: "Artisan crafts", labelIt: "Artigianato" },
  { slug: "culture-historical-sites", label: "Historical sites", labelIt: "Siti storici" },
  { slug: "local-events", label: "Local events", labelIt: "Eventi locali" },
  { slug: "adventure", label: "Adventure", labelIt: "Avventura" },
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

type RegionId = "north" | "south" | "west" | "east" | "interlands" | "islands";

const REGION_PATTERNS: Record<RegionId, RegExp> = {
  north: /\b(north|nord)\b/i,
  south: /\b(south|sud)\b/i,
  west: /\b(west|ovest)\b/i,
  east: /\b(east|est)\b/i,
  interlands: /\b(interlands|entroterra|centro)\b|(?<!historic\s)(?<!city\s)\bcentre\b/i,
  islands: /\b(islands|isole)\b/i,
};

const LABEL_PREFIX = /^(breve descrizione|descrizione breve|short description|durata|dove|max|min|minimo|fascia oraria|fascia|stagionalit[aà]|partecipanti|persone|orario|orari|modalit[aà]|tipologia(?:\s+imbarcazione)?|porti di partenza(?:\s+per\s+imbarcazione)?|porto di partenza|porti|porto|location|descrizione|foto|consigli utili|destinazioni|destinations|non comprende|non include|cosa non include|cosa include|comprende|lingue disponibili|lingue)\s*:\s*/i;

const INTERNAL_VALUE = /original text|testo originale|possibil[ei]\s+partner|possible\s+partners?/i;

// Extractor notes and form-brief specs, not something to show a guest.
const META_COPY = /checkbox|specific request|within\s*\[x\]|\bthe doc\b|\bas written\b|\bnot specified\b|\bnon specificat|\bprices omitted\b|\bunclear\b|\btext garbled\b|\bempty in the doc\b|\bprice list\b|\bprice table\b|\bto be defined\b|\bda definire\b|\bto be filled\b|\bda compilare\b|\bto be inserted\b|\bda inserire\b|\bto be developed\b|\bda sviluppare\b/i;

const STOPWORDS = new Set(["north", "south", "west", "east", "nord", "sud", "est", "ovest", "centre", "centro", "interlands", "islands", "isole", "section", "checklist", "possible", "partners", "partner", "experience", "esperienza", "esperienze", "area", "with", "from", "dove", "durata", "min", "max", "modalita", "privata", "condivisa", "shared", "private", "half", "full", "guide", "guida", "mode", "stazzo", "stazzu"]);

export type Unattributable = { id: string; name: string; field: string; value: string; reason: string };

const unattributable: Unattributable[] = [];
const seenUnattributable = new Set<string>();

function noteUnattributable(item: Unattributable) {
  const key = `${item.id}|${item.field}|${item.value}`;
  if (seenUnattributable.has(key)) return;
  seenUnattributable.add(key);
  unattributable.push(item);
}

function regionsIn(value: string): RegionId[] {
  return (Object.keys(REGION_PATTERNS) as RegionId[]).filter((id) => REGION_PATTERNS[id].test(value));
}

function assignedRegion(line: string): RegionId | null {
  const explicit = line.match(/=\s*(north|south|west|east|interlands|islands|centre|centro|nord|sud|est|ovest)\b/i);
  if (explicit) {
    const word = explicit[1].toLowerCase();
    if (word === "centre" || word === "centro") return "interlands";
    if (word === "nord") return "north";
    if (word === "sud") return "south";
    if (word === "est") return "east";
    if (word === "ovest") return "west";
    return word as RegionId;
  }
  const hits = regionsIn(line);
  return hits.length === 1 ? hits[0] : null;
}

function tokens(value: string): string[] {
  return (value.toLowerCase().match(/[a-zàèéìòù]{5,}/g) ?? []).filter((word) => !STOPWORDS.has(word.normalize("NFD").replace(/\p{M}/gu, "")) && !STOPWORDS.has(word));
}

function clausesOf(raw: string): string[] {
  const parts: string[] = [];
  let current = "";
  let depth = 0;
  const source = raw.replace(/\s*;\s+/g, " / ");
  for (let i = 0; i < source.length; i += 1) {
    const ch = source[i];
    if (ch === "(") depth += 1;
    if (ch === ")") depth = Math.max(0, depth - 1);
    if (depth === 0 && source.slice(i, i + 3) === " / ") {
      if (current.trim()) parts.push(current.trim());
      current = "";
      i += 2;
      continue;
    }
    current += ch;
  }
  if (current.trim()) parts.push(current.trim());
  return parts;
}

function stripLabels(value: string): string {
  let next = value.trim();
  let prev = "";
  while (next && next !== prev) {
    prev = next;
    next = next.replace(LABEL_PREFIX, "").trim();
  }
  return next;
}

type HiddenCopy = { name: string; field: string; value: string };
const hiddenCopy: HiddenCopy[] = [];
const seenHidden = new Set<string>();
let recordHidden = false;

function noteHidden(name: string, field: string, value: string) {
  if (!recordHidden) return;
  const key = `${name}|${field}|${value}`;
  if (seenHidden.has(key)) return;
  seenHidden.add(key);
  hiddenCopy.push({ name, field, value });
}

function polish(value: string) {
  return value;
}

function normalizeClient(raw: string): string {
  let s = raw;
  s = s.replace(/\binlcuso\b/gi, "incluso");
  s = s.replace(/\bcambaire\b/gi, "cambiare");
  s = s.replace(/pomeriggioì/gi, "pomeriggio");
  s = s.replace(/tuto l[’']anno/gi, "tutto l'anno");
  s = s.replace(/ - SP - /g, " - ES - ");
  s = s.replace(/\bSP\b/g, "ES");
  s = s.replace(/supplier to be found:\s*[^.;/]+/gi, "");
  s = s.replace(/Optional extra: guide \(shared version\)/gi, "Optional extra: guide");
  s = s.replace(/Backhand:\s*it is possible to book the private experience\s*-\s*contact us/gi, "Private experience available on request — contact us");
  s = s.replace(/BACKHAND:\s*POSSIBILE PRENOTARE L'ESPERIENZA PRIVATA\s*-\s*CONTATTACI/gi, "Possibile prenotare l'esperienza privata — contattaci");
  s = s.replace(/\(sale price line\)/gi, "");
  s = s.replace(/\(template field\)/gi, "");
  s = s.replace(/The three tours are linked\s*-?\s*Dorgali/gi, "");
  s = s.replace(/I tre tour sono collegati-?\s*Dorgali/gi, "");
  s = s.replace(/Note:\s*push \(promote\) Is Fraccheras\.?/gi, "");
  s = s.replace(/Nota:\s*pompare Is Fraccheras\.?/gi, "");
  s = s.replace(/drop-down menu \([^)]*\)/gi, "");
  s = s.replace(/\(amount omitted\)/gi, "");
  s = s.replace(/\(yacht not on the[^)]*\)/gi, "");
  s = s.replace(/\/?\s*non a listino Drive\s*\/?/gi, "");
  s = s.replace(/\(stated right after the motorboat row\)/gi, "");
  s = s.replace(/\(empty in[^)]*\)/gi, "");
  s = s.replace(/,?\s*variable with possible surplus/gi, "");
  s = s.replace(/The duration may vary with possible surplus\.?/gi, "");
  s = s.replace(/La durata può variare con eventuale surplus\.?/gi, "");
  s = s.replace(/\s*subject to verification\/booking/gi, "");
  s = s.replace(/\(cost not covered\*+\)/gi, "(cost not covered)");
  s = s.replace(/\(done\)\s*/gi, "");
  s = s.replace(/\bThe usual ones\b/gi, "");
  s = s.replace(/\ble solite\b/gi, "");
  s = s.replace(/\b5\.\s*partecipanti\s*:\s*/gi, "");
  s = s.replace(/\bpartecipanti\s+(?=\d)/gi, "");
  s = s.replace(/\bporto(?:\/area|\s+[a-zàèéìòù]+)?\s*:\s*/gi, "");
  s = s.replace(/possibilit di integrai`on su rcihciesta0/gi, "possibilità di fare di più");
  s = s.replace(/6possibilita di fare di più/gi, "6, possibilità di fare di più");
  s = s.replace(/6possibilita di fare di piu/gi, "6, possibilità di fare di più");
  s = s.replace(/[-–]\s*leave the possibility open/gi, "");
  s = s.replace(/;\s*filter \+12\b/gi, "");
  s = s.replace(/\bfilter \+12\b/gi, "");
  s = s.replace(/\bfiltro \+12\b/gi, "");
  s = s.replace(/Can I change the times\?\s*Yes/gi, "Times can be changed");
  s = s.replace(/Can I change the times\?/gi, "Times can be changed");
  s = s.replace(/Posso cambiare (?:gli )?orari\?\s*S[iì]/gi, "Gli orari si possono cambiare");
  s = s.replace(/Posso cambiare (?:la )?durata\?\s*S[iì]/gi, "La durata si può cambiare");
  s = s.replace(/The tour will be modified[^.]*\.?/gi, "");
  s = s.replace(/Il tour subirà una modifica[^.]*\.?/gi, "");
  s = s.replace(/a meno che non si paghi[^.]*\.?/gi, "");
  s = s.replace(/piu prop\w+[^.]*\.?/gi, "");
  s = s.replace(/Rate calculated within 50 km[^.]*\.?/gi, "");
  s = s.replace(/Tariffa calcolata entro 50\s*km[^.]*\.?/gi, "");
  s = s.replace(/Alcuni fornitori, come:.*?offrono\s*/gi, "");
  s = s.replace(/variabile con eventuale surplus\.?/gi, "");
  s = s.replace(/variabile con surp\w+\.?/gi, "");
  s = s.replace(/\s*previa verifica\/prenotazione\.?/gi, "");
  s = s.replace(/Menu tendina\s*\/?\s*citytour caglairi\)?/gi, "");
  s = s.replace(/ESPERIENZA NORD\s*-?\s*/g, "");
  s = s.replace(/\*+/g, "");
  s = s.replace(/\bDriver\b/g, "driver");
  return s;
}

function scrubClient(raw: string, name = "", field = ""): string {
  raw = normalizeClient(raw);
  if (/checkbox|specific request|within\s*\[x\]/i.test(raw)) {
    noteHidden(name, field, raw.trim());
    return "";
  }
  const dropped: string[] = [];
  let textValue = raw.replace(/\(([^()]*)\)/g, (full, inner: string) => {
    if (!META_COPY.test(inner)) return full;
    const kept = inner
      .replace(/\bas written\b[^)]*/gi, "")
      .replace(/\b(?:the |drive )?price list\b[^)]*/gi, "")
      .replace(/\bprice table\b[^)]*/gi, "")
      .replace(/\bthe doc\b[^)]*/gi, "")
      .replace(/[()]/g, "")
      .trim()
      .replace(/^[,;:\-\s]+|[,;:\-\s]+$/g, "");
    dropped.push(full.trim());
    return kept && !META_COPY.test(kept) ? `(${kept})` : "";
  });
  const kept: string[] = [];
  for (const sentence of textValue.split(/(?<=\.)\s+/)) {
    const bits = clausesOf(sentence);
    const ok = bits.filter((bit) => {
      const piece = bit.trim();
      if (!piece) return false;
      if (META_COPY.test(piece)) {
        dropped.push(piece);
        return false;
      }
      return true;
    });
    if (ok.length) kept.push(ok.join("; "));
  }
  for (const piece of dropped) noteHidden(name, field, piece);
  if (!kept.length && dropped.length) noteHidden(name, field, raw.trim());
  const result = polish(kept.join(" ").replace(/\s{2,}/g, " ").replace(/\s+([),.])/g, "$1").trim());
  if (/\bas written\b|\bunclear\b|\bnon work\b|\bthe doc\b|\bnot specified\b/i.test(result)) {
    noteHidden(name, field, raw.trim());
    return "";
  }
  return result;
}

function cleanClauses(raw: string | null | undefined): string[] {
  if (!raw?.trim()) return [];
  const visible = scrubClient(raw);
  if (!visible) return [];
  const out: string[] = [];
  for (const clause of clausesOf(visible)) {
    if (INTERNAL_VALUE.test(clause)) continue;
    const cleaned = stripLabels(clause);
    if (!cleaned || INTERNAL_VALUE.test(cleaned) || /^[-–—./]+$/.test(cleaned)) continue;
    if (INTERNAL_VALUE.test(raw) && /^[-–]/.test(cleaned)) continue;
    const bare = cleaned.replace(/[()]/g, " ").replace(/\b(north|south|west|east|nord|sud|est|ovest|centre|centro|interlands|entroterra|islands|isole)\b/gi, "").replace(/[:\-–]/g, " ").trim();
    if (!bare || /^(destinazioni|destinations|luoghi|places|location|north|south|nord|sud|esperienza)$/i.test(bare)) continue;
    if (!out.some((item) => item.toLowerCase() === cleaned.toLowerCase())) out.push(cleaned);
  }
  return out;
}

function text(en: string | null | undefined, it: string | null | undefined, lang: Lang) {
  const chosen = lang === "it" ? it : en;
  const value = chosen?.trim();
  return value ? value : null;
}

type Tagged = { text: string; region: RegionId | null };

function tagClauses(raw: string | null | undefined, basis: string[]): Tagged[] {
  const clauses = cleanClauses(raw);
  const tagged = clauses.map((clause) => ({ text: clause, region: assignedRegion(clause) }));
  const known = new Map<string, RegionId>();
  for (const line of basis) {
    const region = assignedRegion(line);
    if (!region) continue;
    for (const token of tokens(line)) known.set(token, region);
  }
  for (const clause of tagged) {
    if (clause.region) {
      for (const token of tokens(clause.text)) known.set(token, clause.region);
    }
  }
  return tagged.map((clause) => {
    if (clause.region) return clause;
    const hits = new Set(tokens(clause.text).map((token) => known.get(token)).filter((region): region is RegionId => !!region));
    return hits.size === 1 ? { ...clause, region: [...hits][0] } : clause;
  });
}

function fieldForRegion(en: string | null | undefined, it: string | null | undefined, lang: Lang, region: RegionId, multi: boolean, basis: string[], entry: { id: string; name: string }, field: string): string | null {
  const raw = text(en, it, lang);
  if (!raw) return null;
  if (!multi) {
    const clauses = cleanClauses(raw);
    return clauses.length ? clauses.join(" · ") : null;
  }
  const tagged = tagClauses(raw, basis);
  const regionTagged = tagged.some((clause) => clause.region);
  if (!regionTagged) {
    if (tagged.length > 1) {
      noteUnattributable({ id: entry.id, name: entry.name, field, value: raw.trim(), reason: "Several values are joined together and none is marked with a region." });
      return null;
    }
    return tagged[0]?.text ?? null;
  }
  const mine = tagged.filter((clause) => clause.region === region).map((clause) => clause.text);
  for (const clause of tagged) {
    if (!clause.region) {
      noteUnattributable({ id: entry.id, name: entry.name, field, value: clause.text, reason: "This part sits beside region-specific values but is not marked with a region." });
    }
  }
  return mine.length ? mine.join(" · ") : null;
}

type Variant = Block & { label?: string | null; label_it?: string | null };
type Entry = Block & {
  id: string;
  name: string;
  group: string;
  group_slug: string;
  regions?: string[] | null;
  regions_basis?: string[] | null;
  variants?: Variant[] | null;
  image?: string | null;
  gallery?: string[] | null;
  /** Structured presentation for the boat experience page. Passed through as written. */
  detail?: unknown;
};

function localizeDetail(value: unknown, lang: Lang): unknown {
  if (Array.isArray(value)) return value.map((item) => localizeDetail(item, lang));
  if (!value || typeof value !== "object") return value;
  const record = value as Record<string, unknown>;
  if (typeof record.en === "string" && typeof record.it === "string" && Object.keys(record).every((key) => key === "en" || key === "it")) {
    return lang === "it" ? record.it : record.en;
  }
  const out: Record<string, unknown> = {};
  for (const [key, item] of Object.entries(record)) out[key] = localizeDetail(item, lang);
  return out;
}

const FACT_KEYS = ["duration", "times", "days", "period", "participants", "location", "meeting_point", "departure_port", "ports", "boat_types", "languages", "ages", "requirements", "what_to_bring", "operator"] as const;
type FactKey = (typeof FACT_KEYS)[number];

type Scope = {
  region: RegionId;
  multi: boolean;
  basis: string[];
  entry: { id: string; name: string };
  covered: Set<string>;
};

/** Empty boat-area pages. They only showed the generic banner, so they are not published. */
const REMOVED_BOAT_PAGES = new Set(["boat-alghero", "boat-asinara", "boat-baunei", "boat-cagliari", "boat-corsica", "boat-tavolara"]);

const entries = (data.experiences as unknown as Entry[]).filter((item) => !REMOVED_BOAT_PAGES.has(item.id));

function displayClause(clause: Tagged): string {
  return clause.region ? clause.text.replace(/^(north|south|west|east|nord|sud|est|ovest|centre|centro|interlands|islands|isole)\s*:\s*/i, "").trim() : clause.text;
}

function valueFor(en: string | null | undefined, it: string | null | undefined, lang: Lang, scope: Scope, field: string, splitByRegion: boolean): string | null {
  const raw = text(en, it, lang);
  if (!raw || scope.covered.has(field)) return null;
  const tagged = tagClauses(raw, scope.basis);
  if (!tagged.length) return null;
  const regionTagged = tagged.some((clause) => clause.region);
  const joined = tagged.map((clause) => clause.text).join(" · ");
  if (!scope.multi || !splitByRegion || !regionTagged) {
    if (scope.multi && regionsIn(joined).length > 1) {
      noteUnattributable({ id: scope.entry.id, name: scope.entry.name, field, value: raw.trim(), reason: "The text names more than one region and cannot be split between them." });
      return null;
    }
    return joined || null;
  }
  for (const clause of tagged) {
    if (!clause.region) {
      noteUnattributable({ id: scope.entry.id, name: scope.entry.name, field, value: clause.text, reason: "This part sits beside region-specific values but is not marked with a region." });
    }
  }
  const mine = tagged.filter((clause) => clause.region === scope.region).map(displayClause).filter(Boolean);
  return mine.length ? mine.join(" · ") : null;
}

function participantValue(facts: Facts, lang: Lang, scope: Scope): string | null {
  if (scope.covered.has("participants")) return null;
  const written = text(facts.participants, facts.participants_it, lang);
  const clauses = written ? cleanClauses(written) : [];
  const onlyRange = clauses.length > 0 && clauses.length <= 2 && clauses.every((clause) => /^(min|max)\b/i.test(clause) || /^\d+$/.test(clause));
  if (onlyRange && (facts.participants_min != null || facts.participants_max != null)) {
    const min = facts.participants_min;
    const max = facts.participants_max;
    if (min != null && max != null) return `Min ${min}, max ${max}`;
    if (min != null) return `Min ${min}`;
    return max != null ? `Max ${max}` : null;
  }
  if (written) return valueFor(facts.participants, facts.participants_it, lang, scope, "participants", true);
  const min = facts.participants_min;
  const max = facts.participants_max;
  if (min != null && max != null) return `Min ${min}, max ${max}`;
  if (min != null) return `Min ${min}`;
  if (max != null) return `Max ${max}`;
  return null;
}

function listFor(en: string[] | null | undefined, it: string[] | null | undefined, lang: Lang, scope: Scope, field: string): string[] {
  const chosen = (lang === "it" ? it : en)?.filter((item) => item.trim() && !INTERNAL_VALUE.test(item)) ?? [];
  const anyRegion = chosen.some((item) => assignedRegion(item));
  const out: string[] = [];
  for (const item of chosen) {
    const region = assignedRegion(item);
    if (scope.multi && region && region !== scope.region) continue;
    if (scope.multi && !region && anyRegion) {
      noteUnattributable({ id: scope.entry.id, name: scope.entry.name, field, value: item.trim(), reason: "This item sits beside region-specific items but is not marked with a region." });
      continue;
    }
    const cleaned = cleanClauses(item).join(" · ");
    if (cleaned) out.push(cleaned);
  }
  return out;
}

function otherRows(block: Block, lang: Lang, scope: Scope) {
  const rows: { label: string; value: string }[] = [];
  for (const row of block.other ?? []) {
    const label = row.label.trim();
    const value = text(row.value, row.value_it, lang);
    if (!label || !value) continue;
    if (/original|unlabelled|partner|internal|data gap/i.test(label) || INTERNAL_VALUE.test(value)) continue;
    if (/to be (developed|inserted|filled)|da (sviluppare|inserire|compilare)/i.test(value)) continue;
    const tagged = tagClauses(value, scope.basis);
    if (scope.multi && tagged.length > 1 && !tagged.some((clause) => clause.region)) {
      noteUnattributable({ id: scope.entry.id, name: scope.entry.name, field: label, value: value.trim(), reason: "Several values are joined together and none is marked with a region." });
      continue;
    }
    const shown = valueFor(row.value, row.value_it, lang, scope, label, true);
    if (shown) rows.push({ label, value: shown });
  }
  return rows;
}

const copyByKey = clientCopy as Record<string, { en?: string; it?: string }>;

function withClientCopy(lead: string | null, extra: string | null, lang: Lang, id: string, variantIndex?: number) {
  const row = copyByKey[variantIndex == null ? id : `${id}#${variantIndex}`];
  if (!row) return { lead, extra };
  const sentence = (row[lang] ?? "").trim();
  return { lead: sentence || null, extra: null };
}

function bodyFrom(block: Block, lang: Lang, scope: Scope, variantIndex?: number): DetailBody {
  const L = LABELS[lang];
  const facts = block.facts;
  const rows: FactRow[] = [];
  if (facts) {
    const times = valueFor(facts.times, facts.times_it, lang, scope, "times", true);
    const days = valueFor(facts.days, facts.days_it, lang, scope, "days", true);
    const period = valueFor(facts.period, facts.period_it, lang, scope, "period", true);
    if (times) rows.push({ icon: "clock", label: L.times, value: [times, days, period].filter(Boolean).join(" · ") });
    else {
      if (days) rows.push({ icon: "calendar", label: L.days, value: days });
      if (period) rows.push({ icon: "calendar", label: L.period, value: period });
    }
    const add = (icon: FactRow["icon"], label: string, value: string | null) => {
      if (value) rows.push({ icon, label, value });
    };
    add("timer", L.duration, valueFor(facts.duration, facts.duration_it, lang, scope, "duration", true));
    add("users", L.participants, participantValue(facts, lang, scope));
    add("globe", L.languages, valueFor(facts.languages, facts.languages_it, lang, scope, "languages", false));
    add("users", L.ages, valueFor(facts.ages, facts.ages_it, lang, scope, "ages", false));
    add("pin", L.location, valueFor(facts.location, facts.location_it, lang, scope, "location", true));
    add("pin", L.meeting, valueFor(facts.meeting_point, facts.meeting_point_it, lang, scope, "meeting_point", true));
    add("pin", L.departure, valueFor(facts.departure_port, facts.departure_port_it, lang, scope, "departure_port", true));
    add("pin", L.ports, valueFor(facts.ports, facts.ports_it, lang, scope, "ports", true));
    add("check", L.boats, valueFor(facts.boat_types, facts.boat_types_it, lang, scope, "boat_types", false));
    add("check", L.requirements, valueFor(facts.requirements, facts.requirements_it, lang, scope, "requirements", false));
    add("check", L.bring, valueFor(facts.what_to_bring, facts.what_to_bring_it, lang, scope, "what_to_bring", false));
  }
  const lead = valueFor(block.short_description, block.short_description_it, lang, scope, "short_description", false);
  const prose = valueFor(block.text, block.text_it, lang, scope, "text", false);
  const spoken = withClientCopy(lead, prose && prose !== lead ? prose : null, lang, scope.entry.id, variantIndex);
  const mode = valueFor(block.mode, block.mode_it, lang, scope, "mode", false);
  return {
    lead: spoken.lead,
    extra: spoken.extra,
    modeLabel: mode ? L.mode : null,
    mode,
    facts: rows,
    included: listFor(block.included, block.included_it, lang, scope, "included"),
    notIncluded: listFor(block.not_included, block.not_included_it, lang, scope, "not_included"),
    itinerary: listFor(block.itinerary, block.itinerary_it, lang, scope, "itinerary"),
    options: listFor(block.options, block.options_it, lang, scope, "options"),
    notes: listFor(block.notes, block.notes_it, lang, scope, "notes"),
    other: otherRows(block, lang, scope),
  };
}

function hasBody(body: DetailBody) {
  return Boolean(
    body.lead || body.extra || body.mode || body.facts.length || body.included.length || body.notIncluded.length
    || body.itinerary.length || body.options.length || body.notes.length || body.other.length,
  );
}

function variantHas(variant: Variant, key: FactKey) {
  const facts = variant.facts;
  if (!facts) return false;
  if (key === "participants") return Boolean(facts.participants || facts.participants_it || facts.participants_min != null || facts.participants_max != null);
  return Boolean(facts[key] || facts[`${key}_it` as keyof Facts]);
}

function variantRegion(variant: Variant, entry: Entry): RegionId | null {
  const regions = (entry.regions ?? []) as RegionId[];
  const blob = [variant.label, variant.label_it, variant.facts?.location, variant.facts?.location_it].filter(Boolean).join(" \n ");
  const hits = regionsIn(blob).filter((id) => regions.includes(id));
  if (hits.length === 1) return hits[0];
  const placeHits = new Set<RegionId>();
  for (const line of entry.regions_basis ?? []) {
    const region = assignedRegion(line);
    if (!region || !regions.includes(region)) continue;
    const lineTokens = new Set(tokens(line));
    if (tokens(blob).some((token) => lineTokens.has(token))) placeHits.add(region);
  }
  if (placeHits.size === 1) return [...placeHits][0];
  if (regions.length === 1) return regions[0];
  return null;
}

function variantLabel(variant: Variant, lang: Lang) {
  const raw = text(variant.label, variant.label_it, lang);
  const cleaned = raw ? cleanClauses(raw).join(" · ") : "";
  if (cleaned) return cleaned;
  const place = text(variant.facts?.location, variant.facts?.location_it, lang);
  const location = place ? cleanClauses(place).join(" · ") : "";
  if (location) return location;
  // A label that was only a region word still identifies the option after the business name is gone.
  if (raw && assignedRegion(raw)) return raw.split(":")[0].replace(/^(private|mode)\s*-\s*/i, "").trim();
  return null;
}

const PAGE_REGIONS: RegionId[] = ["north", "south", "west", "east", "interlands", "islands"];

export function cardsForRegion(region: string, lang: Lang): ExperienceCard[] {
  const page = region as RegionId;
  const labels = LABELS[lang];
  const base = data._meta.image_base_path;
  return entries
    .filter((item) => (item.regions ?? []).includes(page))
    .map((item) => {
      const group = EXPERIENCE_GROUPS.find((entry) => entry.slug === item.group_slug);
      const category = (lang === "it" ? group?.labelIt : group?.label) ?? item.group;
      const multi = (item.regions ?? []).length > 1;
      const basis = item.regions_basis ?? [];
      const scopeFor = (covered: Set<string>): Scope => ({ region: page, multi, basis, entry: { id: item.id, name: item.name }, covered });
      const shown = (item.variants ?? []).flatMap((variant, index) => {
        const where = variantRegion(variant, item);
        if (!where) {
          noteUnattributable({
            id: item.id,
            name: item.name,
            field: "variant",
            value: [variant.label, variant.label_it].filter(Boolean).join(" / "),
            reason: "The variant does not say which region it belongs to.",
          });
          return [];
        }
        if (where !== page) return [];
        const label = variantLabel(variant, lang);
        const body = bodyFrom(variant, lang, scopeFor(new Set()), index);
        return label && hasBody(body) ? [{ label, body }] : [];
      });
      const covered = new Set<string>();
      for (const variant of item.variants ?? []) {
        for (const key of FACT_KEYS) if (variantHas(variant, key)) covered.add(key);
      }
      return {
        sourceId: item.id,
        title: item.name,
        category,
        detail: item.detail ? localizeDetail(item.detail, lang) : null,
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
        body: bodyFrom(item, lang, scopeFor(covered)),
        variants: shown,
      };
    });
}

export function boatExperienceSlugs() {
  return entries.filter((item) => item.group_slug === "boat-tours").map((item) => item.id);
}

export function publicCatalog() {
  const out: Record<string, { en: ReturnType<typeof cardsForRegion>; it: ReturnType<typeof cardsForRegion> }> = {};
  for (const region of PAGE_REGIONS) out[region] = { en: cardsForRegion(region, "en"), it: cardsForRegion(region, "it") };
  return { regions: out };
}

export function groupsFor(cards: ExperienceCard[]) {
  const present = new Set(cards.map((card) => card.category));
  return EXPERIENCE_GROUPS.flatMap((group) => {
    if (present.has(group.label)) return [{ title: group.label }];
    if (present.has(group.labelIt)) return [{ title: group.labelIt }];
    return [];
  });
}

export function collectHiddenCopy(): HiddenCopy[] {
  hiddenCopy.length = 0;
  seenHidden.clear();
  recordHidden = true;
  const fields = ["notes", "notes_it", "options", "options_it", "included", "included_it", "not_included", "not_included_it", "itinerary", "itinerary_it", "text", "text_it", "short_description", "short_description_it", "mode", "mode_it"] as const;
  const visit = (block: Block & { label?: string | null }, name: string) => {
    for (const field of fields) {
      const value = block[field];
      if (typeof value === "string") scrubClient(value, name, field);
      else if (Array.isArray(value)) for (const item of value) if (item.trim()) scrubClient(item, name, field);
    }
    for (const row of block.other ?? []) {
      scrubClient(row.label, name, "other");
      if (row.value) scrubClient(row.value, name, row.label);
      if (row.value_it) scrubClient(row.value_it, name, row.label);
    }
    const facts = block.facts;
    if (!facts) return;
    for (const [key, value] of Object.entries(facts)) {
      if (typeof value === "string" && value.trim()) scrubClient(value, name, `facts.${key}`);
    }
  };
  for (const entry of entries) {
    visit(entry, entry.name);
    for (const variant of entry.variants ?? []) visit(variant, entry.name);
  }
  recordHidden = false;
  return hiddenCopy;
}

export function collectAttributionGaps(): Unattributable[] {
  unattributable.length = 0;
  seenUnattributable.clear();
  for (const region of PAGE_REGIONS) {
    cardsForRegion(region, "en");
    cardsForRegion(region, "it");
  }
  return unattributable;
}
