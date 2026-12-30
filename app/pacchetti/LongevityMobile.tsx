"use client";

import { UiArrow } from "../UiGlyph";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { openBasketDrawer, toggleBasket, updateBasket, useBasket } from "../basket/store";
import { useSiteLang } from "../siteLang";
import { LongevityGallery } from "./LongevityGallery";
import { packageDays, THEMES } from "./packages";
import type { SamplePackage } from "./packages";
import { packageDayHeading, packageDayPhoto, packageDuration, packageGallery, packagePlace, packagePriceLine } from "./packageMedia";
import { COASTAL_SLUG } from "./coastalPhotos";
import { packagePhotoAlt, packagePhotoFocus, packagePhotoSrcSet } from "./packagePhoto";
import "./longevity-mobile.css";

function optionParts(name: string) {
  const [duration, ...rest] = name.split(":");
  return { duration: duration.trim(), subtitle: rest.join(":").trim() };
}

export function LongevityMobile({ pkg }: { pkg: SamplePackage }) {
  const lang = useSiteLang() === "it" ? "it" : "en";
  const it = lang === "it";
  const copy = pkg[lang];
  const basket = useBasket();
  const basketId = `pkg:${pkg.slug}`;
  const inBasket = basket.some((line) => line.id === basketId);
  const [more, setMore] = useState(false);
  const [optionId, setOptionId] = useState(pkg.options?.[0]?.id ?? "4");
  const [openDays, setOpenDays] = useState<Set<number>>(() => new Set());
  const [knowOpen, setKnowOpen] = useState(false);
  const [barAway, setBarAway] = useState(false);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const footer = document.getElementById("main-footer") || document.querySelector(".site-footer");
      if (!footer) return;
      const top = footer.getBoundingClientRect().top;
      const view = window.visualViewport?.height || window.innerHeight;
      setBarAway((away) => {
        if (!away && top < view - 8) return true;
        if (away && top > view + 24) return false;
        return away;
      });
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    window.visualViewport?.addEventListener("resize", onScroll);
    window.visualViewport?.addEventListener("scroll", onScroll);
    const wrapper = document.getElementById("smooth-wrapper");
    wrapper?.addEventListener("scroll", onScroll, { passive: true });
    type ST = { addEventListener: (t: string, fn: () => void) => void; removeEventListener: (t: string, fn: () => void) => void };
    let scrollTrigger: ST | undefined;
    const attach = () => {
      const next = (window as unknown as { ScrollTrigger?: ST }).ScrollTrigger;
      if (!next || scrollTrigger) return;
      scrollTrigger = next;
      next.addEventListener("scroll", onScroll);
    };
    attach();
    const boot = window.setInterval(() => {
      attach();
      if (scrollTrigger) window.clearInterval(boot);
    }, 40);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.visualViewport?.removeEventListener("resize", onScroll);
      window.visualViewport?.removeEventListener("scroll", onScroll);
      wrapper?.removeEventListener("scroll", onScroll);
      scrollTrigger?.removeEventListener("scroll", onScroll);
      window.clearInterval(boot);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  const days = packageDays(pkg, lang, optionId);
  const gallery = packageGallery(pkg, lang);
  const hero = gallery[0];
  const theme = THEMES.find((item) => item.id === pkg.theme)?.[lang] ?? (it ? "Natura" : "Nature");
  const duration = packageDuration(pkg, lang, optionId);
  const place = packagePlace(pkg, lang);
  const priceLine = packagePriceLine(pkg, lang);
  const dates = pkg.dates.map((item) => item[lang]).filter(Boolean);
  const intro = copy.intro;
  const long = intro.length > 150;
  const shown = !long || more ? intro : `${intro.slice(0, 148).trim()}…`;
  const requestHref = `/plan-your-trip?package=${pkg.slug}&lang=${lang}${date ? `&when=${encodeURIComponent(date)}` : ""}&people=${guests}`;

  const addSelection = () => {
    if (!inBasket) toggleBasket(basketId);
    updateBasket(basketId, { date, people: guests, answers: { [it ? "Durata" : "Duration"]: optionId } });
    openBasketDrawer();
  };

  const bar = (
    <div className={`lg-m-bar${barAway ? " is-away" : ""}`} aria-hidden={barAway} inert={barAway || undefined}>
      <span>
        <b>{priceLine}</b>
        <small>{dates[0] || duration}</small>
      </span>
      <a href={requestHref}>{it ? "Richiedi" : "Request"}</a>
      <button type="button" className="lg-m-bar-bag" aria-label={it ? "Apri la selezione" : "Open your trip selection"} onClick={() => openBasketDrawer()}>
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
        {basket.length > 0 ? <i>{basket.length}</i> : null}
      </button>
    </div>
  );

  return (
    <div className="lg-m">
      <section className="lg-m-hero">
        {hero ? <img src={hero.src} srcSet={packagePhotoSrcSet(hero.src)} sizes="(max-width: 767px) 200vw, 100vw" alt={hero.alt} style={packagePhotoFocus(hero.src) ? { objectPosition: packagePhotoFocus(hero.src) } : undefined} /> : null}
        <div className="lg-m-hero-fade" aria-hidden="true" />
        <a className="lg-m-back" href={it ? "/pacchetti" : "/packages"}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></svg>
          {it ? "Indietro" : "Back"}
        </a>
        <div className="lg-m-hero-copy">
          <p className="lg-m-pill">{theme}</p>
          <h1>{copy.title}</h1>
          <p className="lg-m-meta">
            <span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 11h18" /></svg>
              {dates[0] ? `${duration} · ${dates[0]}` : duration}
            </span>
            <span>
              <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 21s6.5-5.4 6.5-10.2A6.5 6.5 0 0 0 5.5 10.8C5.5 15.6 12 21 12 21Z" /><circle cx="12" cy="10.6" r="2.1" /></svg>
              {place}
            </span>
          </p>
          {copy.themes ? <p className="lg-m-tags">{copy.themes.replaceAll(" · ", " · ")}</p> : null}
        </div>
      </section>
      <div className="lg-m-lead">
        <p className="lg-m-intro">{shown}</p>
        {long ? (
          <button type="button" className="lg-m-more" onClick={() => setMore((open) => !open)}>
            {more ? (it ? "Mostra meno" : "Show less") : (it ? "Leggi di più" : "Read more")}
          </button>
        ) : null}
      </div>

      <section className="lg-m-facts">
        <div>
          <span className="lg-m-ico" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 11h18" /></svg>
          </span>
          <span><small>{it ? "Durata" : "Duration"}</small><strong>{duration}</strong></span>
        </div>
        <div>
          <span className="lg-m-ico" aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z" /><circle cx="7.5" cy="7.5" r="1.2" /></svg>
          </span>
          <span><small>{it ? "Prezzo" : "Price"}</small><strong>{priceLine}</strong></span>
        </div>
      </section>

      {copy.quote ? <blockquote className="lg-m-quote">{it ? `«${copy.quote}»` : `“${copy.quote}”`}</blockquote> : null}

      {pkg.options?.length ? (
      <section className="lg-m-choose" aria-label={it ? "Scegli il tuo itinerario" : "Choose your itinerary"}>
        <h2>{it ? "Scegli il tuo itinerario" : "Choose your itinerary"}</h2>
        <div role="radiogroup" aria-label={it ? "Durata del viaggio" : "Trip length"}>
          {pkg.options.map((option) => {
            const parts = optionParts(option.name[lang]);
            const on = option.id === optionId;
            return (
              <button key={option.id} type="button" role="radio" aria-checked={on} className={on ? "is-on" : ""} onClick={() => { setOptionId(option.id); setOpenDays(new Set()); }}>
                <span>
                  <strong>{parts.duration}</strong>
                  <small>{parts.subtitle}</small>
                </span>
                <i aria-hidden="true" />
              </button>
            );
          })}
        </div>
      </section>
      ) : null}

      <section className="lg-m-itin" aria-label={it ? "Itinerario" : "Itinerary"}>
        <h2>{it ? "Itinerario" : "Itinerary"}</h2>
        <ol>
          {days.map((day, index) => {
            const open = openDays.has(index);
            return (
              <li key={`${optionId}-${day.title}`}>
                <span className="lg-m-dot" aria-hidden="true" />
                <div className={`lg-m-day${open ? " is-open" : ""}`}>
                  <button type="button" aria-expanded={open} onClick={() => setOpenDays((prev) => {
                    const next = new Set(prev);
                    if (next.has(index)) next.delete(index);
                    else next.add(index);
                    return next;
                  })}>
                    <span>
                      {new RegExp(`^(day|giorno)\\s+${index + 1}\\b`, "i").test(day.title) ? null : <small>{`${it ? "GIORNO" : "DAY"} ${index + 1}`}</small>}
                      <strong>{packageDayHeading(pkg, day.title, lang)}</strong>
                    </span>
                    <i aria-hidden="true" />
                  </button>
                  <div className="lg-m-day-body"><div>
                    <p>{day.text}</p>
                    {pkg.slug === COASTAL_SLUG ? (() => {
                      const daySrc = packageDayPhoto(pkg, day, index, lang);
                      if (!daySrc) return null;
                      return <img className="lg-m-day-photo" src={daySrc} srcSet={packagePhotoSrcSet(daySrc)} sizes="92vw" alt={packagePhotoAlt(daySrc, lang)} loading="lazy" decoding="async" style={packagePhotoFocus(daySrc) ? { objectPosition: packagePhotoFocus(daySrc) } : undefined} />;
                    })() : null}
                  </div></div>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <LongevityGallery it={it} headingId="lg-gallery-title-mobile" photos={gallery} caption={pkg.slug === COASTAL_SLUG ? (it ? "Fotografie del viaggio in bicicletta lungo la costa ovest." : "Photographs from the west coast cycling journey.") : undefined} />

      <section className="lg-m-included">
        <h2>{it ? "Incluso" : "Included"}</h2>
        <ul>
          {copy.included.map((item) => (
            <li key={item}>
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12 5 5L20 7" /></svg>
              {item}
            </li>
          ))}
        </ul>
      </section>

      <section className={`lg-m-know${knowOpen ? " is-open" : ""}`}>
        <button type="button" aria-expanded={knowOpen} onClick={() => setKnowOpen((open) => !open)}>
          <span>{it ? "Buono a sapersi" : "Good to know"}</span>
          <i aria-hidden="true" />
        </button>
        <div className="lg-m-know-body"><div>
          {copy.note ? <p>{copy.note}</p> : null}
          <ul>{copy.excluded.map((item) => <li key={item}>{item}</li>)}</ul>
        </div></div>
      </section>

      <section className="lg-m-form" id="lg-m-request">
        <h2>{it ? "Richiedi questo viaggio" : "Request this trip"}</h2>
        {pkg.options?.length ? (
        <label>
          {it ? "Durata preferita" : "Preferred duration"}
          <select value={optionId} onChange={(event) => { setOptionId(event.target.value); setOpenDays(new Set()); }}>
            {pkg.options.map((option) => <option key={option.id} value={option.id}>{optionParts(option.name[lang]).duration}</option>)}
          </select>
        </label>
        ) : null}
        <label>
          {it ? "Data" : "Date"}
          <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
        </label>
        <label>
          {it ? "Ospiti" : "Guests"}
          <input type="number" min={1} max={30} value={guests} onChange={(event) => setGuests(Math.max(1, Math.min(30, Number(event.target.value) || 1)))} />
        </label>
        <a className="lg-m-submit" href={requestHref}>{it ? "Richiedi questo viaggio" : "Request this trip"} <UiArrow /></a>
        <button type="button" className="lg-m-add" onClick={addSelection}>{inBasket ? (it ? "Nella selezione" : "In your trip selection") : (it ? "Aggiungi alla selezione" : "Add to my trip selection")}</button>
      </section>
      {mounted ? createPortal(bar, document.body) : null}
    </div>
  );
}
