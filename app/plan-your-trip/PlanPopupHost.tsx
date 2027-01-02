"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useSiteLang } from "../siteLang";
import {
  ACCESS, AREAS, ARRIVALS, BANDS, CATEGORIES, CHANNELS, CUISINE, DIETS, FLEX_SPAN, GROUPS, INCLUDES,
  LANGS, LEVELS, MODES, OCCASIONS, PACE, STAYS, TRANSFERS, WISHES,
} from "./options";
import { packageBySlug } from "../pacchetti/packages";
import { submitPlan, type PlanState } from "./submit";
import { nightsBetween } from "./configurator";
import { readBasket } from "../basket/store";
import { experienceById } from "../basket/lookup";
import { EVENTS } from "../events/events";
import { PLAN_POPUP_OPEN, openPlanTripPopup, planTripHref } from "../availability/open";
import "./popup/plan-popup.css";

const DATE = /^\d{4}-\d{2}-\d{2}$/;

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

const DRAFT_KEY = "sdt-plan-draft";

function readDraft(): PlanState | null {
  try {
    const raw = sessionStorage.getItem(DRAFT_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { plan?: PlanState };
    return parsed.plan ?? null;
  } catch {
    return null;
  }
}

function seedFromPage(): PlanState {
  const draft = readDraft();
  const q = new URLSearchParams(window.__sdtPlanQuery || window.location.search);
  window.__sdtPlanQuery = "";
  const kind = q.get("kind") || "";
  const when = (q.get("when") || "").trim();
  const [whenStart, whenEnd = ""] = when.split("/");
  const people = Number(q.get("people"));
  const budget = (q.get("budget") || "").trim();
  const packageSlug = (q.get("package") || "").trim();
  const carName = (q.get("car") || "").trim();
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
  const carryDates = !dated && !when && basketDates.length
    ? { preferred: basketDates[0], arrival: basketDates[0], departure: basketDates[basketDates.length - 1], flex: "fixed" as const }
    : !dated && !when && basketPeriod
      ? { month: basketPeriod }
      : {};
  const lang = localStorage.getItem("sdt-site-lang") === "it" ? "it" : "en";
  return {
    ...empty(),
    ...(draft ?? {}),
    packageSlug: packageBySlug(packageSlug) ? packageSlug : (draft?.packageSlug ?? ""),
    kind: known ? kind : (draft?.kind || (basketLines.length ? "holiday" : "")),
    ...dates,
    ...carryDates,
    adults: Number.isFinite(people) && people >= 1 ? Math.min(40, Math.round(people)) : (basketPeople || draft?.adults || 2),
    budget: budget || draft?.budget || "",
    notes: draft?.notes || (carName ? `${lang === "it" ? "Auto richiesta" : "Requested car"}: ${carName}` : ""),
    language: draft?.language || lang,
  };
}

export function PlanPopupHost() {
  const lang = useSiteLang();
  const it = lang === "it";
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [session, setSession] = useState(0);
  const [fromBasket, setFromBasket] = useState(false);

  useEffect(() => {
    const onOpen = (event: Event) => {
      const detail = (event as CustomEvent<{ fromBasket?: boolean }>).detail;
      setFromBasket(Boolean(detail?.fromBasket));
      setSession((n) => n + 1);
    };
    window.addEventListener(PLAN_POPUP_OPEN, onOpen);
    const onPlanClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (!planTripHref(href)) return;
      event.preventDefault();
      event.stopPropagation();
      const url = new URL(href, window.location.href);
      openPlanTripPopup(url.searchParams.get("from") === "basket", url.search.replace(/^\?/, ""));
    };
    document.addEventListener("click", onPlanClick, true);
    const path = window.location.pathname;
    const pending = window.__sdtPlanOpen;
    const wantsPlan = new URLSearchParams(window.location.search).get("plan") === "1";
    if (pending || wantsPlan || path.includes("plan-your-trip") || path.includes("pianifica-il-viaggio")) {
      queueMicrotask(() => onOpen(new CustomEvent(PLAN_POPUP_OPEN, { detail: pending || { fromBasket: new URLSearchParams(window.location.search).get("from") === "basket" } })));
    }
    return () => {
      window.removeEventListener(PLAN_POPUP_OPEN, onOpen);
      document.removeEventListener("click", onPlanClick, true);
    };
  }, []);

  useEffect(() => {
    if (!mounted || !session) return;
    let cancelled = false;
    const heroQuery = new URLSearchParams(window.__sdtPlanQuery || window.location.search);
    const prefill = heroQuery.get("from") === "hero" ? {
      kind: Boolean((heroQuery.get("kind") || "").trim()),
      dates: Boolean((heroQuery.get("when") || "").trim()),
      people: Boolean((heroQuery.get("people") || "").trim()),
      budget: Boolean((heroQuery.get("budget") || "").trim()),
    } : null;
    const seed = seedFromPage();
    const ui = lang === "it" ? "it" : "en";
    const basket = readBasket().map((line) => experienceById(line.id, ui)?.title || line.id);
    const pack = seed.packageSlug ? packageBySlug(seed.packageSlug) : undefined;
    const root = document.querySelector("[data-plan-modal]") as HTMLElement | null;
    if (root) root.dataset.ready = "";
    void import("./popup/plan-flow.js").then(() => {
      if (cancelled) return;
      window.SDTPlanPopup?.mount({
        lang: ui,
        seed,
        prefill,
        basket,
        packageTitle: pack ? pack[ui].title : "",
        logoSrc: "/sardinia-logo.webp",
        autoOpen: true,
        submit: (plan: PlanState, uiLang: "en" | "it") => submitPlan(plan, uiLang),
        data: {
          FLEX_SPAN, GROUPS, ACCESS, ARRIVALS, TRANSFERS, STAYS, WISHES, DIETS, CUISINE,
          MODES, BANDS, LEVELS, LANGS, PACE, AREAS, OCCASIONS, INCLUDES, CHANNELS, CATEGORIES,
          EVENTS: EVENTS.map((event) => ({ id: event.id, en: event.en.name, it: event.it.name })),
        },
      });
    });
    return () => { cancelled = true; };
  }, [lang, mounted, session, fromBasket]);

  if (!mounted || !session) return null;

  return createPortal(
    <div data-plan-modal key={session}>
      <dialog className="wl-modal" data-wl-dialog aria-labelledby="cm-title">
        <div className="wl-shade" data-wl-shade />
        <canvas className="wl-sweep" data-wl-sweep aria-hidden="true" />
        <div className="wl-center" data-wl-center>
          <div className="wl-popup" data-wl-popup tabIndex={-1}>
            <div className="wl-head">
              <div className="wl-arrows">
                <button type="button" className="wl-btn wl-icon" data-wl-back aria-label={it ? "Indietro" : "Back"}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 6 9 12l5.5 6" /></svg>
                </button>
                <button type="button" className="wl-btn wl-icon" data-wl-forward aria-label={it ? "Avanti" : "Next"}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 6 15 12l-5.5 6" /></svg>
                </button>
              </div>
              <div className="wl-as" data-wl-as>
                <img className="wl-logo" src="/sardinia-logo.webp" alt="Sardinia Discovery Travels" />
              </div>
              <button type="button" className="wl-btn wl-icon wl-close" data-wl-close aria-label={it ? "Chiudi" : "Close"}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m7 7 10 10M17 7 7 17" /></svg>
              </button>
            </div>
            <div className="wl-body" data-wl-body />
            <div className="wl-progress">
              <p className="wl-step-name" data-wl-step-name></p>
              <ol className="wl-foot" data-wl-foot aria-label={it ? "Avanzamento" : "Progress"} />
            </div>
          </div>
        </div>
      </dialog>
    </div>,
    document.body,
  );
}
