import { extraFieldsFor } from "../basket/fields";
import { experienceById, maxGuestsFor } from "../basket/lookup";
import { submitExperienceRequest, type RequestLine } from "../basket/submit";
import type { SiteLang } from "../siteLang";
import { quoteAvailability } from "./quote";

type Contact = {
  name: string;
  email: string;
  phone: string;
  country: string;
  channel: "" | "email" | "phone" | "whatsapp";
  notes: string;
  privacy: boolean;
};

type LineSeed = {
  id: string;
  title: string;
  page?: string;
  date: string;
  period: string;
  people: number;
  answers?: Record<string, string>;
};

function lineFrom(seed: LineSeed, lang: SiteLang): RequestLine {
  const item = experienceById(seed.id, lang);
  const max = maxGuestsFor(seed.id, lang);
  const answers = extraFieldsFor(seed.id).map((field) => {
    const value = seed.answers?.[field.id] || "";
    const option = field.options.find((entry) => entry.value === value);
    return { id: field.id, label: lang === "it" ? field.label.it : field.label.en, value: option ? (lang === "it" ? option.it : option.en) : value };
  });
  const known = new Set(answers.map((item) => item.id));
  for (const [id, value] of Object.entries(seed.answers || {})) {
    if (!value.trim() || known.has(id)) continue;
    answers.push({ id, label: id, value });
  }
  return {
    id: seed.id,
    title: item?.title || seed.title,
    page: item?.page || seed.page || "",
    date: seed.date,
    period: seed.period,
    people: Math.min(max, Math.max(1, seed.people)),
    answers,
  };
}

export async function submitAvailabilityState(state: Record<string, unknown>, lang: "en" | "it", mode: "experience" | "basket") {
  const contact = (state.contact || {}) as Contact;
  const locale: SiteLang = lang;
  let lines: RequestLine[] = [];
  if (mode === "basket") {
    const raw = (state.lines || []) as LineSeed[];
    lines = raw.map((line) => lineFrom(line, locale));
  } else {
    const quote = quoteAvailability({
      date: String(state.date || ""),
      people: Number(state.people) || 1,
      exclusive: Boolean(state.exclusive),
      perPerson: Boolean(state.perPerson),
      rates: (state.rates || []) as never,
    }, lang);
    const answers: Record<string, string> = { ...((state.answers || {}) as Record<string, string>) };
    const it = lang === "it";
    if (state.choiceLabel) answers[it ? "Barca" : "Boat"] = String(state.choiceLabel);
    if (state.departure) answers[it ? "Partenza" : "Departure"] = String(state.departure);
    if (state.rates && (state.rates as unknown[]).length) {
      answers[it ? "Persone" : "Guests"] = String(state.people || 1);
      answers[it ? "Esclusiva" : "Exclusive"] = quote.exclusiveOn ? (it ? "Sì" : "Yes") : (it ? "No" : "No");
      if (quote.text) answers[it ? "Stima" : "Estimate"] = quote.text;
      if (state.confirmNote) answers[it ? "Nota" : "Note"] = String(state.confirmNote);
    } else if (state.departure) {
      answers[it ? "Partenza" : "Departure"] = String(state.departure);
    }
    lines = [lineFrom({
      id: String(state.id || ""),
      title: String(state.title || ""),
      page: String(state.page || ""),
      date: String(state.date || ""),
      period: "",
      people: Number(state.people) || 1,
      answers,
    }, locale)];
  }
  const result = await submitExperienceRequest({
    name: contact.name || "",
    email: contact.email || "",
    phone: contact.phone || "",
    country: contact.country || "",
    channel: contact.channel || "",
    notes: contact.notes || "",
    privacy: Boolean(contact.privacy),
    lang: locale,
    lines,
  });
  if (!result.ok) return result;
  return { ok: true as const, summary: lines.map((line) => `${line.title} · ${line.date || line.period} · ${line.people}`).join("\n") };
}
