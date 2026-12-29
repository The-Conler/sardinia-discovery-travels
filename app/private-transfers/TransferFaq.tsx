"use client";

import { useState } from "react";
import { useSiteLang } from "../siteLang";
import { TRANSFER_COPY } from "./copy";

export function TransferFaq({ mockupHeader = false }: { mockupHeader?: boolean }) {
  const lang = useSiteLang();
  const t = TRANSFER_COPY[lang];
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="pt-faq" aria-labelledby="pt-faq-title">
      {mockupHeader ? (
        <div className="ht-head">
          <div>
            <p className="ht-kicker">FAQ</p>
            <h2 id="pt-faq-title" className="ht-title">{lang === "it" ? "Buono a sapersi" : "Good to know"}</h2>
          </div>
          <p className="ht-lead">{lang === "it" ? "Tariffe fisse, attesa, bagagli e cancellazione." : "Fixed fares, waiting time, luggage and cancellation."}</p>
        </div>
      ) : (
        <div className="pt-faq-head">
          <h2 id="pt-faq-title">
            {t.faqTitleBefore} <em>{t.faqTitleAccent}</em>
            {t.faqTitleAfter}
          </h2>
        </div>
      )}
      <div className="pt-faq-list">
        {t.faqs.map((item, i) => {
          const isOpen = open === i;
          return (
            <div key={item.q} className={`pt-faq-item${isOpen ? " is-open" : ""}`}>
              <button
                type="button"
                className="pt-faq-q"
                aria-expanded={isOpen}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                <span>{item.q}</span>
                <svg className="pt-faq-chevron" viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
              </button>
              <div className="pt-faq-a" aria-hidden={!isOpen}>
                <div className="pt-faq-in">
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
