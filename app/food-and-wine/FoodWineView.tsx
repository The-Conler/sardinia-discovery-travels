"use client";

import { useSiteLang } from "../siteLang";
import { CloseCta } from "../CloseCta";
import { StockLabel } from "../stock/StockLabel";
import "../close-cta.css";

const HERO = "/images/stock/experiences/wine.jpg";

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

export function FoodWineView() {
  const lang = useSiteLang();
  const t = COPY[lang];
  return (
    <>
      <section className="fw-hero" aria-label="Food & Wine">
        <div className="fw-hero-media" aria-hidden="true">
          <img src={HERO} alt="" />
        </div>
        <div className="fw-hero-shade" aria-hidden="true" />
        <StockLabel corner="right" />
        <div className="fw-hero-copy">
          <h1>Food & Wine</h1>
        </div>
      </section>
      <div className="fw-end">
        <CloseCta
          id="fw-end-title"
          line1={t.line1}
          line2={t.line2}
          cta={t.cta}
          href="/contact"
        />
      </div>
    </>
  );
}
