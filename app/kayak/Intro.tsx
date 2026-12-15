"use client";

import { StockMark } from "../stock/StockLabel";
import { useSiteLang } from "../siteLang";

const LEAD = {
  en: "Kayak in Sardinia, naturally spectacular.",
  it: "Kayak in Sardegna, naturalmente spettacolare.",
};

export function KayakIntro() {
  const it = useSiteLang() === "it";
  return (
    <section className="sx-hero" aria-labelledby="kayak-title">
      <div className="sx-hero-media">
        <img src="/kayak/tepilora-1.jpg" alt="" decoding="async" fetchPriority="high" />
        <StockMark src="/kayak/tepilora-1.jpg" corner="right" />
        <div className="sx-hero-shade" />
      </div>
      <div className="sx-hero-copy">
        <h1 id="kayak-title">Kayak</h1>
        <p>{it ? LEAD.it : LEAD.en}</p>
      </div>
    </section>
  );
}
