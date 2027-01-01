"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { useSiteLang, useStoredLang } from "../siteLang";
import { emptyData } from "./contactData";
import { submitContactRequest } from "./submit";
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
  privacy: boolean;
  language: string;
};

const LEGAL = [
  "Sardinia Discovery Travels di Claudio Alias",
  "P.IVA 03012880906",
  "Cod. Fisc. LSACLD95H16L093P",
  "Via Giovanni XXIII 2/a, 07029 Tempio Pausania (SS)",
  "Bacino SUAP Tempio Pausania N. Protocollo 4894",
  "REVO Specialty Liability Travel Agencies N. OX00052607",
  "Allianz Enterprise RC N. 506336849",
];

function seedFromPage(): Partial<ContactPlan> {
  const q = new URLSearchParams(window.location.search);
  const slug = q.get("experience") || "";
  const title = q.get("title") || "";
  return {
    askSlug: slug,
    askTitle: title || slug,
    people: 2,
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
    plan.method ? `Contact method: ${plan.method}` : "",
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
    quickDates: [plan.date, plan.time].filter(Boolean).join(" "),
  });
}

const CONSENT = {
  en: "I agree to the processing of my personal data to answer this request.",
  it: "Acconsento al trattamento dei miei dati personali per rispondere a questa richiesta.",
  nl: "Ik ga akkoord met de verwerking van mijn persoonsgegevens om dit verzoek te beantwoorden.",
} as const;

export function ContactView() {
  const lang = useSiteLang();
  const stored = useStoredLang();
  const it = lang === "it";
  const [ready, setReady] = useState(false);
  const [mounted, setMounted] = useState(false);
  useEffect(() => { setMounted(true); }, []);

  useEffect(() => {
    if (!mounted) return;
    let cancelled = false;
    const seed = seedFromPage();
    void import("./popup/contact-flow.js").then(() => {
      if (cancelled) return;
      const api = (window as unknown as { SDTContactPopup?: { mount: (opts: unknown) => void } }).SDTContactPopup;
      api?.mount({
        lang: lang === "nl" ? "en" : lang,
        consent: CONSENT[stored],
        seed,
        logoSrc: "/sardinia-logo.webp",
        autoOpen: true,
        submit: (plan: ContactPlan) => sendContact(plan),
      });
      setReady(true);
    });
    return () => { cancelled = true; };
  }, [lang, stored, mounted]);

  return (
    <div className="ct-popup-page">
      <main>
        <div>
          <h1>{it ? "Contatto" : "Contact"}</h1>
          <p>Via Giovanni XXIII 2/a, 07029 Tempio Pausania (SS)</p>
          <ul>
            {LEGAL.map((line) => <li key={line}>{line}</li>)}
          </ul>
          <button type="button" className="ct-popup-reopen" data-contact-reopen onClick={() => {
            (window as unknown as { SDTContactFlow?: { open: () => void } }).SDTContactFlow?.open();
          }}>{it ? "Contatto" : "Contact"}</button>
        </div>
      </main>
      {mounted ? createPortal(
        <div data-contact-modal>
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
      ) : null}
      <span hidden>{ready ? "ready" : ""}</span>
    </div>
  );
}
