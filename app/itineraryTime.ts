const CLOCK = String.raw`\d{1,2}[:.]\d{2}(?:\s*[AaPp]\.?[Mm]\.?)?`;

type Lang = "en" | "it";

function cleanClock(value: string) {
  return value.replace(/\./g, (dot, index, source) => (source[index - 1] === "." || /\d\.\d/.test(source) ? ":" : "")).replace(/\s+/g, " ").replace(/\s*([AaPp])\.?[Mm]\.?/i, (_, ap: string) => ` ${ap.toUpperCase()}M`).trim();
}

function tidy(value: string) {
  return value
    .replace(/\b(scheduled|previsto|prevista|expected|approximately|around|intorno|circa|for)\b/gi, " ")
    .replace(/\s{2,}/g, " ")
    .replace(/^[\s,;:–—-]+|[\s,;:–—-]+$/g, "")
    .replace(/\s+\./g, ".")
    .trim();
}

const ACTIVITIES: { re: RegExp; en: string; it: string }[] = [
  { re: /\b(return|rientro|ritorno|back to (?:the )?port|rientro al porto)\b/i, en: "RETURN", it: "RIENTRO" },
  { re: /\b(depart(?:ure)?|partenza|imbarco|salpa|set sail|si parte)\b/i, en: "DEPARTURE", it: "PARTENZA" },
  { re: /\b(possible stops?|swim(?:ming)?|snorkel(?:ling)?|soste(?:\s+possibili)?|bagno|bagnanti)\b/i, en: "SWIMMING STOPS", it: "SOSTE BAGNO" },
  { re: /\b(lunch|pranzo|aperitif|aperitivo|degustazione|tasting)\b/i, en: "LUNCH", it: "PRANZO" },
  { re: /\b(sail(?:ing)?|navigat(?:ion|e|ing)|navigazione)\b/i, en: "SAILING", it: "NAVIGAZIONE" },
  { re: /\b(transfer|trasferimento|pick[- ]?up)\b/i, en: "TRANSFER", it: "TRASFERIMENTO" },
  { re: /\b(meet(?:ing)?|ritrovo|welcome|arrivo|arriv(?:al|e))\b/i, en: "ARRIVAL", it: "ARRIVO" },
  { re: /\b(visit|visita|tour of|centro storico|historic)\b/i, en: "VISIT", it: "VISITA" },
  { re: /\b(walk|trek|hike|escursione|passeggiata|cammino)\b/i, en: "WALK", it: "CAMMINO" },
  { re: /\b(dinner|cena)\b/i, en: "DINNER", it: "CENA" },
  { re: /\b(breakfast|colazione)\b/i, en: "BREAKFAST", it: "COLAZIONE" },
  { re: /\b(workshop|laboratorio|weav(?:e|ing)|tessitura)\b/i, en: "WORKSHOP", it: "LABORATORIO" },
  { re: /\b(free time|tempo libero|rest day|giorno libero)\b/i, en: "FREE TIME", it: "TEMPO LIBERO" },
];

function lunchLabel(text: string, lang: Lang) {
  if (/\b(on board|a bordo| onboard)\b/i.test(text)) return lang === "it" ? "PRANZO A BORDO" : "ONBOARD LUNCH";
  if (/\b(aperitif|aperitivo)\b/i.test(text) && !/\b(lunch|pranzo)\b/i.test(text)) return lang === "it" ? "APERITIVO" : "APERITIF";
  if (/\b(tasting|degustazione)\b/i.test(text) && !/\b(lunch|pranzo)\b/i.test(text)) return lang === "it" ? "DEGUSTAZIONE" : "TASTING";
  return lang === "it" ? "PRANZO" : "LUNCH";
}

