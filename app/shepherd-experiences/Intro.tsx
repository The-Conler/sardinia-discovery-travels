"use client";

import { StockMark } from "../stock/StockLabel";
import { useSiteLang } from "../siteLang";

const TITLE = { en: "Shepherd experiences", it: "Esperienze del pastore" };
const LEAD = { en: "Close your eyes and open your mind.", it: "Chiudi gli occhi e apri la mente." };

export function ShepherdIntro() {
  const it = useSiteLang() === "it";
  return (
    <section className="sx-hero" aria-labelledby="shepherd-title">
      <div className="sx-hero-media">
        <img src="/shepherd-experiences/goats.jpg" alt="" decoding="async" fetchPriority="high" />
        <StockMark src="/shepherd-experiences/goats.jpg" corner="right" />
        <div className="sx-hero-shade" />
      </div>
      <div className="sx-hero-copy">
        <h1 id="shepherd-title">{it ? TITLE.it : TITLE.en}</h1>
        <p>{it ? LEAD.it : LEAD.en}</p>
      </div>
    </section>
  );
}
