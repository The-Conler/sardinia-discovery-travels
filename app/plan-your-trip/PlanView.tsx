"use client";

import { UiArrow, UiArrowLeft } from "../UiGlyph";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSiteLang } from "../siteLang";
import { CATEGORIES } from "./options";
import { packageBySlug } from "../pacchetti/packages";
import { howQuestionIds, submitPlan, type HowId, type PlanState } from "./submit";
import { ArrivalStep, BudgetStep, ChauffeurStep, DatesStep, DoStep, FoodStep, HowStep, StayStep, TravellersStep, stepKicker } from "./steps";
import { nightsBetween } from "./configurator";
import { readBasket, useBasket } from "../basket/store";
import { experienceById } from "../basket/lookup";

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
    privacy: "I agree to the processing of my personal data to answer this request.",
    needKind: "Choose what you are planning.",
    needDates: "Add dates, or a month.",
    needDateMode: "Choose fixed dates, flexible dates, or just an idea.",
    needFlex: "Choose how far your dates can move.",
    needDateOrder: "The departure date is before the arrival date.",
    needPeople: "Add at least one adult.",
    needGroup: "Choose a group type.",
    needAges: "Add an age for each child.",
    needNeeds: "Choose at least one travel need.",
    needArrival: "Choose where you arrive.",
    needTransfer: "Choose a transfer.",
    needChauffeurTrip: "Choose one-way or return.",
    needChauffeurPickup: "Choose a pickup type.",
    needChauffeurDate: "Add the pickup date.",
    needChauffeurTime: "Add the pickup time.",
    needChauffeurReturnDate: "Add the return date.",
    needChauffeurReturnTime: "Add the return time.",
    needChauffeurFrom: "Add the pickup location.",
    needChauffeurTo: "Add the drop-off location.",
    needStay: "Choose a type of accommodation.",
    needRooms: "Choose how many rooms you need.",
    needWishes: "Choose at least one accommodation preference.",
    needInterest: "Choose at least one interest.",
    needInterestOption: "Choose at least one option for each interest you opened.",
    needEvents: "Choose at least one event.",
    needArea: "Choose at least one area of Sardinia.",
    needMode: "Choose how you would like to travel.",
    needTime: "Choose a time of day.",
    needLevel: "Choose a physical level.",
    needLangs: "Choose at least one guide language.",
    needPace: "Choose a travel pace.",
    needDiet: "Choose at least one dietary requirement.",
    needCuisine: "Choose at least one cuisine.",
    needAllergies: "Write your food allergies, or say that you have none.",
    needIncludes: "Choose what the budget includes.",
    needOccasion: "Choose an occasion.",
    needNotes: "Add a note about the trip.",
    needName: "Add your name.",
    needEmail: "Add a valid email.",
    needPhone: "Add a phone number.",
    needCountry: "Add your country.",
    needChannel: "Choose how we should contact you.",
    needPrivacy: "The privacy consent is required to send.",
    thanks: "Thank you.",
    thanksSub: "We have your trip request.",
    home: "Back to the homepage",
    exit: "Exit",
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
    privacy: "Acconsento al trattamento dei miei dati personali per rispondere a questa richiesta.",
    needKind: "Scegli cosa stai organizzando.",
    needDates: "Aggiungi le date, oppure un mese.",
    needDateMode: "Scegli date fisse, date flessibili oppure solo un'idea.",
    needFlex: "Scegli quanto puoi spostare le date.",
    needDateOrder: "La partenza è prima dell'arrivo.",
    needPeople: "Aggiungi almeno un adulto.",
    needGroup: "Scegli una tipologia di gruppo.",
    needAges: "Aggiungi l'età di ogni bambino.",
    needNeeds: "Scegli almeno un'esigenza di viaggio.",
    needArrival: "Scegli dove arrivi.",
    needTransfer: "Scegli un transfer.",
    needChauffeurTrip: "Scegli solo andata o andata e ritorno.",
    needChauffeurPickup: "Scegli il tipo di pickup.",
    needChauffeurDate: "Aggiungi la data di pickup.",
    needChauffeurTime: "Aggiungi l'ora di pickup.",
    needChauffeurReturnDate: "Aggiungi la data di ritorno.",
    needChauffeurReturnTime: "Aggiungi l'ora di ritorno.",
    needChauffeurFrom: "Aggiungi il luogo di pickup.",
    needChauffeurTo: "Aggiungi il luogo di destinazione.",
    needStay: "Scegli un tipo di alloggio.",
    needRooms: "Indica quante camere ti servono.",
    needWishes: "Scegli almeno una preferenza di alloggio.",
    needInterest: "Scegli almeno un interesse.",
    needInterestOption: "Scegli almeno un'opzione per ogni interesse che hai aperto.",
    needEvents: "Scegli almeno un evento.",
    needArea: "Scegli almeno una zona della Sardegna.",
    needMode: "Scegli come preferisci viaggiare.",
    needTime: "Scegli una fascia oraria.",
    needLevel: "Scegli un livello fisico.",
    needLangs: "Scegli almeno una lingua della guida.",
    needPace: "Scegli un ritmo di viaggio.",
    needDiet: "Scegli almeno un'esigenza alimentare.",
    needCuisine: "Scegli almeno una cucina.",
    needAllergies: "Scrivi le allergie alimentari, oppure indica che non ne hai.",
    needIncludes: "Scegli cosa comprende il budget.",
    needOccasion: "Scegli un'occasione.",
    needNotes: "Aggiungi una nota sul viaggio.",
    needName: "Aggiungi il nome.",
    needEmail: "Aggiungi un'email valida.",
    needPhone: "Aggiungi un numero di telefono.",
    needCountry: "Aggiungi il paese.",
    needChannel: "Scegli come preferisci essere contattato.",
    needPrivacy: "Il consenso privacy è necessario per inviare.",
    thanks: "Grazie.",
    thanksSub: "Abbiamo la tua richiesta di viaggio.",
    home: "Torna alla homepage",
    exit: "Esci",
  },
} as const;