function fallbackActivity(text: string) {
  const cleaned = text
    .replace(/^\d+[).\s:-]+/, "")
    .replace(/\b(includes?|incluso)\b.*$/i, "")
    .replace(/[*:]+$/g, "")
    .trim();
  const headed = cleaned.match(/^([^:]{2,32}):/);
  if (headed) return headed[1].trim().toUpperCase();
  const words = cleaned.split(/\s+/).filter(Boolean);
  let label = "";
  for (const word of words) {
    const next = label ? `${label} ${word}` : word;
    if (next.length > 22) break;
    label = next;
    if (label.split(" ").length >= 3) break;
  }
  return label.toUpperCase();
}

export function activityLabel(text: string, lang: Lang) {
  const raw = text.replace(/\s+/g, " ").trim();
  if (!raw) return "";
  for (const rule of ACTIVITIES) {
    if (!rule.re.test(raw)) continue;
    if (rule.en === "LUNCH") return lunchLabel(raw, lang);
    return lang === "it" ? rule.it : rule.en;
  }
  return fallbackActivity(raw);
}

export function splitItineraryStop(text: string, index: number, lang: Lang) {
  const raw = text.replace(/\s+/g, " ").trim();
  const range = raw.match(new RegExp(`(?:between|tra le|dalle)\\s+(${CLOCK})\\s*(?:and|e)\\s+(?:le\\s+)?(${CLOCK})`, "i"))
    || raw.match(new RegExp(`(${CLOCK})\\s*[–-]\\s*(${CLOCK})`, "i"));
  let when = "";
  let rest = raw;
  if (range) {
    when = `${cleanClock(range[1])} – ${cleanClock(range[2])}`;
    rest = tidy(raw.replace(range[0], " ")) || raw;
  } else {
    const marked = raw.match(new RegExp(`(?:\\bat\\b|\\balle(?:\\s+ore)?\\b|\\bore\\b|\\baround\\b|\\bintorno alle\\b|\\bcirca(?:\\s+alle)?\\b)\\s+(${CLOCK})`, "i"));
    const leading = raw.match(new RegExp(`^(${CLOCK})\\b(?:\\s*[–—-]\\s*|\\s+)`));
    const trailing = raw.match(new RegExp(`\\b(${CLOCK})\\s*$`, "i"));
    const hit = marked || leading || trailing;
    if (hit) {
      when = cleanClock(hit[1]);
      rest = tidy(raw.replace(hit[0], " ")) || raw;
    }
  }
  const activity = activityLabel(`${raw} ${rest}`, lang);
  const desktop = when || activity;
  const mobile = when && activity ? `${when} · ${activity}` : (when || activity);
  return { when: desktop, time: when, activity, mobile, desktop, text: rest, index };
}

export function itineraryStopView(
  step: { time?: string; title: string; text?: string },
  index: number,
  lang: Lang,
) {
  const split = splitItineraryStop(step.title, index, lang);
  const time = (step.time || split.time || "").trim();
  const rawActivity = activityLabel(`${step.title} ${step.text || ""} ${split.text}`, lang) || split.activity;
  const titleNorm = split.text.replace(/\s+/g, " ").trim().toLowerCase();
  const labelNorm = rawActivity.replace(/\s+/g, " ").trim().toLowerCase();
  const repeats = !labelNorm || titleNorm === labelNorm || titleNorm.startsWith(labelNorm) || labelNorm.startsWith(titleNorm);
  const activity = repeats ? "" : rawActivity;
  const desktop = time || activity;
  const mobile = time && activity ? `${time} · ${activity}` : (time || activity);
  const detail = (step.text || "").replace(/\s+/g, " ").trim();
  const titleCore = titleNorm.replace(/[….]+$/g, "").trim();
  const detailNorm = detail.toLowerCase();
  const body = detail && detailNorm !== titleNorm && !(titleCore && (detailNorm.startsWith(titleCore) || titleCore.startsWith(detailNorm))) ? step.text : "";
  return { ...split, time, activity, desktop, mobile, title: split.text, detail: body };
}
