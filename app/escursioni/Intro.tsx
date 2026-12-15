"use client";

import { StockMark } from "../stock/StockLabel";
import { useSiteLang } from "../siteLang";

const LEAD = {
  en: "Guided discoveries across coast, peaks, and trails.",
  it: "Percorsi guidati tra costa, cime e sentieri.",
};

export function EscursioniIntro() {
  const it = useSiteLang() === "it";
  return (
    <section className="sx-hero" aria-labelledby="escursioni-title">
      <div className="sx-hero-media">
        <img src="/experiences/escursioni.png" alt="" decoding="async" fetchPriority="high" />
        <StockMark src="/experiences/escursioni.png" corner="right" />
        <div className="sx-hero-shade" />
      </div>
      <div className="sx-hero-copy">
        <h1 id="escursioni-title">Escursioni</h1>
        <p>{it ? LEAD.it : LEAD.en}</p>
      </div>
    </section>
  );
}
