import type { AvailRate } from "./open";

export function rateFor(iso: string, rates: AvailRate[]) {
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

export function euro(value: number, lang: "en" | "it") {
  return new Intl.NumberFormat(lang === "it" ? "it-IT" : "en-GB", { style: "currency", currency: "EUR", maximumFractionDigits: 0 }).format(value);
}

export function quoteAvailability(state: {
  date?: string;
  people?: number;
  exclusive?: boolean;
  perPerson?: boolean;
  rates?: AvailRate[];
}, lang: "en" | "it") {
  const rates = state.rates || [];
  if (!state.date || !rates.length) return { estimate: null as number | null, text: "", noRate: false, exclusiveOn: Boolean(state.exclusive) || !state.perPerson };
  const rate = rateFor(state.date, rates);
  const exclusiveOn = Boolean(state.exclusive) || !state.perPerson;
  if (!rate) return { estimate: null, text: "", noRate: true, exclusiveOn };
  const people = Math.max(1, Number(state.people) || 1);
  const estimate = exclusiveOn ? (rate.private ?? null) : (rate.adult ?? 0) * people;
  return {
    estimate,
    text: estimate != null ? euro(estimate, lang) : "",
    noRate: estimate == null,
    exclusiveOn,
  };
}
