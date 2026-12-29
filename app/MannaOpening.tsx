"use client";

import { UiArrow } from "./UiGlyph";

import { useState, type ReactNode } from "react";
import { HeroSearchMobile, type HeroSearchField } from "./HeroSearchMobile";
import { StockMark } from "./stock/StockLabel";
import { MannaStrip, type MannaCard } from "./MannaStrip";
import "./manna-opening.css";

export function MannaOpening({
  hero,
  heroAlt,
  pill,
  line1,
  line2,
  explore,
  plan,
  onExplore,
  search,
  cards,
  stripLabel,
  pauseLabel,
  playLabel,
  holdStrip = false,
  onCardActivate,
  openLabel,
  mobileSearch,
  compactMobile,
}: {
  hero: string;
  heroAlt: string;
  pill: string;
  line1: string;
  line2: string;
  explore: string;
  plan: string;
  onExplore: () => void;
  search: ReactNode;
  cards: MannaCard[];
  stripLabel: string;
  pauseLabel: string;
  playLabel: string;
  holdStrip?: boolean;
  onCardActivate?: (index: number) => void;
  openLabel?: (title: string) => string;
  mobileSearch?: {
    it: boolean;
    summary: string;
    fields: HeroSearchField[];
    onSearch: () => void;
    desktopBar?: boolean;
  };
  compactMobile?: {
    kicker: string;
    title: string;
    prompt: string;
  };
}) {
  const [paused, setPaused] = useState(false);

  return (
    <section className={`manna-open${compactMobile ? " manna-open--compact" : ""}`} aria-label={pill}>
      <div className="manna-band">
        <div className="manna-media">
          <img src={hero} alt={heroAlt} decoding="async" fetchPriority="high" />
          <StockMark src={hero} corner="right" />
          <div className="manna-scrim" aria-hidden="true" />
        </div>
        <div className="manna-wrap">
          <div className="manna-copy">
            <p className="manna-pill">{pill}</p>
            <h1>
              <span>{line1}</span>
              <span>{line2}</span>
            </h1>
            {compactMobile ? (
              <div className="manna-compact-copy">
                <p>{compactMobile.kicker}</p>
                <h1 className="manna-compact-title">{compactMobile.title}</h1>
              </div>
            ) : null}
          </div>
          <div className="manna-bottom">
            <div className="manna-search">
              {search}
              {mobileSearch ? <HeroSearchMobile {...mobileSearch} desktopBar compactPrompt={compactMobile?.prompt} /> : null}
            </div>
            <div className="manna-actions">
              <button type="button" className="button-02 manna-cta" onClick={onExplore}>
                <span className="inner">{explore}</span>
                <span className="circle" aria-hidden="true"><span><UiArrow /></span></span>
              </button>
              <a className="button-02 manna-cta is-dark" href="/plan-your-trip">
                <span className="inner">{plan}</span>
                <span className="circle" aria-hidden="true"><span><UiArrow /></span></span>
              </a>
            </div>
          </div>
        </div>
        <button
          type="button"
          className="manna-pause"
          aria-label={paused ? playLabel : pauseLabel}
          aria-pressed={paused}
          onClick={() => setPaused((value) => !value)}
        >
          {paused ? (
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M8 5.5v13l11-6.5z" fill="#121313" /></svg>
          ) : (
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M7 5h3.2v14H7zm6.8 0H17v14h-3.2z" fill="#121313" /></svg>
          )}
        </button>
      </div>
      <MannaStrip cards={cards} paused={paused || holdStrip} label={stripLabel} onCardActivate={onCardActivate} openLabel={openLabel} />
    </section>
  );
}
