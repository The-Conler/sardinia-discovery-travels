"use client";

import { useSiteLang } from "../siteLang";
import { CloseCta } from "../CloseCta";
import { StockLabel } from "../stock/StockLabel";
import { Catalogue } from "../styled-experiences/Catalogue";
import { COOKING } from "../styled-experiences/data";
import "../close-cta.css";

const HERO = "/images/stock/experiences/wine.webp";
const LOREM = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

const COPY = {
  en: {
    kitchen: "Sardinian kitchen",
    classes: "Cooking classes",
    line1: "Don't just taste Sardinia.",
    line2: "Experience it.",
    cta: "Plan your culinary journey",
  },
  it: {
    kitchen: "Cucina sarda",
    classes: "Corsi di cucina",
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

      <section className="fw-block" aria-labelledby="fw-kitchen">
        <h2 id="fw-kitchen">{t.kitchen}</h2>
        <p>{LOREM}</p>
      </section>

      <section className="fw-block" aria-labelledby="fw-classes">
        <h2 id="fw-classes">{t.classes}</h2>
        <Catalogue title={{ en: "Cooking classes", it: "Corsi di cucina" }} cards={COOKING} showTitle={false} />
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
