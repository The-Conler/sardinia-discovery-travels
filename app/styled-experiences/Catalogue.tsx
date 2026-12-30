"use client";

import type { ReactNode } from "react";
import { HIcon } from "../hotels/icons";
import { StockMark } from "../stock/StockLabel";
import { useSiteLang } from "../siteLang";
import { toggleBasket, useBasket } from "../basket/store";
import { basketCopy } from "../basket/copy";
import type { StyledCard } from "./data";
import { KIND_LABEL, KindIcon, kindsFor } from "./kinds";
import "./styled.css";
import { CardExploreLink } from "../CardExplore";

function t(copy: { en: string; it: string }, it: boolean) {
  return it ? copy.it : copy.en;
}

function basketId(card: StyledCard) {
  if (card.href?.startsWith("/off-road/")) return card.href.replace(/^\/off-road\//, "").replace(/\/$/, "");
  return `${card.group}:${card.slug}`;
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function BagCheck() {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

export function Catalogue({ title, cards, showTitle = true, toolbar, showKinds = false, emptyLabel, lead }: { title: { en: string; it: string }; cards: StyledCard[]; showTitle?: boolean; toolbar?: ReactNode; showKinds?: boolean; emptyLabel?: string; lead?: ReactNode }) {
  const lang = useSiteLang();
  const it = lang === "it";
  const basket = useBasket();
  const inBasket = new Set(basket.map((line) => line.id));
  const tip = basketCopy(lang);
  return (
    <div className={showTitle ? "sx-page" : "sx-page sx-page--cards"}>
      {showTitle ? <h1>{t(title, it)}</h1> : null}
      {toolbar}
      {cards.length || lead ? <div className="sx-grid">
        {lead}
        {cards.map((card) => {
          const href = card.href ?? `/${card.group}/${card.slug}`;
          const id = basketId(card);
          const savedBasket = inBasket.has(id);
          const duration = card.duration ?? card.when;
          const place = card.place;
          return (
            <article className="sx-card xp-card" key={`${card.group}-${card.slug}`}>
              <a className="sx-open xp-card-open" href={href} aria-label={t(card.title, it)} />
              <div className="sx-photo xp-card-photo">
                <img src={card.image} alt={t(card.title, it)} />
                <StockMark src={card.image} />
              </div>
              <div className="xp-card-blur" aria-hidden="true" />
              <div className="xp-card-shade" aria-hidden="true" />
              <div className="sx-top xp-card-top">
                <span className="sx-badge xp-card-badge">{t(card.badge, it)}</span>
                {showKinds && kindsFor(card.slug).length ? (
                  <ul className="sx-kinds" aria-label={it ? "Include" : "Includes"}>
                    {kindsFor(card.slug).map((kind) => (
                      <li key={kind}>
                        <span className="sr-only">{t(KIND_LABEL[kind], it)}</span>
                        <KindIcon kind={kind} />
                      </li>
                    ))}
                  </ul>
                ) : null}
              </div>
              <div className="sx-content xp-card-body">
                <h2>{t(card.title, it)}</h2>
                <p className="sx-desc xp-card-desc">{t(card.text, it)}</p>
                {(duration || place || card.people) ? (
                  <div className="sx-meta xp-card-meta">
                    {duration ? <span><HIcon name="clock" size={18} />{t(duration, it)}</span> : null}
                    {place ? <span><HIcon name="pin" size={18} />{t(place, it)}</span> : null}
                    {card.people ? <span><HIcon name="users" size={18} />{t(card.people, it)}</span> : null}
                  </div>
                ) : null}
                <div className="xp-card-cta">
                  <CardExploreLink className="sx-go" href={href}>
                    {it ? "Scopri l'esperienza" : "Explore experience"}
                  </CardExploreLink>
                  <button type="button" className={`xp-card-basket${savedBasket ? " is-on" : ""}`} aria-pressed={savedBasket} aria-label={savedBasket ? tip.addedTip : tip.addTip} onClick={() => toggleBasket(id)}>
                    {savedBasket ? <BagCheck /> : <BagIcon />}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div> : emptyLabel ? <p className="sx-match-none">{emptyLabel}</p> : null}
    </div>
  );
}
