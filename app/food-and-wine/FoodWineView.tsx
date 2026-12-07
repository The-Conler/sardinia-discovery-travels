"use client";

import { useSiteLang } from "../siteLang";

const COPY = {
  en: {
    line1: "Don't just taste Sardinia.",
    line2: "Experience it.",
    cta: "Plan your culinary journey",
  },
  it: {
    line1: "Non limitarti ad assaggiare la Sardegna.",
    line2: "Vivila.",
    cta: "Pianifica il tuo viaggio gastronomico",
  },
};

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function FoodWineView() {
  const lang = useSiteLang();
  const t = COPY[lang];
  return (
    <section className="fw-end" aria-labelledby="fw-end-title">
      <div className="fw-end-inner">
        <h2 id="fw-end-title">
          <span>{t.line1}</span>
          <span className="fw-end-accent">{t.line2}</span>
        </h2>
        <span className="fw-end-rule" aria-hidden="true" />
        <a className="fw-pill" href="/contact">{t.cta} <Arrow /></a>
      </div>
    </section>
  );
}
