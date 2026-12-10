"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { useSiteLang } from "../siteLang";
import { CATEGORIES } from "./options";
import { packageBySlug } from "../pacchetti/packages";
import { submitPlan, type PlanState } from "./submit";
import { ArrivalStep, BudgetStep, DatesStep, DoStep, FoodStep, HowStep, StayStep, TravellersStep, stepKicker } from "./steps";
import { nightsBetween } from "./configurator";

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
    exit: "Esci",
  },
} as const;

type StepId = "kind" | "dates" | "travellers" | "arrival" | "stay" | "food" | "do" | "how" | "budget";

/** Arrival and Stay belong only to a full holiday or a weekend. Drop either id here to remove that step. */
const EXTRA: StepId[] = ["arrival", "stay"];
const FULL: StepId[] = ["kind", "dates", "travellers", ...EXTRA, "do", "how", "food", "budget"];
const SINGLE: StepId[] = ["kind", "dates", "travellers", "do", "how", "food", "budget"];

const empty = (): PlanState => ({
  kind: "", arrival: "", departure: "", preferred: "", month: "", flex: "", flexWindow: "", nights: "",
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
  if (p.flex === "fixed") return p.kind === "experience" ? Boolean(p.preferred) : Boolean(p.arrival && p.departure);
  if (p.flex === "flex") return Boolean((p.preferred || p.month.trim()) && p.flexWindow);
  if (p.flex === "idea") return Boolean(p.month.trim());
  return false;
}

export function PlanView() {
  const lang = useSiteLang();
  const t = COPY[lang];
  const wizardRef = useRef<HTMLDivElement>(null);
  const [plan, setPlan] = useState<PlanState>(empty);
  const [step, setStep] = useState<StepId>("kind");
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
    window.addEventListener("resize", onResize);
    window.visualViewport?.addEventListener("resize", onResize);
    window.visualViewport?.addEventListener("scroll", onResize);
    return () => {
      window.cancelAnimationFrame(again);
      window.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("resize", onResize);
      window.visualViewport?.removeEventListener("scroll", onResize);
    };
  }, [barReady, step]);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search);
    const kind = q.get("kind") || "";
    const when = (q.get("when") || "").trim();
    const [whenStart, whenEnd = ""] = when.split("/");
    const people = Number(q.get("people"));
    const budget = (q.get("budget") || "").trim();
    const packageSlug = (q.get("package") || "").trim();
    const known = kind === "holiday" || kind === "break" || kind === "experience";
    const dated = DATE.test(whenStart);
    const dates = dated
      ? kind === "experience"
        ? { preferred: whenStart, flex: "fixed" }
        : {
            arrival: whenStart,
            ...(DATE.test(whenEnd) ? { departure: whenEnd, nights: nightsBetween(whenStart, whenEnd) } : {}),
            flex: "fixed",
          }
      : when
        ? { month: when }
        : {};
    setPlan((current) => ({
      ...current,
      packageSlug: packageBySlug(packageSlug) ? packageSlug : current.packageSlug,
      kind: known ? kind : current.kind,
      ...dates,
      adults: Number.isFinite(people) && people >= 1 ? Math.min(40, Math.round(people)) : current.adults,
      budget: budget || current.budget,
    }));
  }, []);

  useEffect(() => {
    setPlan((current) => current.language ? current : { ...current, language: lang });
  }, [lang]);

  const flow = stepsFor(plan.kind);
  const index = Math.max(0, flow.indexOf(step));

  useEffect(() => {
    if (!flow.includes(step)) setStep("travellers");
  }, [plan.kind, step, flow]);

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
      if (plan.flex === "fixed" && plan.kind !== "experience" && plan.arrival && plan.departure && plan.departure < plan.arrival) return t.needDateOrder;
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
      <div className="ct-page py-page">
        <div className="ct-wizard" ref={wizardRef}>
          <div className="ct-thanks">
            <h1 className="ct-title">{t.thanks}</h1>
            <p className="ct-sub">{t.thanksSub}</p>
            <a className="button-02 button-02--teal ct-btn" href="/"><span className="inner">{t.home}</span><span className="circle" aria-hidden="true"><span>→</span></span></a>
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
            const photo = item.id === "holiday" ? "/destinations/north/ns-pelosa.webp" : item.id === "break" ? "/locations/castelsardo.jpg" : "/images/stock/experiences/kayak.jpg";
            return (
              <button key={item.id} type="button" role="radio" aria-checked={on} className={`py-kind-card${on ? " is-on" : ""}`} onClick={() => patch({ kind: item.id })}>
                <img src={photo} alt="" />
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
  } else if (step === "stay") {
    body = <StayStep lang={lang} plan={plan} patch={patch} toggle={toggle} />;
  } else if (step === "do") {
    body = <DoStep lang={lang} plan={plan} patch={patch} toggle={toggle} toggleCategory={toggleCategory} />;
  } else if (step === "how") {
    body = <HowStep lang={lang} plan={plan} patch={patch} toggle={toggle} />;
  } else if (step === "food") {
    body = <FoodStep lang={lang} plan={plan} patch={patch} toggle={toggle} />;
  } else {
    body = <BudgetStep lang={lang} plan={plan} patch={patch} toggle={toggle} />;
  }

  const last = flow[flow.length - 1] === step;
  const bar = (
    <div className="ct-bar py-bar">
      <div className="ct-bar-inner">
        <button type="button" className="button-02 ct-btn" onClick={back} disabled={index === 0}>
          <span className="inner"><span className="py-arr" aria-hidden="true">←</span>{t.back}</span>
          <span className="circle" aria-hidden="true"><span>←</span></span>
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
          <span className="inner">{sending ? t.sending : last ? t.send : t.next}<span className="py-arr" aria-hidden="true">→</span></span>
          <span className="circle" aria-hidden="true"><span>→</span></span>
        </button>
      </div>
    </div>
  );

  return (
    <div className="ct-page py-page">
      <div className="ct-wizard" ref={wizardRef}>
        <div key={step} className={`ct-stage py-enter${dir < 0 ? " is-back" : ""}${step === "kind" ? " is-kind" : ""}`}>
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