type StepId = "kind" | "dates" | "travellers" | "arrival" | "chauffeur" | "stay" | "food" | "do" | "how" | "budget";

/** Arrival and Stay belong only to a full holiday or a weekend. Drop either id here to remove that step. */
const EXTRA: StepId[] = ["arrival", "stay"];
const FULL: StepId[] = ["kind", "dates", "travellers", ...EXTRA, "do", "how", "food", "budget"];
const SINGLE: StepId[] = ["kind", "dates", "travellers", "do", "how", "food", "budget"];

const empty = (): PlanState => ({
  kind: "", arrival: "", departure: "", preferred: "", month: "", flex: "", flexWindow: "", nights: "",
  adults: 2, children: 0, childAges: [], older: 0, group: "", access: [],
  arrivalPoint: "", transfer: "",
  chauffeurTrip: "", chauffeurPickup: "", chauffeurDate: "", chauffeurTime: "12:00",
  chauffeurReturnDate: "", chauffeurReturnTime: "12:00", chauffeurFrom: "", chauffeurTo: "",
  chauffeurAdults: 2, chauffeurChildren: 0, chauffeurSeatInfant: 0, chauffeurSeatToddler: 0, chauffeurBooster: 0, chauffeurBike: 0,
  stay: "", rooms: "", wishes: [],
  diets: [], allergies: "", cuisine: [],
  categories: [], specs: [], events: [], blueZone: false, areas: [], places: "",
  mode: "", bands: [], level: "", langs: [], pace: "",
  budgetScope: "", budget: "", includes: [], occasion: "", notes: "",
  packageSlug: "",
  name: "", email: "", phone: "", country: "", channel: "", language: "", privacy: false,
});

function stepsFor(plan: Pick<PlanState, "kind" | "categories" | "transfer">): StepId[] {
  const base = plan.kind === "experience" ? SINGLE : FULL;
  const steps = (plan.categories.includes("enogastronomia") ? base : base.filter((id) => id !== "food")).slice();
  if (plan.transfer === "noleggio_conducente") {
    const at = steps.indexOf("arrival");
    if (at >= 0) steps.splice(at + 1, 0, "chauffeur");
  }
  return steps;
}

const DRAFT_KEY = "sdt-plan-draft";
const LIST_KEYS = ["childAges", "access", "wishes", "diets", "cuisine", "categories", "specs", "events", "areas", "bands", "langs", "includes"] as const;

