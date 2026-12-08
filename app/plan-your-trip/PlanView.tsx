"use client";

import { useEffect, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { useSiteLang } from "../siteLang";
import { EVENTS } from "../events/events";
import {
  ACCESS, AREAS, ARRIVALS, BANDS, BUDGET_BASIS, CATEGORIES, CHANNELS, CUISINE, DIETS, FLEX, GROUPS,
  INCLUDES, LANGS, LEVELS, MODES, OCCASIONS, PACE, STAYS, TRANSFERS, WISHES, label,
} from "./options";
import { packageBySlug } from "../pacchetti/packages";
import { submitPlan, type PlanState } from "./submit";

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const COPY = {
  en: {
    step: (n: number, total: number) => `Step ${n} of ${total}`,
    back: "Back", next: "Next", send: "Send request", sending: "Sending",
    kindTitle: "What are you planning?",
    kindSub: "Choose the kind of trip you have in mind.",
    kindNote: "We'll tailor the next questions to your choice.",
    kindHoliday: "Full holiday",
    kindHolidayText: "A trip of several days to experience the whole of Sardinia.",
    kindBreak: "Weekend / 2–3 days",
    kindBreakText: "A short escape to discover the best of the island.",
    kindOne: "A single experience",
    kindOneText: "A tailored activity or experience, within a day.",
    tagDays: "Several days",
    tagBreak: "2–3 days",
    tagDay: "Same day",
    datesTitle: "Dates",
    datesSub: "Exact dates, or a month if you are not sure yet.",
    singleDates: "Preferred date",
    singleDatesSub: "A date, a month, or mark it as just an idea.",
    arrival: "Arrival", departure: "Departure", preferred: "Preferred date",
    month: "Month, or a rough period", monthPh: "For example a month, or flexible",
    flex: "Flexibility", nights: "Number of nights",
    travellersTitle: "Travellers",
    adults: "Adults", children: "Children", childAge: (n: number) => `Child ${n} age`,
    older: "Older guests", group: "Group",
    access: "Mobility, families, older guests, pets",
    arrivalTitle: "Arrival",
    arrivalSub: "Where you land, and whether you need a transfer.",
    point: "Airport, port, or already here", transfer: "Transfer",
    stayTitle: "Stay", rooms: "Rooms needed", wishes: "Wishes",
    foodTitle: "Food", foodOptional: "Optional for a single experience.",
    diets: "Dietary needs", allergies: "Allergies", allergiesPh: "Write any allergy here",
    cuisine: "Cuisine",
    doTitle: "What you want to do",
    doSub: "Pick a category to see its options.",
    events: "Top Events", blue: "Blue Zone", areas: "Areas of Sardinia",
    places: "Places you already have in mind",
    seeEvents: "See Top Events", seeBlue: "See the Blue Zone", seeAbout: "See About Sardinia",
    howTitle: "How would you like to travel?",
    howSub: "Tell us how you would like to experience Sardinia.",
    mode: "Private or shared", time: "Time of day", level: "Physical level",
    guides: "Guide languages", pace: "Pace",
    modeSub: "Choose the way of travelling you prefer.",
    timeSub: "When you prefer to be out.",
    levelSub: "How much effort you want.",
    guideSub: "Languages your guide can use.",
    paceSub: "The rhythm of the days.",
    budgetTitle: "Budget and contact",
    basis: "Budget is", amount: "Amount (EUR)",
    includes: "What it includes", occasion: "Occasion", notes: "Anything else",
    name: "Name", email: "Email", phone: "Phone / WhatsApp", country: "Country",
    channel: "Preferred contact", language: "Language",
    privacy: "I have read the privacy notice and agree to the processing of my personal data to prepare this trip request (EU Regulation 2016/679).",
    needKind: "Choose what you are planning.",
    needDates: "Add dates, or a month.",
    needDateOrder: "The departure date is before the arrival date.",
    needPeople: "Add at least one adult.",
    needAges: "Add an age for each child.",
    needName: "Add your name.",
    needEmail: "Add a valid email.",
    needPrivacy: "The privacy consent is required to send.",
    thanks: "Thank you.",
    thanksSub: "We have your trip request.",
    home: "Back to the homepage",
  },
  it: {
    step: (n: number, total: number) => `Passo ${n} di ${total}`,
    back: "Indietro", next: "Avanti", send: "Invia richiesta", sending: "Invio",
    kindTitle: "Cosa stai organizzando?",
    kindSub: "Scegli la tipologia di viaggio che hai in mente.",
    kindNote: "Personalizzeremo le prossime domande in base alla tua scelta.",
    kindHoliday: "Vacanza completa",
    kindHolidayText: "Un viaggio di più giorni per vivere la Sardegna a tutto tondo.",
    kindBreak: "Weekend / 2–3 giorni",
    kindBreakText: "Una breve fuga per scoprire il meglio dell'isola.",
    kindOne: "Una singola esperienza",
    kindOneText: "Un'attività o un'esperienza su misura, in giornata.",
    tagDays: "Più giorni",
    tagBreak: "2–3 giorni",
    tagDay: "In giornata",
    datesTitle: "Date",
    datesSub: "Date precise, oppure un mese se non sei ancora sicuro.",
    singleDates: "Data preferita",
    singleDatesSub: "Una data, un mese, oppure segnala che è solo un'idea.",
    arrival: "Arrivo", departure: "Partenza", preferred: "Data preferita",
    month: "Mese, o un periodo indicativo", monthPh: "Per esempio un mese, o flessibile",
    flex: "Flessibilità", nights: "Numero di notti",
    travellersTitle: "Viaggiatori",
    adults: "Adulti", children: "Bambini", childAge: (n: number) => `Età bambino ${n}`,
    older: "Ospiti anziani", group: "Gruppo",
    access: "Mobilità, famiglie, ospiti anziani, animali",
    arrivalTitle: "Arrivo",
    arrivalSub: "Dove arrivi, e se ti serve un transfer.",
    point: "Aeroporto, porto, o già qui", transfer: "Transfer",
    stayTitle: "Soggiorno", rooms: "Camere necessarie", wishes: "Preferenze",
    foodTitle: "Cibo", foodOptional: "Facoltativo per una singola esperienza.",
    diets: "Esigenze alimentari", allergies: "Allergie", allergiesPh: "Scrivi qui eventuali allergie",
    cuisine: "Cucina",
    doTitle: "Cosa vuoi fare",
    doSub: "Scegli una categoria per vedere le opzioni.",
    events: "Top Eventi", blue: "La Blue Zone", areas: "Zone della Sardegna",
    places: "Luoghi che hai già in mente",
    seeEvents: "Vedi i Top Eventi", seeBlue: "Vedi la Blue Zone", seeAbout: "Vedi Scopri la Sardegna",
    howTitle: "Come preferisci viaggiare?",
    howSub: "Raccontaci come ti piacerebbe vivere la tua esperienza in Sardegna.",
    mode: "Privata o condivisa", time: "Fascia oraria", level: "Livello fisico",
    guides: "Lingue della guida", pace: "Ritmo",
    modeSub: "Scegli la modalità di viaggio che preferisci.",
    timeSub: "Quando preferisci uscire.",
    levelSub: "Quanto sforzo vuoi.",
    guideSub: "Lingue in cui la guida può accompagnarti.",
    paceSub: "Il ritmo delle giornate.",
    budgetTitle: "Budget e contatto",
    basis: "Il budget è", amount: "Importo (EUR)",
    includes: "Cosa comprende", occasion: "Occasione", notes: "Altro",
    name: "Nome", email: "Email", phone: "Telefono / WhatsApp", country: "Paese",
    channel: "Contatto preferito", language: "Lingua",
    privacy: "Ho letto l'informativa privacy e acconsento al trattamento dei miei dati personali per preparare questa richiesta di viaggio (Regolamento UE 2016/679).",
    needKind: "Scegli cosa stai organizzando.",
    needDates: "Aggiungi le date, oppure un mese.",
    needDateOrder: "La partenza è prima dell'arrivo.",
    needPeople: "Aggiungi almeno un adulto.",
    needAges: "Aggiungi l'età di ogni bambino.",
    needName: "Aggiungi il nome.",
    needEmail: "Aggiungi un'email valida.",
    needPrivacy: "Il consenso privacy è necessario per inviare.",
    thanks: "Grazie.",
    thanksSub: "Abbiamo la tua richiesta di viaggio.",
    home: "Torna alla homepage",
  },
} as const;

type StepId = "kind" | "dates" | "travellers" | "arrival" | "stay" | "food" | "do" | "how" | "budget";

const FULL: StepId[] = ["kind", "dates", "travellers", "arrival", "stay", "food", "do", "how", "budget"];
const SINGLE: StepId[] = ["kind", "dates", "travellers", "do", "how", "food", "budget"];

const empty = (): PlanState => ({
  kind: "", arrival: "", departure: "", preferred: "", month: "", flex: "", nights: "",
  adults: 2, children: 0, childAges: [], older: 0, group: "", access: [],
  arrivalPoint: "", transfer: "", stay: "", rooms: "", wishes: [],
  diets: [], allergies: "", cuisine: [],
  categories: [], specs: [], events: [], blueZone: false, areas: [], places: "",
  mode: "", bands: [], level: "", langs: [], pace: "",
  budgetScope: "", budget: "", includes: [], occasion: "", notes: "",
  packageSlug: "",
  name: "", email: "", phone: "", country: "", channel: "", language: "", privacy: false,
});

function stepsFor(kind: string): StepId[] {
  return kind === "experience" ? SINGLE : FULL;
}

function hasTiming(p: PlanState) {
  if (p.kind === "experience") return Boolean(p.preferred || p.month.trim() || p.flex === "idea");
  return Boolean((p.arrival && p.departure) || p.month.trim());
}

export function PlanView() {
  const lang = useSiteLang();
  const t = COPY[lang];
  const [plan, setPlan] = useState<PlanState>(empty);
  const [step, setStep] = useState<StepId>("kind");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [barReady, setBarReady] = useState(false);

  useEffect(() => { setBarReady(true); }, []);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const kind = q.get("kind") || "";
    const when = (q.get("when") || "").trim();
    const people = Number(q.get("people"));
    const budget = (q.get("budget") || "").trim();
    const packageSlug = (q.get("package") || "").trim();
    const known = kind === "holiday" || kind === "break" || kind === "experience";
    setPlan((current) => ({
      ...current,
      packageSlug: packageBySlug(packageSlug) ? packageSlug : current.packageSlug,
      kind: known ? kind : current.kind,
      ...(when ? (DATE.test(when) ? (kind === "experience" ? { preferred: when } : { arrival: when }) : { month: when }) : {}),
      adults: Number.isFinite(people) && people >= 1 ? Math.min(40, Math.round(people)) : current.adults,
      budget: budget || current.budget,
    }));
  }, []);

  useEffect(() => {
    setPlan((current) => current.language ? current : { ...current, language: lang });
  }, [lang]);

  const flow = stepsFor(plan.kind);
  const index = Math.max(0, flow.indexOf(step));
  const single = plan.kind === "experience";

  const patch = (partial: Partial<PlanState>) => setPlan((current) => ({ ...current, ...partial }));

  const toggle = (key: "access" | "wishes" | "diets" | "cuisine" | "bands" | "langs" | "areas" | "includes" | "events" | "specs", id: string) => {
    setPlan((current) => {
      const list = current[key];
      return { ...current, [key]: list.includes(id) ? list.filter((item) => item !== id) : [...list, id] };
    });
  };

  const toggleCategory = (id: string) => {
    setPlan((current) => {
      const on = current.categories.includes(id);
      const cat = CATEGORIES.find((item) => item.id === id);
      const drop = new Set(cat?.items.map((item) => item.id) ?? []);
      return {
        ...current,
        categories: on ? current.categories.filter((item) => item !== id) : [...current.categories, id],
        specs: on ? current.specs.filter((item) => !drop.has(item)) : current.specs,
      };
    });
  };

  const problem = (): string => {
    if (step === "kind" && !plan.kind) return t.needKind;
    if (step === "dates") {
      if (plan.arrival && plan.departure && plan.departure < plan.arrival) return t.needDateOrder;
      if (!hasTiming(plan)) return t.needDates;
    }
    if (step === "travellers") {
      if (plan.adults < 1) return t.needPeople;
      if (plan.children > 0 && plan.childAges.slice(0, plan.children).some((age) => !age.trim())) return t.needAges;
    }
    if (step === "budget") {
      if (!plan.name.trim()) return t.needName;
      if (!EMAIL.test(plan.email.trim())) return t.needEmail;
      if (!plan.privacy) return t.needPrivacy;
    }
    return "";
  };

  const go = (next: StepId) => {
    setError("");
    setStep(next);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const forward = async () => {
    const message = problem();
    if (message) { setError(message); return; }
    const at = flow.indexOf(step);
    const following = flow[at + 1];
    if (following) { go(following); return; }
    if (sending) return;
    setSending(true);
    try {
      await submitPlan(plan, lang);
      setSent(true);
    } finally {
      setSending(false);
    }
  };

  const back = () => {
    const at = flow.indexOf(step);
    const previous = flow[at - 1];
    if (previous) go(previous);
  };

  if (sent) {
    return (
      <div className="ct-page">
        <div className="ct-wizard">
          <div className="ct-thanks">
            <h1 className="ct-title">{t.thanks}</h1>
            <p className="ct-sub">{t.thanksSub}</p>
            <a className="button-02 button-02--teal ct-btn" href="/"><span className="inner">{t.home}</span></a>
          </div>
        </div>
      </div>
    );
  }

  const pills = (legend: string, items: readonly { id: string; en: string; it: string }[], selected: string[], onPick: (id: string) => void, multi = true) => (
    <fieldset className="ct-group">
      <legend className="ct-legend">{legend}</legend>
      <div className="ct-pills" role={multi ? "group" : "radiogroup"} aria-label={legend}>
        {items.map((item) => {
          const on = selected.includes(item.id);
          return (
            <button key={item.id} type="button" role={multi ? "checkbox" : "radio"} aria-checked={on} className={`ct-pill${on ? " is-on" : ""}`} onClick={() => onPick(item.id)}>
              {label(item, lang)}
            </button>
          );
        })}
      </div>
    </fieldset>
  );

  const one = (legend: string, items: readonly { id: string; en: string; it: string }[], value: string, key: keyof PlanState) => (
    pills(legend, items, value ? [value] : [], (id) => patch({ [key]: value === id ? "" : id } as Partial<PlanState>), false)
  );

  let body = null;
  if (step === "kind") {
    const kinds = [
      { id: "holiday" as const, icon: "suitcase" as const, title: t.kindHoliday, text: t.kindHolidayText, tag: t.tagDays, tagIcon: "calendar" as const },
      { id: "break" as const, icon: "calendar" as const, title: t.kindBreak, text: t.kindBreakText, tag: t.tagBreak, tagIcon: "moon" as const },
      { id: "experience" as const, icon: "compass" as const, title: t.kindOne, text: t.kindOneText, tag: t.tagDay, tagIcon: "bolt" as const },
    ];
    body = (
      <>
        <h1 className="ct-title">{t.kindTitle}</h1>
        <p className="ct-sub">{t.kindSub}</p>
        {plan.packageSlug && packageBySlug(plan.packageSlug) ? (
          <p className="ct-sub">{packageBySlug(plan.packageSlug)![lang].title}</p>
        ) : null}
        <div className="py-kind-row" role="radiogroup" aria-label={t.kindTitle}>
          {kinds.map((item) => {
            const on = plan.kind === item.id;
            return (
              <button key={item.id} type="button" role="radio" aria-checked={on} className={`py-kind-card${on ? " is-on" : ""}`} onClick={() => patch({ kind: item.id })}>
                <LineIcon name={item.icon} />
                <span className="py-mark" aria-hidden="true">{on ? <LineIcon name="check" /> : null}</span>
                <span className="py-kind-title">{item.title}</span>
                <span className="py-kind-text">{item.text}</span>
                <span className="py-kind-tag"><LineIcon name={item.tagIcon} />{item.tag}</span>
              </button>
            );
          })}
        </div>
        <p className="py-kind-note"><LineIcon name="info" /><span>{t.kindNote}</span></p>
      </>
    );
  } else if (step === "dates") {
    body = (
      <>
        <h1 className="ct-title">{single ? t.singleDates : t.datesTitle}</h1>
        <p className="ct-sub">{single ? t.singleDatesSub : t.datesSub}</p>
        {single ? (
          <Field label={t.preferred}><input type="date" value={plan.preferred} onChange={(e) => patch({ preferred: e.target.value })} /></Field>
        ) : (
          <div className="ct-row">
            <Field label={t.arrival}><input type="date" value={plan.arrival} onChange={(e) => patch({ arrival: e.target.value })} /></Field>
            <Field label={t.departure}><input type="date" value={plan.departure} min={plan.arrival || undefined} onChange={(e) => patch({ departure: e.target.value })} /></Field>
          </div>
        )}
        <Field label={t.month}><input value={plan.month} placeholder={t.monthPh} onChange={(e) => patch({ month: e.target.value })} /></Field>
        {one(t.flex, FLEX, plan.flex, "flex")}
        {!single && <Field label={t.nights}><input inputMode="numeric" value={plan.nights} onChange={(e) => patch({ nights: e.target.value.replace(/[^\d]/g, "") })} /></Field>}
      </>
    );
  } else if (step === "travellers") {
    body = (
      <>
        <h1 className="ct-title">{t.travellersTitle}</h1>
        <div className="ct-steppers">
          <Stepper label={t.adults} value={plan.adults} min={1} max={40} onChange={(n) => patch({ adults: n })} />
          <Stepper label={t.children} value={plan.children} min={0} max={12} onChange={(n) => patch({ children: n, childAges: Array.from({ length: n }, (_, i) => plan.childAges[i] ?? "") })} />
          <Stepper label={t.older} value={plan.older} min={0} max={20} onChange={(n) => patch({ older: n })} />
        </div>
        {plan.children > 0 && (
          <div className="ct-ages">
            {plan.childAges.slice(0, plan.children).map((age, i) => (
              <Field key={i} label={t.childAge(i + 1)}>
                <input inputMode="numeric" value={age} onChange={(e) => {
                  const childAges = plan.childAges.slice();
                  childAges[i] = e.target.value.replace(/[^\d]/g, "");
                  patch({ childAges });
                }} />
              </Field>
            ))}
          </div>
        )}
        {one(t.group, GROUPS, plan.group, "group")}
        {pills(t.access, ACCESS, plan.access, (id) => toggle("access", id))}
      </>
    );
  } else if (step === "arrival") {
    body = (
      <>
        <h1 className="ct-title">{t.arrivalTitle}</h1>
        <p className="ct-sub">{t.arrivalSub}</p>
        {one(t.point, ARRIVALS, plan.arrivalPoint, "arrivalPoint")}
        {one(t.transfer, TRANSFERS, plan.transfer, "transfer")}
      </>
    );
  } else if (step === "stay") {
    body = (
      <>
        <h1 className="ct-title">{t.stayTitle}</h1>
        {one(t.stayTitle, STAYS, plan.stay, "stay")}
        {plan.stay && plan.stay !== "none" && (
          <>
            <Field label={t.rooms}><input inputMode="numeric" value={plan.rooms} onChange={(e) => patch({ rooms: e.target.value.replace(/[^\d]/g, "") })} /></Field>
            {pills(t.wishes, WISHES, plan.wishes, (id) => toggle("wishes", id))}
          </>
        )}
      </>
    );
  } else if (step === "food") {
    body = (
      <>
        <h1 className="ct-title">{t.foodTitle}</h1>
        {single && <p className="ct-sub">{t.foodOptional}</p>}
        {pills(t.diets, DIETS, plan.diets, (id) => toggle("diets", id))}
        <Field label={t.allergies}><input value={plan.allergies} placeholder={t.allergiesPh} onChange={(e) => patch({ allergies: e.target.value })} /></Field>
        {pills(t.cuisine, CUISINE, plan.cuisine, (id) => toggle("cuisine", id))}
      </>
    );
  } else if (step === "do") {
    body = (
      <>
        <h1 className="ct-title">{t.doTitle}</h1>
        <p className="ct-sub">{t.doSub}</p>
        <div className="ct-pills">
          {CATEGORIES.map((cat) => {
            const on = plan.categories.includes(cat.id);
            return <button key={cat.id} type="button" role="checkbox" aria-checked={on} className={`ct-pill${on ? " is-on" : ""}`} onClick={() => toggleCategory(cat.id)}>{label(cat, lang)}</button>;
          })}
          <button type="button" role="checkbox" aria-checked={plan.blueZone} className={`ct-pill${plan.blueZone ? " is-on" : ""}`} onClick={() => patch({ blueZone: !plan.blueZone })}>{t.blue}</button>
        </div>
        <p className="py-links">
          <a href="/events">{t.seeEvents}</a>
          <a href="/blue-zone">{t.seeBlue}</a>
          <a href="/about-sardinia">{t.seeAbout}</a>
        </p>
        {CATEGORIES.filter((cat) => plan.categories.includes(cat.id)).map((cat) => (
          <div key={cat.id}>{pills(label(cat, lang), cat.items, plan.specs, (id) => toggle("specs", id))}</div>
        ))}
        {pills(t.events, EVENTS.map((event) => ({ id: event.id, en: event.en.name, it: event.it.name })), plan.events, (id) => toggle("events", id))}
        {pills(t.areas, AREAS, plan.areas, (id) => toggle("areas", id))}
        <Field label={t.places}><textarea rows={3} value={plan.places} onChange={(e) => patch({ places: e.target.value })} /></Field>
      </>
    );
  } else if (step === "how") {
    body = (
      <>
        <h1 className="ct-title">{t.howTitle}</h1>
        {one(t.mode, MODES, plan.mode, "mode")}
        {pills(t.time, BANDS, plan.bands, (id) => toggle("bands", id))}
        {one(t.level, LEVELS, plan.level, "level")}
        {pills(t.guides, LANGS, plan.langs, (id) => toggle("langs", id))}
        {one(t.pace, PACE, plan.pace, "pace")}
      </>
    );
  } else {
    const basis = single ? BUDGET_BASIS.filter((item) => item.id !== "total") : BUDGET_BASIS.filter((item) => item.id !== "per_experience");
    body = (
      <>
        <h1 className="ct-title">{t.budgetTitle}</h1>
        {one(t.basis, basis, plan.budgetScope, "budgetScope")}
        <Field label={t.amount}><input inputMode="decimal" value={plan.budget} onChange={(e) => patch({ budget: e.target.value })} /></Field>
        {pills(t.includes, INCLUDES, plan.includes, (id) => toggle("includes", id))}
        {one(t.occasion, OCCASIONS, plan.occasion, "occasion")}
        <Field label={t.notes}><textarea rows={4} value={plan.notes} onChange={(e) => patch({ notes: e.target.value })} /></Field>
        <div className="ct-row">
          <Field label={t.name}><input autoComplete="name" value={plan.name} onChange={(e) => patch({ name: e.target.value })} /></Field>
          <Field label={t.email}><input type="email" autoComplete="email" value={plan.email} onChange={(e) => patch({ email: e.target.value })} /></Field>
        </div>
        <div className="ct-row">
          <Field label={t.phone}><input type="tel" autoComplete="tel" value={plan.phone} onChange={(e) => patch({ phone: e.target.value })} /></Field>
          <Field label={t.country}><input autoComplete="country-name" value={plan.country} onChange={(e) => patch({ country: e.target.value })} /></Field>
        </div>
        {one(t.channel, CHANNELS, plan.channel, "channel")}
        {one(t.language, LANGS, plan.language, "language")}
        <label className="py-check">
          <input type="checkbox" checked={plan.privacy} onChange={(e) => patch({ privacy: e.target.checked })} />
          <span>{t.privacy}</span>
        </label>
      </>
    );
  }

  const last = flow[flow.length - 1] === step;
  const bar = (
    <div className="ct-bar py-bar">
      <div className="ct-progress" aria-hidden="true"><span style={{ width: `${((index + 1) / flow.length) * 100}%` }} /></div>
      <div className="ct-bar-inner">
        <button type="button" className="ct-back" onClick={back} disabled={index === 0}>{t.back}</button>
        <button type="button" className="button-02 button-02--teal ct-btn" onClick={() => { void forward(); }} disabled={sending}>
          <span className="inner">{sending ? t.sending : last ? t.send : t.next}</span>
          <span className="circle" aria-hidden="true"><span>→</span></span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="ct-page">
      <div className="ct-wizard">
        <div className={`ct-stage${step === "kind" ? " is-kind" : ""}`}>
          {step === "kind" ? (
            <svg className="py-wave" viewBox="0 0 1440 280" preserveAspectRatio="none" aria-hidden="true">
              <path fill="rgba(18, 62, 70, .28)" d="M0 120C180 60 320 180 520 140C760 90 860 200 1100 150C1260 116 1360 80 1440 100V280H0Z" />
              <path fill="rgba(24, 86, 94, .16)" d="M0 170C220 110 400 230 680 180C940 134 1120 210 1440 160V280H0Z" />
              <path fill="rgba(47, 127, 136, .08)" d="M0 200C260 160 480 250 780 210C1040 176 1240 230 1440 190V280H0Z" />
            </svg>
          ) : null}
          <p className="ct-count">{t.step(index + 1, flow.length)}</p>
          <div className="ct-split-body">
            {body}
            {error && <p className="ct-error" role="alert">{error}</p>}
          </div>
        </div>
      </div>
      {barReady ? createPortal(bar, document.body) : null}
    </div>
  );
}

