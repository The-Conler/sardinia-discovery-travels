"use client";

import { useState } from "react";
import { useSiteLang } from "../siteLang";
import { TRANSFER_COPY } from "./copy";

export function TransferFaq() {
  const t = TRANSFER_COPY[useSiteLang()];
  const [open, setOpen] = useState<number | null>(null);
  return (
    <section className="accordion pt-faq" aria-labelledby="pt-faq-title">
      <div className="pt-faq-head">
        <p>{t.faqIntro}</p>
        <h2 id="pt-faq-title">{t.faqTitle}</h2>
      </div>
      <div className="content">
        <p className="pt-faq-label">{t.faqLabel}</p>
        <div className="pt-faq-list">
          {t.faqs.map((item, i) => {
            const isOpen = open === i;
            return (
              <div key={item.q} className={`item acc${isOpen ? " is-open" : ""}`}>
                <button
                  type="button"
                  className="acc-q"
                  aria-expanded={isOpen}
                  onClick={() => setOpen(isOpen ? null : i)}
                >
                  <span>{item.q}</span>
                  <i className="acc-icon is-plus" aria-hidden="true" />
                </button>
                <div className="acc-a" aria-hidden={!isOpen}>
                  <div className="acc-in">
                    <p className="acc-body">{item.a}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
