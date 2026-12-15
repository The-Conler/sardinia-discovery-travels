"use client";

import { StockMark } from "../stock/StockLabel";
import { useSiteLang } from "../siteLang";

const TITLE = { en: "Workshop", it: "Laboratorio" };
const LEAD = {
  en: "Discover traditional Sardinian weaving in Seulo, in a workshop active for more than 40 years.",
  it: "Scopri la tessitura tradizionale sarda a Seulo, in un laboratorio attivo da oltre 40 anni.",
};

export function WorkshopIntro() {
  const it = useSiteLang() === "it";
  return (
    <section className="sx-hero" aria-labelledby="workshop-title">
      <div className="sx-hero-media">
        <img src="/workshop/loom.jpg" alt="" decoding="async" fetchPriority="high" />
        <StockMark src="/workshop/loom.jpg" corner="right" />
        <div className="sx-hero-shade" />
      </div>
      <div className="sx-hero-copy">
        <h1 id="workshop-title">{it ? TITLE.it : TITLE.en}</h1>
        <p>{it ? LEAD.it : LEAD.en}</p>
      </div>
    </section>
  );
}
