"use client";

import { UiArrow } from "../UiGlyph";

import { toggleBasket, useBasket } from "../basket/store";
import { useSiteLang } from "../siteLang";
import { PK } from "./copy";
import { LONGEVITY_HERO, longevitySrc } from "./longevityPhotos";
import type { SamplePackage } from "./packages";
import "./longevity-opening.css";

function ClockIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 6v6l4 2" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s6.5-5.4 6.5-10.2A6.5 6.5 0 0 0 5.5 10.8C5.5 15.6 12 21 12 21Z" />
      <circle cx="12" cy="10.6" r="2.1" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

export function LongevityOpening({ pkg }: { pkg: SamplePackage }) {
  const lang = useSiteLang() === "it" ? "it" : "en";
  const it = lang === "it";
  const copy = pkg[lang];
  const t = PK[lang];
  const basket = useBasket();
  const basketId = `pkg:${pkg.slug}`;
  const inBasket = basket.some((line) => line.id === basketId);
  const requestHref = `/plan-your-trip?package=${pkg.slug}&lang=${lang}`;
  const duration = it ? "4 / 5 / 7 giorni" : "4 / 5 / 7 days";
  const place = pkg.place?.[lang] ?? "Ogliastra · Villagrande Strisaili";
  const addLabel = inBasket
    ? (it ? "Rimuovi dal viaggio" : "Remove from trip")
    : (it ? "Aggiungi al viaggio" : "Add to trip");

  return (
    <section className="lg-open" aria-label={copy.title}>
      <div className="lg-open-hero">
        <img
          src={longevitySrc(LONGEVITY_HERO.filename)}
          alt={it ? LONGEVITY_HERO.alt_it : LONGEVITY_HERO.alt_en}
          width={LONGEVITY_HERO.width}
          height={LONGEVITY_HERO.height}
        />
        <div className="lg-open-hero-top" aria-hidden="true" />
        <div className="lg-open-hero-fade" aria-hidden="true" />
        <div className="lg-open-bar">
          <a className="lg-open-back" href={it ? "/pacchetti" : "/packages"}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m15 18-6-6 6-6" /></svg>
            {it ? "Indietro" : "Back"}
          </a>
          <button
            type="button"
            className="lg-open-iconbtn"
            aria-pressed={inBasket}
            aria-label={inBasket ? (it ? "Rimuovi dalla selezione" : "Remove from your trip") : (it ? "Aggiungi al tuo viaggio" : "Add to your trip")}
            onClick={() => toggleBasket(basketId)}
          >
            <BagIcon />
          </button>
        </div>
      </div>

      <header className="lg-open-intro">
        <p className="lg-open-badge">Blue Zone</p>
        <h1>{copy.title}</h1>
        <p className="lg-open-meta">
          <span><ClockIcon />{duration}</span>
          <i aria-hidden="true" />
          <span><PinIcon />{place}</span>
        </p>
        <p className="lg-open-lead">{copy.intro}</p>
        <div className="lg-open-actions">
          <a id="lg-open-quote" className="lg-open-quote button-02" href={requestHref}>
            <span className="inner">{t.quote}</span>
            <span className="circle" aria-hidden="true"><span><UiArrow /></span></span>
          </a>
          <button type="button" className={`lg-open-add button-02${inBasket ? " is-on" : ""}`} aria-pressed={inBasket} onClick={() => toggleBasket(basketId)}>
            <span className="inner">{addLabel}</span>
            <span className="circle" aria-hidden="true"><span><UiArrow /></span></span>
          </button>
        </div>
      </header>
    </section>
  );
}