function readDraft(): { plan: PlanState; step: StepId } | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const data = JSON.parse(raw) as { plan?: Partial<PlanState>; step?: StepId };
    if (!data?.plan) return null;
    const base = empty();
    const plan = { ...base, ...data.plan };
    for (const key of LIST_KEYS) if (!Array.isArray(plan[key])) plan[key] = base[key];
    if (typeof plan.privacy !== "boolean") plan.privacy = false;
    if (typeof plan.adults !== "number" || plan.adults < 1) plan.adults = base.adults;
    const count = (value: unknown, fallback: number, min: number) => {
      const n = typeof value === "number" ? value : Number(value);
      return Number.isFinite(n) ? Math.max(min, Math.round(n)) : fallback;
    };
    plan.chauffeurAdults = count(plan.chauffeurAdults, base.chauffeurAdults, 1);
    plan.chauffeurChildren = count(plan.chauffeurChildren, base.chauffeurChildren, 0);
    plan.chauffeurSeatInfant = count(plan.chauffeurSeatInfant, 0, 0);
    plan.chauffeurSeatToddler = count(plan.chauffeurSeatToddler, 0, 0);
    plan.chauffeurBooster = count(plan.chauffeurBooster, 0, 0);
    plan.chauffeurBike = count(plan.chauffeurBike, 0, 0);
    if (plan.chauffeurTrip !== "oneway" && plan.chauffeurTrip !== "return") plan.chauffeurTrip = "";
    if (plan.chauffeurPickup !== "airport" && plan.chauffeurPickup !== "hotel" && plan.chauffeurPickup !== "other") plan.chauffeurPickup = "";
    const known = new Set<string>([...FULL, ...SINGLE, "chauffeur"]);
    const step = data.step && known.has(data.step) ? data.step : "kind";
    return { plan, step };
  } catch {
    return null;
  }
}

