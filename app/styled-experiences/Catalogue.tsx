"use client";

import type { ReactNode } from "react";
import { HIcon } from "../hotels/icons";
import { StockMark } from "../stock/StockLabel";
import { useSiteLang } from "../siteLang";
import type { StyledCard } from "./data";
import { KIND_LABEL, KindIcon, kindsFor } from "./kinds";
import "./styled.css";

function t(copy: { en: string; it: string }, it: boolean) {
  return it ? copy.it : copy.en;
}

export function Catalogue({ title, cards, showTitle = true, toolbar, showKinds = false, emptyLabel }: { title: { en: string; it: string }; cards: StyledCard[]; showTitle?: boolean; toolbar?: ReactNode; showKinds?: boolean; emptyLabel?: string }) {
  const it = useSiteLang() === "it";
  return (
    <div className={showTitle ? "sx-page" : "sx-page sx-page--cards"}>
      {showTitle ? <h1>{t(title, it)}</h1> : null}
      {toolbar}
      {cards.length ? <div className="sx-grid">
        {cards.map((card) => {
          const href = card.href ?? `/${card.group}/${card.slug}`;
          const foot = card.place ?? card.when;
          return (
            <article className="sx-card" key={`${card.group}-${card.slug}`}>
              <a className="sx-open" href={href} aria-label={t(card.title, it)} />
              <div className="sx-photo">
                <img src={card.image} alt="" />
                <StockMark src={card.image} />
              </div>
              <div className="sx-content">
                <div className="sx-top">
                  <span className="sx-badge">{t(card.badge, it)}</span>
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
                <div>
                  <h2>{t(card.title, it)}</h2>
                  <p className="sx-desc">{t(card.text, it)}</p>
                </div>
                {(card.duration || card.when || card.people) ? (
                  <div className="sx-meta">
                    {(card.duration ?? card.when) ? <span><HIcon name="clock" size={18} />{t((card.duration ?? card.when)!, it)}</span> : <span />}
                    {card.people ? <span><HIcon name="users" size={18} />{t(card.people, it)}</span> : card.duration && card.when ? <span><HIcon name="clock" size={18} />{t(card.when, it)}</span> : null}
                  </div>
                ) : null}
                <div className="sx-footer">
                  {foot ? (
                    <div className="sx-foot">
                      <HIcon name={card.place ? "pin" : "clock"} size={18} />
                      <div><strong>{t(foot, it)}</strong></div>
                    </div>
                  ) : <span />}
                  <a className="sx-go" href={href} aria-label={t(card.title, it)}>
                    <HIcon name="arrowRight" size={18} />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div> : emptyLabel ? <p className="sx-match-none">{emptyLabel}</p> : null}
    </div>
  );
}
