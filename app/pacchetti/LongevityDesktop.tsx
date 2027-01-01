"use client";

import { UiArrow, UiCheck, UiCross, UiChevronLeft, UiChevronRight } from "../UiGlyph";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { toggleBasket, updateBasket, useBasket } from "../basket/store";
import { detailCopy } from "../experience-detail/copy";
import { useSiteLang } from "../siteLang";
import { PK } from "./copy";
import { THEMES, packageDays } from "./packages";
import type { SamplePackage } from "./packages";
import { longevityDayPhoto, longevitySrc } from "./longevityPhotos";
import { packageDayHeading, packageDayPhoto, packageDuration, packageGallery, packagePlace, packagePriceLine } from "./packageMedia";
import { packagePhotoAlt, packagePhotoFocus, packagePhotoSrcSet } from "./packagePhoto";
import "../experience-detail/experience-detail.css";
import "./longevity-gallery.css";
import "./longevity-desktop.css";

const FAV_KEY = "sdt-experience-favourites";

function optionParts(name: string) {
  const [duration, ...rest] = name.split(":");
  return { duration: duration.trim(), subtitle: rest.join(":").trim() };
}

function mosaicFor(pkg: SamplePackage, lang: "it" | "en") {
  const gallery = packageGallery(pkg, lang);
  if (pkg.slug === "coastal-explorer-west-coast-cycling") {
    const pick = ["alghero-bike-day", "alghero-to-bosa", "dscn4570", "dscn5037"];
    return pick.map((name) => gallery.find((photo) => photo.src.includes(name))).filter((photo): photo is NonNullable<typeof photo> => Boolean(photo));
  }
  return gallery.slice(0, 4);
}