export function PlanView() {
  const lang = useSiteLang();
  const t = COPY[lang];
  const basket = useBasket();
  const wizardRef = useRef<HTMLDivElement>(null);
  const [plan, setPlan] = useState<PlanState>(empty);
  const [step, setStep] = useState<StepId>("kind");
  const [howState, setHowState] = useState({ key: "", index: 0 });
  const [hydrated, setHydrated] = useState(false);
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);
  const [sending, setSending] = useState(false);
  const [barReady, setBarReady] = useState(false);
  const [dir, setDir] = useState<1 | -1>(1);

  useEffect(() => { setBarReady(true); }, []);

  useLayoutEffect(() => {
    const wiz = wizardRef.current;
    if (!wiz) return;
    const headerBottom = () => {
      const header = document.querySelector<HTMLElement>(".travel-header");
      if (!header) return 80;
      const nodes = [header, header.querySelector(".nav-pill"), header.querySelector(".brand-mark")].filter((node): node is Element => Boolean(node));
      let bottom = 0;
      for (const node of nodes) bottom = Math.max(bottom, node.getBoundingClientRect().bottom);
      const after = getComputedStyle(header, "::after");
      const afterDrop = parseFloat(after.bottom);
      const afterHeight = parseFloat(after.height);
      if (after.content !== "none" && after.display !== "none" && Number.isFinite(afterDrop) && afterDrop < 0) {
        const zoom = parseFloat(getComputedStyle(header).zoom) || parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--site-zoom")) || 1;
        const line = (Math.abs(afterDrop) + (Number.isFinite(afterHeight) ? afterHeight : 0)) * zoom;
        bottom = Math.max(bottom, header.getBoundingClientRect().bottom + line);
      }
      return bottom;
    };
    const fit = () => {
      const zoom = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--site-zoom")) || 1;
      const top = headerBottom();
      const phone = window.innerWidth <= 767;
      const gapTop = zoom >= 1 ? 16 : 20;
      const gapBottom = zoom >= 1 ? (phone ? 0 : 8) : 0;
      const bar = document.querySelector<HTMLElement>(".ct-bar");
      if (bar) {
        if (phone && window.visualViewport) {
          const vv = window.visualViewport;
          bar.style.bottom = `${Math.max(0, window.innerHeight - vv.offsetTop - vv.height)}px`;
        } else bar.style.bottom = "";
      }
      const barTop = bar?.getBoundingClientRect().top ?? window.innerHeight - 96;
      wiz.style.position = "fixed";
      wiz.style.left = "0px";
      wiz.style.right = "0px";
      wiz.style.margin = "0";
      wiz.style.bottom = "auto";
      wiz.style.boxSizing = "border-box";
      if (zoom >= 1) {
        wiz.style.top = `${Math.ceil(top)}px`;
        wiz.style.height = "";
        wiz.style.maxHeight = "";
        wiz.style.width = "";
        wiz.style.bottom = `${Math.ceil(window.innerHeight - barTop)}px`;
        wiz.style.paddingTop = "0px";
        wiz.style.paddingBottom = `${gapBottom}px`;
        wiz.style.setProperty("--py-gap", `${gapTop}px`);
        const slack = wiz.scrollHeight - wiz.clientHeight;
        if (slack > 0 && !phone) wiz.style.setProperty("--py-gap", `${Math.max(0, gapTop - slack)}px`);
        wiz.style.overflowY = "auto";
        return;
      }
      if (!wiz.dataset.scale) {
        wiz.style.top = "0px";
        wiz.style.height = "100px";
        wiz.style.maxHeight = "100px";
        const probe = wiz.getBoundingClientRect().height;
        const cssH = parseFloat(getComputedStyle(wiz).height) || 100;
        wiz.dataset.scale = String(probe > 0 ? cssH / probe : 1 / zoom);
      }
      const scale = parseFloat(wiz.dataset.scale) || 1 / zoom;
      const height = Math.max(0, barTop - top);
      wiz.style.top = `${top * scale}px`;
      wiz.style.height = `${height * scale}px`;
      wiz.style.maxHeight = `${height * scale}px`;
      wiz.style.paddingTop = "0px";
      wiz.style.paddingBottom = `${gapBottom * scale}px`;
      wiz.style.setProperty("--py-gap", `${gapTop * scale}px`);
      const width = wiz.getBoundingClientRect().width;
      if (Math.abs(width - window.innerWidth) > 2) wiz.style.width = `${window.innerWidth * scale}px`;
      const slack = wiz.scrollHeight - wiz.clientHeight;
      if (slack > 0) wiz.style.setProperty("--py-gap", `${Math.max(0, gapTop * scale - slack)}px`);
      wiz.style.overflowY = "auto";
    };
    fit();
    const again = window.requestAnimationFrame(() => {
      delete wiz.dataset.scale;
      fit();
    });
    const onResize = () => {
      delete wiz.dataset.scale;
      fit();
    };
    const barEl = document.querySelector(".ct-bar");
    const observer = barEl ? new ResizeObserver(onResize) : null;
    if (barEl) observer?.observe(barEl);
    window.addEventListener("resize", onResize);
    window.visualViewport?.addEventListener("resize", onResize);
    window.visualViewport?.addEventListener("scroll", onResize);
    return () => {
      window.cancelAnimationFrame(again);
      observer?.disconnect();
      window.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("scroll", onResize);
    };
  }, [barReady, step]);

  useEffect(() => {
    const draft = readDraft();
    const q = new URLSearchParams(window.location.search);
    const kind = q.get("kind") || "";
    const when = (q.get("when") || "").trim();
    const [whenStart, whenEnd = ""] = when.split("/");
    const people = Number(q.get("people"));
    const budget = (q.get("budget") || "").trim();
    const packageSlug = (q.get("package") || "").trim();
    const carName = (q.get("car") || "").trim();
    const fromBasket = q.get("from") === "basket";
    const known = kind === "holiday" || kind === "break" || kind === "experience";
    const dated = DATE.test(whenStart);
    const dates = dated
      ? kind === "experience"
        ? { preferred: whenStart, flex: "fixed" as const, arrival: "", departure: "", nights: "" }
        : {
            arrival: whenStart,
            ...(DATE.test(whenEnd) ? { departure: whenEnd, nights: nightsBetween(whenStart, whenEnd) } : {}),
            flex: "fixed" as const,
          }
      : when
        ? { month: when }
        : {};
    const basketLines = readBasket();
    const basketDates = basketLines.map((line) => line.date).filter(Boolean).sort();
    const basketPeriod = basketLines.map((line) => line.period).find(Boolean) || "";
    const basketPeople = basketLines.reduce((max, line) => Math.max(max, line.people || 0), 0);
    const carryDates = (fromBasket || !draft) && !dated && !when && basketDates.length
      ? { preferred: basketDates[0], arrival: basketDates[0], departure: basketDates[basketDates.length - 1], flex: "fixed" as const }
      : (fromBasket || !draft) && !dated && !when && basketPeriod
        ? { month: basketPeriod }
        : {};
    const next = {
      ...(draft?.plan ?? empty()),
      packageSlug: packageBySlug(packageSlug) ? packageSlug : (draft?.plan.packageSlug ?? ""),
      kind: known ? kind : (draft?.plan.kind ?? (basketLines.length ? "holiday" : "")),
      ...dates,
      ...carryDates,
      adults: Number.isFinite(people) && people >= 1 ? Math.min(40, Math.round(people)) : (basketPeople || draft?.plan.adults || 2),
      budget: budget || draft?.plan.budget || "",
      notes: draft?.plan.notes || (carName ? `${localStorage.getItem("sdt-site-lang") === "it" ? "Auto richiesta" : "Requested car"}: ${carName}` : ""),
    };
    setPlan(next);
    const saved = draft?.step;
    if (saved && stepsFor(next).includes(saved)) setStep(saved);
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated || sent) return;
    try { sessionStorage.setItem(DRAFT_KEY, JSON.stringify({ plan, step })); } catch { /* ignore quota */ }
  }, [plan, step, hydrated, sent]);

  useEffect(() => {
    setPlan((current) => current.language ? current : { ...current, language: lang });
  }, [lang]);

  const flow = stepsFor(plan);
  const index = Math.max(0, flow.indexOf(step));
  const howIds = howQuestionIds(plan);
  const howKey = howIds.join("|");
  if (howState.key !== howKey) {
    setHowState({ key: howKey, index: Math.min(howState.index, Math.max(0, howIds.length - 1)) });
  }
  const howIndex = howState.index;
  const setHowIndex = (index: number) => setHowState({ key: howKey, index });

  useEffect(() => {
    if (flow.includes(step)) return;
    setStep(step === "chauffeur" && flow.includes("stay") ? "stay" : flow.includes("budget") ? "budget" : flow[0] ?? "kind");
  }, [plan.kind, plan.categories, plan.transfer, step, flow]);

  const patch = (partial: Partial<PlanState>) => setPlan((current) => ({ ...current, ...partial }));

  const toggle = (key: "access" | "wishes" | "diets" | "cuisine" | "bands" | "langs" | "areas" | "includes" | "events" | "specs", id: string) => {
    setPlan((current) => {
      const list = current[key];
      return { ...current, [key]: list.includes(id) ? list.filter((item) => item !== id) : [...list, id] };
    });
  };

  const problem = (): string => {
    if (step === "kind" && !plan.kind) return t.needKind;
    if (step === "dates") {
      if (!plan.flex) return t.needDateMode;
      if (plan.flex === "fixed" && plan.kind !== "experience") {
        if (plan.arrival && plan.departure && plan.departure < plan.arrival) return t.needDateOrder;
        if (!plan.arrival || !plan.departure) return t.needDates;
      } else if (plan.flex === "fixed" && !plan.preferred) return t.needDates;
      else if (plan.flex === "flex") {
        if (!plan.preferred) return t.needDates;
        if (!plan.flexWindow) return t.needFlex;
      } else if (plan.flex === "idea" && !plan.month.trim()) return t.needDates;
    }
    if (step === "travellers") {
      if (plan.adults < 1) return t.needPeople;
      if (plan.children > 0 && plan.childAges.slice(0, plan.children).some((age) => !age.trim())) return t.needAges;
      if (!plan.group) return t.needGroup;
    }
    if (step === "arrival") {
      if (!plan.arrivalPoint) return t.needArrival;
      if (!plan.transfer) return t.needTransfer;
    }
    if (step === "chauffeur") {
      if (plan.chauffeurTrip !== "oneway" && plan.chauffeurTrip !== "return") return t.needChauffeurTrip;
      if (plan.chauffeurPickup !== "airport" && plan.chauffeurPickup !== "hotel" && plan.chauffeurPickup !== "other") return t.needChauffeurPickup;
      if (!plan.chauffeurDate) return t.needChauffeurDate;
      if (!plan.chauffeurTime) return t.needChauffeurTime;
      if (plan.chauffeurTrip === "return" && !plan.chauffeurReturnDate) return t.needChauffeurReturnDate;
      if (plan.chauffeurTrip === "return" && !plan.chauffeurReturnTime) return t.needChauffeurReturnTime;
      if (!plan.chauffeurFrom.trim()) return t.needChauffeurFrom;
      if (!plan.chauffeurTo.trim()) return t.needChauffeurTo;
    }
    if (step === "stay") {
      if (!plan.stay) return t.needStay;
      if (plan.stay !== "none") {
        if (!plan.rooms.trim()) return t.needRooms;
        if (plan.wishes.length === 0) return t.needWishes;
      }
    }
    if (step === "do") {
      for (const id of plan.categories) {
        const items = CATEGORIES.find((item) => item.id === id)?.items ?? [];
        if (items.length && !items.some((item) => plan.specs.includes(item.id))) return t.needInterestOption;
      }
      if (plan.categories.length === 0 && !plan.blueZone && plan.events.length === 0) return t.needInterest;
      if (plan.areas.length === 0) return t.needArea;
    }
    if (step === "food") {
      return "";
    }
    if (step === "budget") {
      if (plan.includes.length === 0) return t.needIncludes;
      if (!plan.occasion) return t.needOccasion;
      if (!plan.notes.trim()) return t.needNotes;
      if (!plan.name.trim()) return t.needName;
      if (!EMAIL.test(plan.email.trim())) return t.needEmail;
      if (!plan.phone.trim()) return t.needPhone;
      if (!plan.country.trim()) return t.needCountry;
      if (!plan.channel) return t.needChannel;
      if (!plan.privacy) return t.needPrivacy;
    }
    return "";
  };

  const go = (next: StepId) => {
    setError("");
    setDir(flow.indexOf(next) < index ? -1 : 1);
    setStep(next);
  };

  useEffect(() => {
    const desktop = window.matchMedia("(min-width: 1024px)").matches;
    if (!desktop) return;
    const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { paused?: (v: boolean) => void } | undefined } }).ScrollSmoother?.get?.();
    smoother?.paused?.(true);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      smoother?.paused?.(false);
      document.body.style.overflow = prev;
    };
  }, []);

  useEffect(() => {
    const toTop = () => {
      const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo: (y: number, smooth?: boolean) => void } | undefined } }).ScrollSmoother?.get?.();
      if (smoother) smoother.scrollTo(0, false);
      window.scrollTo(0, 0);
      document.documentElement.scrollTop = 0;
    };
    toTop();
    wizardRef.current?.scrollTo(0, 0);
    const frame = requestAnimationFrame(toTop);
    return () => cancelAnimationFrame(frame);
  }, [step]);

  const howError = (id: HowId): string => {
    if (id === "mode" && !plan.mode) return t.needMode;
    if (id === "time" && plan.bands.length === 0) return t.needTime;
    if (id === "level" && !plan.level) return t.needLevel;
    if (id === "langs" && plan.langs.length === 0) return t.needLangs;
    if (id === "pace" && !plan.pace) return t.needPace;
    return "";
  };

  const forward = async () => {
    if (step === "how") {
      const ids = howQuestionIds(plan);
      const at = Math.min(howIndex, Math.max(0, ids.length - 1));
      const current = howError(ids[at]);
      if (current) { setError(current); return; }
      if (at < ids.length - 1) { setError(""); setHowIndex(at + 1); return; }
      for (let i = 0; i < ids.length; i++) {
        const message = howError(ids[i]);
        if (message) { setHowIndex(i); setError(message); return; }
      }
    } else {
      const message = problem();
      if (message) { setError(message); return; }
    }
    const at = flow.indexOf(step);
    const following = flow[at + 1];
    if (following) { go(following); return; }
    if (sending) return;
    setSending(true);
    try {
      await submitPlan(plan, lang);
      try { sessionStorage.removeItem(DRAFT_KEY); } catch { /* ignore */ }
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
      <div className="ct-page py-page">
        <div className="ct-wizard" ref={wizardRef}>
          <div className="ct-thanks">
            <h1 className="ct-title">{t.thanks}</h1>
            <p className="ct-sub">{t.thanksSub}</p>
            <a className="button-02 button-02--teal ct-btn" href="/"><span className="inner">{t.home}</span><span className="circle" aria-hidden="true"><span><UiArrow /></span></span></a>
          </div>
        </div>
      </div>
    );
  }

  let body = null;
  if (step === "kind") {
    const kinds = [
      { id: "holiday" as const, icon: "suitcase" as const, title: t.kindHoliday, text: t.kindHolidayText, tag: t.tagDays, tagIcon: "calendar" as const },
      { id: "break" as const, icon: "calendar" as const, title: t.kindBreak, text: t.kindBreakText, tag: t.tagBreak, tagIcon: "moon" as const },
      { id: "experience" as const, icon: "compass" as const, title: t.kindOne, text: t.kindOneText, tag: t.tagDay, tagIcon: "bolt" as const },
    ];
    body = (
      <>
        <p className="py-kicker">{stepKicker("kind", lang)}</p>
        <h1 className="ct-title">{t.kindTitle}</h1>
        <p className="ct-sub">{t.kindSub}</p>
        {plan.packageSlug && packageBySlug(plan.packageSlug) ? (
          <p className="ct-sub">{packageBySlug(plan.packageSlug)![lang].title}</p>
        ) : null}
        <div className="py-kind-row" role="radiogroup" aria-label={t.kindTitle}>
          {kinds.map((item) => {
            const on = plan.kind === item.id;
            const photo = item.id === "holiday" ? "/destinations/north/ns-pelosa.webp" : item.id === "break" ? "/locations/castelsardo.webp" : "/images/stock/experiences/kayak.webp";
            return (
              <button key={item.id} type="button" role="radio" aria-checked={on} className={`py-kind-card${on ? " is-on" : ""}`} onClick={() => patch(item.id === plan.kind ? { kind: item.id } : { kind: item.id, arrival: "", departure: "", preferred: "", month: "", flex: "", flexWindow: "", nights: "" })}>
                <img src={photo} alt="Sardinia trip photograph" />
                <span className="py-kind-shade" aria-hidden="true" />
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
    body = <DatesStep lang={lang} plan={plan} patch={patch} />;
  } else if (step === "travellers") {
    body = <TravellersStep lang={lang} plan={plan} patch={patch} toggle={toggle} />;
  } else if (step === "arrival") {
    body = <ArrivalStep lang={lang} plan={plan} patch={patch} />;
  } else if (step === "chauffeur") {
    body = <ChauffeurStep lang={lang} plan={plan} patch={patch} />;
  } else if (step === "stay") {
    body = <StayStep lang={lang} plan={plan} patch={patch} toggle={toggle} />;
  } else if (step === "do") {
    body = <DoStep lang={lang} plan={plan} patch={patch} toggle={toggle} />;
  } else if (step === "how") {
    body = <HowStep lang={lang} plan={plan} patch={patch} toggle={toggle} howIndex={howIndex} onHowIndex={(index) => { setError(""); setHowIndex(index); }} />;
  } else if (step === "food") {
    body = <FoodStep lang={lang} plan={plan} patch={patch} toggle={toggle} />;
  } else {
    body = <BudgetStep lang={lang} plan={plan} patch={patch} toggle={toggle} />;
  }

  const last = flow[flow.length - 1] === step;
  const bar = (
    <div className="ct-bar py-bar">
      {error ? <p className="py-bar-error" role="alert">{error}</p> : null}
      <div className="ct-bar-inner">
        <button type="button" className="button-02 ct-btn" onClick={back} disabled={index === 0}>
          <span className="inner"><span className="py-arr" aria-hidden="true"><UiArrowLeft /></span>{t.back}</span>
          <span className="circle" aria-hidden="true"><span><UiArrowLeft /></span></span>
        </button>
        <div className="py-bar-mid">
          <span className="py-index-label">{t.step(index + 1, flow.length)}</span>
          <nav className="py-index-track" aria-label={t.step(Math.min(index + 1, flow.length), flow.length)}>
            {flow.map((id, i) => (
              <span key={id} className={!sent && i <= index ? "is-on" : ""} />
            ))}
          </nav>
        </div>
        <button type="button" className="button-02 ct-btn button-02--teal" onClick={() => { void forward(); }} disabled={sending}>
          <span className="inner">{sending ? t.sending : last ? t.send : t.next}<span className="py-arr" aria-hidden="true"><UiArrow /></span></span>
          <span className="circle" aria-hidden="true"><span><UiArrow /></span></span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="ct-page py-page">
      <div className="ct-wizard" ref={wizardRef}>
        <div key={step} className={`ct-stage py-enter${dir < 0 ? " is-back" : ""}${step === "kind" ? " is-kind" : ""}`}>
          <div className="ct-split-body">
            {basket.length > 0 ? (
              <div className="py-basket-chips" aria-label={lang === "it" ? "Esperienze selezionate" : "Selected experiences"}>
                <p>{lang === "it" ? "Dalla tua selezione" : "From your trip selection"}</p>
                <div>
                  {basket.map((line) => {
                    const item = experienceById(line.id, lang);
                    return <span key={line.id}>{item?.title || line.id}</span>;
                  })}
                </div>
              </div>
            ) : null}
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

