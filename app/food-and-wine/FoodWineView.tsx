"use client";

import { useSiteLang } from "../siteLang";
import { CloseCta } from "../CloseCta";
import { StockLabel } from "../stock/StockLabel";
import { Catalogue } from "../styled-experiences/Catalogue";
import { COOKING } from "../styled-experiences/data";
import "../close-cta.css";

const HERO = "/images/stock/experiences/wine.jpg";
const LOREM = "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.";

const FOOD = [
  { title: "Wine Tour", titleIt: "Tour del vino", image: "/images/stock/experiences/wine.jpg" },
  { title: "Cheese Tasting", titleIt: "Degustazione di formaggi", image: "/images/stock/experiences/cheese.jpg" },
  { title: "Oil Tasting", titleIt: "Degustazione di olio", image: "/images/stock/experiences/oil.jpg" },
  { title: "Mirto", titleIt: "Mirto", image: "/images/stock/experiences/mirto.jpg" },
  { title: "Beekeeper", titleIt: "Apicoltore", image: "/images/stock/experiences/beekeeper.jpg" },
  { title: "Shepherd Life", titleIt: "Vita del pastore", image: "/images/stock/experiences/shepherd.jpg" },
];

const COPY = {
  en: {
    kitchen: "Sardinian kitchen",
    classes: "Cooking classes",
    experiences: "Food experiences",
    line1: "Don't just taste Sardinia.",
    line2: "Experience it.",
    cta: "Plan your culinary journey",
  },
  it: {
    kitchen: "Cucina sarda",
    classes: "Corsi di cucina",
    experiences: "Esperienze a tavola",
    line1: "Non limitarti ad assaggiare la Sardegna.",
    line2: "Vivila.",
    cta: "Pianifica il tuo viaggio gastronomico",
  },
};

export function FoodWineView() {
  const lang = useSiteLang();
  const it = lang === "it";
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

      <section className="fw-block" aria-labelledby="fw-experiences">
        <h2 id="fw-experiences">{t.experiences}</h2>
        <div className="fw-grid">
          {FOOD.map((item) => (
            <article className="fw-card" key={item.title}>
              <div className="fw-photo">
                <img src={item.image} alt="" />
                <StockLabel />
              </div>
              <div className="fw-copy">
                <h3>{it ? item.titleIt : item.title}</h3>
                <p>{LOREM}</p>
              </div>
            </article>
          ))}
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