function LineIcon({ name }: { name: "suitcase" | "calendar" | "compass" | "moon" | "bolt" | "check" | "info" }) {
  const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "suitcase") return <svg {...common}><rect x="4" y="7" width="16" height="12" rx="2" /><path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M4 12h16" /></svg>;
  if (name === "calendar") return <svg {...common}><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M8 3.5V7M16 3.5V7M3.5 10h17" /></svg>;
  if (name === "compass") return <svg {...common}><circle cx="12" cy="12" r="8.5" /><path d="m14.8 9.2-1.3 4.3-4.3 1.3 1.3-4.3z" /></svg>;
  if (name === "moon") return <svg {...common}><path d="M15.5 4.8A7.2 7.2 0 1 0 19 15.2 5.6 5.6 0 0 1 15.5 4.8Z" /></svg>;
  if (name === "bolt") return <svg {...common}><path d="M13 3 6 13h5l-1 8 7-10h-5l1-8Z" /></svg>;
  if (name === "check") return <svg {...common}><path d="m5 12.2 4.2 4.2L19 7.5" /></svg>;
  return <svg {...common}><circle cx="12" cy="12" r="8.5" /><path d="M12 11v5M12 8h.01" /></svg>;
}

function Field({ label: name, children }: { label: string; children: ReactNode }) {
  return (
    <label className="ct-field">
      <span className="ct-field-label">{name}</span>
      {children}
    </label>
  );
}

function Stepper({ label: name, value, min, max, onChange }: { label: string; value: number; min: number; max: number; onChange: (n: number) => void }) {
  return (
    <div className="ct-stepper">
      <span className="ct-stepper-label">{name}</span>
      <span className="ct-stepper-ctrl">
        <button type="button" className="ct-step-btn" aria-label={`${name} -`} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
        <span className="ct-step-val">{value}</span>
        <button type="button" className="ct-step-btn" aria-label={`${name} +`} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
      </span>
    </div>
  );
}