function readFavs(): string[] {
  try {
    const raw = JSON.parse(window.localStorage.getItem(FAV_KEY) || "[]");
    return Array.isArray(raw) ? raw.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function AboutIcon({ name }: { name: "leaf" | "users" | "people" | "utensils" }) {
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "leaf") return <svg {...common}><path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" /><path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" /></svg>;
  if (name === "users") return <svg {...common}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
  if (name === "people") return <svg {...common}><circle cx="12" cy="8" r="4" /><path d="M4 21a8 8 0 0 1 16 0" /></svg>;
  return <svg {...common}><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" /></svg>;
}

export function LongevityDesktop({ pkg }: { pkg: SamplePackage }) {
  const lang = useSiteLang() === "it" ? "it" : "en";
  const it = lang === "it";
  const copy = pkg[lang];
  const t = PK[lang];
  const detail = detailCopy(it);
  const theme = THEMES.find((item) => item.id === pkg.theme)?.[lang] ?? (it ? "Natura" : "Nature");
  const chips = (copy.themes ?? "").split("·").map((item) => item.trim()).filter(Boolean);
  const basket = useBasket();
  const basketId = `pkg:${pkg.slug}`;
  const inBasket = basket.some((line) => line.id === basketId);
  const [optionId, setOptionId] = useState(pkg.options?.[0]?.id ?? "4");
  const [openDays, setOpenDays] = useState<Set<number>>(() => new Set([0]));
  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [saved, setSaved] = useState(false);
  const [copied, setCopied] = useState(false);
  const [light, setLight] = useState<number | null>(null);
  const days = packageDays(pkg, lang, optionId);
  const gallery = packageGallery(pkg, lang);
  const mosaic = mosaicFor(pkg, lang);
  const extra = Math.max(0, gallery.length - mosaic.length);
  const duration = packageDuration(pkg, lang, optionId);
  const place = packagePlace(pkg, lang);
  const priceLine = packagePriceLine(pkg, lang);
  const dates = pkg.dates.map((item) => item[lang]).filter(Boolean);
  const requestHref = `/plan-your-trip?package=${pkg.slug}&lang=${lang}${date ? `&when=${encodeURIComponent(date)}` : dates[0] ? `&when=${encodeURIComponent(dates[0])}` : ""}&people=${guests}`;
  const aboutSource = (copy.highlights?.length ? copy.highlights : copy.notes ?? []).slice(0, 4);
  const aboutIcons = ["leaf", "users", "people", "utensils"] as const;
  const about = pkg.slug === "longevity-in-sardinia" ? [
    {
      icon: "leaf" as const,
      label: it ? "Natura" : "Nature",
      text: it ? "Ritrovare il contatto con la natura nel bosco di Santa Barbara" : "Reconnect with nature in the Santa Barbara forest",
    },
    {
      icon: "users" as const,
      label: it ? "Tradizioni" : "Traditions",
      text: it ? "Pane pistoccu, culurgiones e tradizioni pastorali" : "Traditional bread, culurgiones and shepherd traditions",
    },
    {
      icon: "people" as const,
      label: it ? "Persone" : "People",
      text: copy.highlights?.find((item) => /comunit|community/i.test(item)) ?? (it ? "Incontri con la comunità locale" : "Meetings with the local community"),
    },
    {
      icon: "utensils" as const,
      label: it ? "Gastronomia" : "Gastronomy",
      text: copy.highlights?.find((item) => /gastronom|panific/i.test(item)) ?? (it ? "Laboratori gastronomici e di panificazione" : "Gastronomic and bread-making workshops"),
    },
  ] : aboutSource.map((text, index) => ({
    icon: aboutIcons[index] ?? "leaf",
    label: index === 0 ? theme : (it ? "Il viaggio" : "The trip"),
    text,
  }));

  useEffect(() => {
    setSaved(readFavs().includes(basketId));
  }, [basketId]);

  useEffect(() => {
    if (light == null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLight(null);
      if (event.key === "ArrowRight") setLight((index) => (index == null ? index : (index + 1) % gallery.length));
      if (event.key === "ArrowLeft") setLight((index) => (index == null ? index : (index - 1 + gallery.length) % gallery.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [light]);

  const choose = (id: string) => {
    setOptionId(id);
    setOpenDays(new Set([0]));
  };

  const toggleSave = () => {
    const current = readFavs();
    const next = current.includes(basketId) ? current.filter((id) => id !== basketId) : [...current, basketId];
    try { window.localStorage.setItem(FAV_KEY, JSON.stringify(next)); } catch { /* ignore */ }
    setSaved(next.includes(basketId));
  };

  const share = async () => {
    const title = copy.title;
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title, text: title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } catch { /* clipboard unavailable */ }
    }
  };

  const addSelection = () => {
    if (inBasket) {
      toggleBasket(basketId);
      return;
    }
    toggleBasket(basketId);
    updateBasket(basketId, { date, people: guests, answers: { [it ? "Durata" : "Duration"]: optionId } });
  };

  const openPhoto = (src: string) => {
    const index = gallery.findIndex((photo) => photo.src === src);
    setLight(index < 0 ? 0 : index);
  };

  const photo = light == null ? null : gallery[light];

  return (
    <div className="ed lg-d">
      <div className="ed-wrap ed-desk">
        <div className="ed-crumb-row">
          <nav className="ed-crumbs" aria-label="Breadcrumb">
            <span><a href={it ? "/pacchetti" : "/packages"}>{it ? "Pacchetti" : "Packages"}</a></span>
            <span><span className="ed-sep">/</span><span className="ed-current">{copy.title}</span></span>
          </nav>
        </div>

        <header className="ed-title lg-d-title">
          <div className="lg-d-title-row">
            <h1>{copy.title}</h1>
            <span className="lg-d-badge">{theme}</span>
            <div className="ed-meta-actions">
              <button type="button" aria-pressed={saved} onClick={toggleSave}>{saved ? detail.saved : detail.save}</button>
              <button type="button" onClick={share}>{copied ? detail.copied : detail.share}</button>
            </div>
          </div>
          <div className="lg-d-meta">
            <p>
              <span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2" /><path d="M8 3v4M16 3v4M3 11h18" /></svg>
                {dates[0] ? `${duration} · ${dates[0]}` : duration}
              </span>
              <span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M12 21s6.5-5.4 6.5-10.2A6.5 6.5 0 0 0 5.5 10.8C5.5 15.6 12 21 12 21Z" /><circle cx="12" cy="10.6" r="2.1" /></svg>
                {place}
              </span>
            </p>
            {chips.length ? (
              <ul className="lg-d-chips">
                {chips.map((chip) => <li key={chip}>{chip}</li>)}
              </ul>
            ) : null}
          </div>
        </header>

        {mosaic[0] ? (
        <div className={`ed-bento n${Math.min(4, mosaic.length)}`}>
          <button type="button" className="ed-hero" onClick={() => openPhoto(mosaic[0].src)}>
            <img src={mosaic[0].src} srcSet={packagePhotoSrcSet(mosaic[0].src)} sizes={packagePhotoSrcSet(mosaic[0].src) ? "60vw" : undefined} alt={mosaic[0].alt} style={packagePhotoFocus(mosaic[0].src) ? { objectPosition: packagePhotoFocus(mosaic[0].src) } : undefined} />
          </button>
          {mosaic[1] ? (
          <div className="ed-side-shots">
            <button type="button" className="ed-tile" onClick={() => openPhoto(mosaic[1].src)}>
              <img src={mosaic[1].src} srcSet={packagePhotoSrcSet(mosaic[1].src)} sizes={packagePhotoSrcSet(mosaic[1].src) ? "30vw" : undefined} alt={mosaic[1].alt} style={packagePhotoFocus(mosaic[1].src) ? { objectPosition: packagePhotoFocus(mosaic[1].src) } : undefined} />
            </button>
            <div className="ed-side-bottom">
              {mosaic.slice(2).map((item) => (
                <button type="button" key={item.src} className="ed-tile" onClick={() => openPhoto(item.src)}>
                  <img src={item.src} srcSet={packagePhotoSrcSet(item.src)} sizes={packagePhotoSrcSet(item.src) ? "20vw" : undefined} alt={item.alt} style={packagePhotoFocus(item.src) ? { objectPosition: packagePhotoFocus(item.src) } : undefined} />
                </button>
              ))}
            </div>
          </div>
          ) : null}
          {extra > 0 ? (
            <button type="button" className="ed-more" onClick={() => setLight(0)}>+{extra} {detail.photos}</button>
          ) : null}
        </div>
        ) : null}

        <div className="ed-split">
          <div className="ed-main">
            <p className="ed-lead">{copy.overview ?? copy.intro}</p>
            {copy.quote ? <blockquote className="lg-d-quote">{it ? `«${copy.quote}»` : `“${copy.quote}”`}</blockquote> : null}

            <section className="lg-d-about">
              <h2>{it ? "Il viaggio" : "About this trip"}</h2>
              <div className="ed-about">
                {about.map((item) => (
                  <div className="ed-about-item" key={item.label}>
                    <span className="ed-about-icon"><AboutIcon name={item.icon} /></span>
                    <div>
                      <strong>{item.label}</strong>
                      <p>{item.text}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {pkg.options?.length ? (
              <section className="lg-d-choose" aria-label={it ? "Scegli il tuo itinerario" : "Choose your itinerary"}>
                <h2>{it ? "Scegli il tuo itinerario" : "Choose your itinerary"}</h2>
                <div className="lg-d-options" role="radiogroup" aria-label={it ? "Durata del viaggio" : "Trip length"}>
                  {pkg.options.map((option) => {
                    const parts = optionParts(option.name[lang]);
                    const on = option.id === optionId;
                    return (
                      <button key={option.id} type="button" role="radio" aria-checked={on} className={on ? "is-on" : ""} onClick={() => choose(option.id)}>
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

            <section className="lg-d-journey">
              <article className="ed-card">
                <h2>{t.journeyTitle.replace(/\.$/, "")}</h2>
                <ol className="lg-d-days" key={optionId}>
                  {days.map((day, index) => {
                    const open = openDays.has(index);
                    const longevityPhoto = pkg.slug === "longevity-in-sardinia" ? longevityDayPhoto(day.title, day.text, index) : null;
                    const dayPhoto = longevityPhoto ? longevitySrc(longevityPhoto.filename) : packageDayPhoto(pkg, day, index, lang);
                    const dayAlt = longevityPhoto ? (it ? longevityPhoto.alt_it : longevityPhoto.alt_en) : packagePhotoAlt(dayPhoto, lang) || copy.title;
                    return (
                      <li key={`${optionId}-${day.title}`}>
                        <span className="lg-d-dot" aria-hidden="true" />
                        <div className={`lg-d-day acc${open ? " is-open" : ""}`}>
                          <button
                            type="button"
                            className="acc-q"
                            aria-expanded={open}
                            onClick={() => setOpenDays((prev) => {
                              const next = new Set(prev);
                              if (next.has(index)) next.delete(index);
                              else next.add(index);
                              return next;
                            })}
                          >
                            <span>
                              <small>{`${it ? "GIORNO" : "DAY"} ${index + 1}`}</small>
                              <strong>{packageDayHeading(pkg, day.title, lang)}</strong>
                            </span>
                            <i className="acc-icon is-plus" aria-hidden="true" />
                          </button>
                          <div className="acc-a">
                            <div className="acc-in">
                              <div className="acc-body">
                                <p>{day.text}</p>
                                {dayPhoto ? (
                                  <img src={dayPhoto} srcSet={packagePhotoSrcSet(dayPhoto)} sizes={packagePhotoSrcSet(dayPhoto) ? "40vw" : undefined} alt={dayAlt} loading="lazy" decoding="async" style={packagePhotoFocus(dayPhoto) ? { objectPosition: packagePhotoFocus(dayPhoto) } : undefined} />
                                ) : null}
                              </div>
                            </div>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ol>
              </article>
            </section>
          </div>

          <aside className="ed-book">
            <div className="ed-booking">
              <h2>{it ? "Richiedi questo viaggio" : "Request this trip"}</h2>
              <p className="lg-d-fare">{priceLine}</p>
              {dates[0] ? <p className="lg-d-fare">{dates.join(" · ")}</p> : null}
              {pkg.options?.length ? (
              <label>
                {it ? "Durata preferita" : "Preferred duration"}
                <select value={optionId} onChange={(event) => choose(event.target.value)}>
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
              <a className="ed-primary" href={requestHref}>{it ? "Richiedi questo viaggio" : "Request this trip"} <UiArrow /></a>
              <button type="button" className="ed-secondary" aria-pressed={inBasket} onClick={addSelection}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 7h15l-1.5 9h-12z" /><path d="M6 7 5 4H2" /><circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg>
                {inBasket ? (it ? "Nella selezione" : "In your trip selection") : (it ? "Aggiungi alla selezione" : "Add to my trip selection")}
              </button>
              <p className="lg-d-note">{it ? "Nessun pagamento è richiesto e nessuna prenotazione è confermata in questa fase." : "No payment is required, and no confirmed booking is made at this stage."}</p>
            </div>
          </aside>
        </div>

        <div className="lg-d-cards">
          {copy.highlights?.length ? (
            <article className="ed-card">
              <h2>{it ? "In evidenza" : "Highlights"}</h2>
              <ul className="ed-inc">
                {copy.highlights.map((item) => (
                  <li key={item}><span className="ed-check" aria-hidden="true"><UiCheck /></span><span>{item}</span></li>
                ))}
              </ul>
            </article>
          ) : null}
          <article className="ed-card">
            <h2>{detail.included}</h2>
            <div className="ed-inc">
              {copy.included.length ? (
                <div>
                  <h3>{detail.includedHead}</h3>
                  <ul>
                    {copy.included.map((item) => (
                      <li key={item}><span className="ed-check" aria-hidden="true"><UiCheck /></span><span>{item}</span></li>
                    ))}
                  </ul>
                </div>
              ) : null}
              {copy.excluded.length ? (
                <div>
                  <h3>{detail.excludedHead}</h3>
                  <ul>
                    {copy.excluded.map((item) => (
                      <li key={item} className="is-out"><span className="ed-cross" aria-hidden="true"><UiCross /></span><span>{item}</span></li>
                    ))}
                  </ul>
                </div>
              ) : null}
            </div>
          </article>
          <article className="ed-card">
            <h2>{t.tabInfo}</h2>
            <ul className="ed-plain">
              {copy.note ? <li>{copy.note}</li> : null}
              {dates[0] ? <li>{it ? "Date" : "Dates"}: {dates.join(" · ")}</li> : null}
              <li>{it ? "Durata" : "Duration"}: {duration}</li>
              <li>{it ? "Luogo" : "Location"}: {place}</li>
              <li>{it ? "Prezzo" : "Price"}: {priceLine}</li>
            </ul>
          </article>
        </div>
      </div>

      {photo ? createPortal(
        <div className="lg-lightbox" role="dialog" aria-modal="true" aria-label={photo.alt} onClick={() => setLight(null)}>
          <button type="button" className="lg-lightbox-close" onClick={() => setLight(null)} aria-label={it ? "Chiudi" : "Close"}><UiCross /></button>
          <button type="button" className="lg-lightbox-nav is-prev" onClick={(event) => { event.stopPropagation(); setLight((index) => (index == null ? index : (index - 1 + gallery.length) % gallery.length)); }} aria-label={it ? "Foto precedente" : "Previous photo"}><UiChevronLeft /></button>
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={photo.src} alt={photo.alt} decoding="async" />
          </figure>
          <button type="button" className="lg-lightbox-nav is-next" onClick={(event) => { event.stopPropagation(); setLight((index) => (index == null ? index : (index + 1) % gallery.length)); }} aria-label={it ? "Foto successiva" : "Next photo"}><UiChevronRight /></button>
        </div>,
        document.body,
      ) : null}
    </div>
  );
}
