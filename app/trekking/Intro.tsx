"use client";

import { StockMark } from "../stock/StockLabel";
import { useSiteLang } from "../siteLang";

const TITLE = { en: "Trekking", it: "Trekking" };
const LEAD = {
  en: "A light walk along the old Mandas–Arbatax railway, among bridges, tunnels and wild landscapes.",
  it: "Una camminata leggera lungo l’antica ferrovia Mandas–Arbatax, tra ponti, gallerie e paesaggi selvaggi.",
};

export function TrekkingIntro() {
  const it = useSiteLang() === "it";
  return (
    <section className="sx-hero" aria-labelledby="trekking-title">
      <div className="sx-hero-media">
        <img src="/trekking/railway.jpg" alt="" decoding="async" fetchPriority="high" />
        <StockMark src="/trekking/railway.jpg" corner="right" />
        <div className="sx-hero-shade" />
      </div>
      <div className="sx-hero-copy">
        <h1 id="trekking-title">{it ? TITLE.it : TITLE.en}</h1>
        <p>{it ? LEAD.it : LEAD.en}</p>
      </div>
    </section>
  );
}
