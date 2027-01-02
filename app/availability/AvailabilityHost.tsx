"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { extraFieldsFor } from "../basket/fields";
import { experienceById, maxGuestsFor } from "../basket/lookup";
import { clearBasket, readBasket, removeFromBasket, toggleBasket, updateBasket } from "../basket/store";
import { experienceStock } from "../stock/slots";
import { useSiteLang } from "../siteLang";
import { cardFaceFor } from "./cardFace";
import { AVAIL_OPEN, BASKET_REVIEW_OPEN, type AvailabilityOpen } from "./open";
import { quoteAvailability } from "./quote";
import { submitAvailabilityState } from "./submit";
import "../plan-your-trip/popup/plan-popup.css";
import "./popup/avail-popup.css";
import "./popup/avail-flow.d.ts";

type LineState = {
  id: string;
  title: string;
  photo: string;
  photoPos?: string;
  category: string;
  meta: string[];
  page: string;
  date: string;
  period: string;
  people: number;
  maxGuests: number;
  mode: "date" | "period";
  answers: Record<string, string>;
  extras: { id: string; label: string; options: { value: string; label: string }[] }[];
};

function linesFromBasket(lang: "en" | "it"): LineState[] {
  return readBasket().map((line) => {
    const item = experienceById(line.id, lang);
    const face = cardFaceFor(line.id, lang);
    const src = face?.photo || (item ? (item.image || experienceStock(item.title) || "") : "");
    return {
      id: line.id,
      title: face?.title || item?.title || line.id,
      photo: src,
      photoPos: face?.photoPos,
      category: face?.category || item?.category || "",
      meta: face?.meta || [],
      page: item?.page || "",
      date: line.date,
      period: line.period,
      people: Math.min(maxGuestsFor(line.id, lang), Math.max(1, line.people)),
      maxGuests: maxGuestsFor(line.id, lang),
      mode: line.period && !line.date ? "period" : "date",
      answers: { ...line.answers },
      extras: extraFieldsFor(line.id).map((field) => ({
        id: field.id,
        label: lang === "it" ? field.label.it : field.label.en,
        options: field.options.map((option) => ({ value: option.value, label: lang === "it" ? option.it : option.en })),
      })),
    };
  });
}

function persistBasket(state: { lines?: LineState[] }) {
  const keep = new Set((state.lines || []).map((line) => line.id));
  readBasket().forEach((line) => {
    if (!keep.has(line.id)) removeFromBasket(line.id);
  });
  (state.lines || []).forEach((line) => {
    updateBasket(line.id, { date: line.date, period: line.period, people: line.people, answers: line.answers });
  });
}

export function AvailabilityHost() {
  const lang = useSiteLang();
  const ui = lang === "it" ? "it" : "en";
  const it = ui === "it";
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [session, setSession] = useState(0);
  const [job, setJob] = useState<{ mode: "experience" | "basket"; seed: Record<string, unknown> } | null>(null);

  useEffect(() => {
    const onAvail = (event: Event) => {
      const detail = (event as CustomEvent<AvailabilityOpen>).detail;
      if (!detail) return;
      const perPerson = Boolean(detail.rates?.some((row) => row.adult != null || row.reduced != null || row.child != null));
      const face = cardFaceFor(detail.id, ui);
      setJob({
        mode: "experience",
        seed: {
          ...detail,
          title: face?.title || detail.title,
          photo: face?.photo || detail.photo,
          photoPos: face?.photoPos,
          category: face?.category || "",
          meta: face?.meta || [],
          people: Math.min(detail.maxGuests, Math.max(1, detail.people || 1)),
          perPerson,
          exclusive: false,
          basketChoice: "",
          contact: { name: "", email: "", phone: "", country: "", channel: "", notes: "", privacy: false },
        },
      });
      setSession((n) => n + 1);
    };
    const onBasket = () => {
      const lines = linesFromBasket(ui);
      if (!lines.length) return;
      setJob({
        mode: "basket",
        seed: {
          lines,
          contact: { name: "", email: "", phone: "", country: "", channel: "", notes: "", privacy: false },
        },
      });
      setSession((n) => n + 1);
    };
    window.addEventListener(AVAIL_OPEN, onAvail);
    window.addEventListener(BASKET_REVIEW_OPEN, onBasket);
    queueMicrotask(() => {
      if (window.__sdtAvailOpen) onAvail(new CustomEvent(AVAIL_OPEN, { detail: window.__sdtAvailOpen }));
      if (window.__sdtBasketReview || (window.location.pathname.includes("experience-basket") && readBasket().length)) onBasket();
    });
    return () => {
      window.removeEventListener(AVAIL_OPEN, onAvail);
      window.removeEventListener(BASKET_REVIEW_OPEN, onBasket);
    };
  }, [ui]);

  useEffect(() => {
    if (!mounted || !job || !session) return;
    let cancelled = false;
    void import("./popup/avail-flow.js").then(() => {
      if (cancelled) return;
      window.SDTAvailPopup?.mount({
        lang: ui,
        mode: job.mode,
        seed: job.seed,
        logoSrc: "/sardinia-logo.webp",
        autoOpen: true,
        quote: (state: Record<string, unknown>) => quoteAvailability({
          date: String(state.date || ""),
          people: Number(state.people) || 1,
          exclusive: Boolean(state.exclusive),
          perPerson: Boolean(state.perPerson),
          rates: (state.rates || []) as never,
        }, ui),
        onChange: (state: Record<string, unknown>) => {
          if (job.mode === "basket") persistBasket(state as { lines?: LineState[] });
          if (job.mode === "experience") {
            const id = String(state.id || "");
            if (!id) return;
            const on = state.basketChoice === "on" || state.basketOn === true;
            const present = readBasket().some((line) => line.id === id);
            if (on && !present) toggleBasket(id);
            if (!on && present && state.basketChoice === "off") toggleBasket(id);
            if (on || present) {
              updateBasket(id, { date: String(state.date || ""), people: Number(state.people) || 1 });
            }
          }
        },
        submit: async (state: Record<string, unknown>, submitLang: "en" | "it", mode: "experience" | "basket") => {
          if (mode === "experience") {
            const choiceId = String(state.choiceId || "");
            const choices = (state.choices || []) as { id: string; label: string }[];
            const choice = choices.find((item) => item.id === choiceId) || choices[0];
            if (choice) state.choiceLabel = choice.label;
          } else {
            persistBasket(state as { lines?: LineState[] });
          }
          const result = await submitAvailabilityState(state, submitLang, mode);
          if (result.ok && mode === "basket") clearBasket();
          return result;
        },
      });
    });
    return () => {
      cancelled = true;
      window.SDTAvailPopup?.unmount();
    };
  }, [job, session, mounted, ui]);

  if (!mounted) return null;

  return createPortal(
    <div data-avail-modal key={session}>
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
