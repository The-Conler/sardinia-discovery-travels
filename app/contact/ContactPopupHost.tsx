"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useSiteLang, useStoredLang } from "../siteLang";
import { emptyData } from "./contactData";
import { submitContactRequest } from "./submit";
import { CONTACT_POPUP_OPEN, contactHref, openContactPopup } from "./open";
import { listedMaxGuests } from "../basket/lookup";
import "./popup/contact-popup.css";

type ContactPlan = {
  askSlug: string;
  askTitle: string;
  people: number;
  transfer: string;
  phone: string;
  email: string;
  message: string;
  fileName: string;
  whatsapp: string;
  rather: string;
  otherApp: string;
  date: string;
  time: string;
  method: string;
  methodId: string;
  maxGuests: number;
  privacy: boolean;
  language: string;
};

const CONSENT = {
  en: "I agree to the processing of my personal data to answer this request.",
  it: "Acconsento al trattamento dei miei dati personali per rispondere a questa richiesta.",
  nl: "Ik ga akkoord met de verwerking van mijn persoonsgegevens om dit verzoek te beantwoorden.",
} as const;

function seedFromPage(): Partial<ContactPlan> {
  const q = new URLSearchParams(window.__sdtContactQuery || window.location.search);
  window.__sdtContactQuery = "";
  const slug = q.get("experience") || "";
  const title = q.get("title") || "";
  const listed = slug ? listedMaxGuests(slug, "en") : null;
  const maxGuests = listed || 40;
  return {
    askSlug: slug,
    askTitle: title || slug,
    people: Math.min(2, maxGuests),
    maxGuests,
  };
}

function contactMessage(plan: ContactPlan) {
  const lines = [
    plan.message.trim(),
    plan.askTitle ? `Asking about: ${plan.askTitle}` : "",
    plan.askSlug ? `Experience: ${plan.askSlug}` : "",
    plan.askSlug || plan.askTitle ? `People: ${plan.people}` : "",
    plan.transfer ? `Transfer: ${plan.transfer}` : "",
    plan.fileName ? `File: ${plan.fileName}` : "",
    plan.whatsapp ? `WhatsApp: ${plan.whatsapp}` : "",
    plan.rather ? `Alternative contact: ${plan.rather}` : "",
    plan.otherApp ? `Messaging app: ${plan.otherApp}` : "",
    plan.date ? `Appointment date: ${plan.date}` : "",
    plan.time ? `Appointment time: ${plan.time}` : "",
    plan.phone.trim() ? `Phone: ${plan.phone.trim()}` : "",
    plan.email.trim() ? `Email: ${plan.email.trim()}` : "",
    plan.method ? `Contact method: ${plan.method}` : "",
    plan.methodId ? `Contact ID: ${plan.methodId}` : "",
  ].filter(Boolean);
  return lines.join("\n");
}

async function sendContact(plan: ContactPlan) {
  void import("../analytics").then((mod) => mod.trackGenerateLead("contact"));
  const replyVia = plan.method === "whatsapp" || plan.whatsapp === "yes" ? "whatsapp" : "email";
  return submitContactRequest({
    ...emptyData,
    mode: "quick",
    phone: plan.phone.trim(),
    email: plan.email.trim(),
    message: contactMessage(plan),
    replyVia,
    quickPeople: plan.askSlug || plan.askTitle ? plan.people : 0,
    quickDates: plan.date || "",
  });
}

export function ContactPopupHost() {
  const lang = useSiteLang();
  const stored = useStoredLang();
  const it = lang === "it";
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [session, setSession] = useState(0);

  useEffect(() => {
    const onOpen = () => setSession((n) => n + 1);
    window.addEventListener(CONTACT_POPUP_OPEN, onOpen);
    const onContactClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (!contactHref(href)) return;
      event.preventDefault();
      event.stopPropagation();
      const url = new URL(href, window.location.href);
      openContactPopup(url.search.replace(/^\?/, ""));
    };
    document.addEventListener("click", onContactClick, true);
    const path = window.location.pathname;
    const wantsContact = new URLSearchParams(window.location.search).get("contact") === "1";
    if (window.__sdtContactOpen || wantsContact || path.includes("/contact") || path.includes("/contatti")) {
      queueMicrotask(() => onOpen());
    }
    return () => {
      window.removeEventListener(CONTACT_POPUP_OPEN, onOpen);
      document.removeEventListener("click", onContactClick, true);
    };
  }, []);

  useEffect(() => {
    if (!mounted || !session) return;
    let cancelled = false;
    const seed = seedFromPage();
    const root = document.querySelector("[data-contact-modal]") as HTMLElement | null;
    if (root) root.dataset.ready = "";
    void import("./popup/contact-flow.js").then(() => {
      if (cancelled) return;
      const api = (window as unknown as { SDTContactPopup?: { mount: (opts: unknown) => void } }).SDTContactPopup;
      api?.mount({
        lang: lang === "it" ? "it" : "en",
        consent: CONSENT[stored],
        seed,
        logoSrc: "/sardinia-logo.webp",
        autoOpen: true,
        submit: (plan: ContactPlan) => sendContact(plan),
      });
    });
    return () => { cancelled = true; };
  }, [lang, stored, mounted, session]);

  if (!mounted || !session) return null;

  return createPortal(
    <div data-contact-modal key={session}>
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
