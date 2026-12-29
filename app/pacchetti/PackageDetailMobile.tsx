"use client";

import { UiArrow } from "../UiGlyph";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PK } from "./copy";
import { THEMES, carnivalDayPhoto, carnivalPhotoFocus, packageDays, packageFare, packageStay } from "./packages";
import { PackageOptions } from "./PackageOptions";
import type { SamplePackage } from "./packages";
import { useSiteLang } from "../siteLang";
import { StockLabel } from "../stock/StockLabel";
import { isStockPhoto, packageStock } from "../stock/slots";
import { toggleBasket, useBasket } from "../basket/store";
import { splitAtDistanceLine, parseDayHike } from "./hikeViz";
import { LONGEVITY_HERO, longevityDayPhoto, longevitySrc } from "./longevityPhotos";
import { CAMMINI_SLUG } from "./camminiPhotos";
import { COASTAL_SLUG, coastalDayPhoto, coastalSrc } from "./coastalPhotos";
import { packagePhotoAlt, packagePhotoFocus, packagePhotoSrcSet } from "./packagePhoto";

function money(amount: number, lang: "it" | "en") {
  const whole = Math.round(amount).toString().replace(/\B(?=(\d{3})+(?!\d))/g, lang === "it" ? "." : ",");
  return lang === "it" ? `€${whole} / persona` : `€${whole} / person`;
}

function Icon({ name }: { name: "back" | "calendar" | "clock" | "people" | "euro" | "check" | "cross" | "basket" | "chevron" }) {
  const svg = { viewBox: "0 0 24 24", width: 18, height: 18, fill: "none", stroke: name === "cross" ? "rgba(248,244,238,.55)" : "#11b6bb", strokeWidth: name === "basket" ? 1.55 : 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (name === "back") return <svg {...svg}><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></svg>;
  if (name === "calendar") return <svg {...svg}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>;
  if (name === "clock") return <svg {...svg}><circle cx="12" cy="12" r="8" /><path d="M12 8v4.5l3 1.5" /></svg>;
  if (name === "people") return <svg {...svg}><circle cx="9" cy="8" r="3" /><path d="M3.5 19c.6-3 2.6-4.6 5.5-4.6S14 16 14.5 19" /><circle cx="17" cy="9" r="2.2" /><path d="M16 14.6c2 .3 3.4 1.6 4 4.4" /></svg>;
  if (name === "euro") return <svg {...svg}><path d="M17 7.5A6 6 0 1 0 17 16.5" /><path d="M4 10.5h8M4 13.5h8" /></svg>;
  if (name === "check") return <svg {...svg}><path d="m5 12 5 5L20 7" /></svg>;
  if (name === "cross") return <svg {...svg}><path d="m7 7 10 10M17 7 7 17" /></svg>;
  if (name === "chevron") return <svg {...svg} width={16} height={16}><path d="m6 9 6 6 6-6" /></svg>;
  return <svg {...svg}><path d="M6 7h15l-1.5 9h-12z" /><path d="M6 7 5 4H2" /><circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg>;
}

const DAY_PHOTOS = [
  "/images/stock/experiences/alghero.webp",
  "/images/stock/experiences/bosa.webp",
  "/images/stock/experiences/castelsardo.webp",
  "/images/stock/experiences/cagliari.webp",
  "/images/stock/experiences/barumini.webp",
  "/images/stock/experiences/porto-flavia.webp",
  "/images/stock/packages/sardinia-hiking.webp",
  "/images/stock/experiences/trekking.webp",
];

function splitDay(title: string) {
  const parts = title.split(/\s+[–—-]\s+/);
  const first = parts[0]?.trim() ?? "";
  if (/^\d/.test(first) && parts.length > 1) return { date: first, heading: parts.slice(1).join(" – ") };
  if (/^\d/.test(first)) return { date: first, heading: "" };
  return { date: "", heading: title };
}

export function PackageDetailMobile({ pkg }: { pkg: SamplePackage }) {
  const lang = useSiteLang() === "it" ? "it" : "en";
  const it = lang === "it";
  const t = PK[lang];
  const copy = pkg[lang];
  const longevity = pkg.slug === "longevity-in-sardinia";
  const photos = pkg.images.filter(Boolean);
  const photo = longevity ? longevitySrc(LONGEVITY_HERO.filename) : photos[0] || packageStock(pkg.slug) || "";
  const theme = THEMES.find((item) => item.id === pkg.theme)?.[lang] ?? "";
  const dates = pkg.dates.map((item) => item[lang]).filter(Boolean);
  const group = copy.notes?.find((note) => /grupp|person|people|persone/i.test(note)) ?? "";
  const peopleMatch = group.match(/(\d+)\s*[–-]\s*(\d+)/) || group.match(/(\d+)/);
  const groupText = peopleMatch
    ? `${peopleMatch[2] ? `${peopleMatch[1]}–${peopleMatch[2]}` : peopleMatch[1]} ${it ? "persone" : "people"}`
    : "";
  const price = packageFare(pkg, lang) ?? (pkg.priceFrom == null ? (it ? "Su richiesta" : "On request") : money(pkg.priceFrom, lang));
  const carnival = pkg.slug === "pacchetto-carnevale";
  const barLead = pkg.priceFrom == null
    ? (it ? "Su misura · su richiesta" : "Tailor-made · on request")
    : carnival
      ? money(pkg.priceFrom, lang)
      : (it ? `Da ${money(pkg.priceFrom, lang)}` : `From ${money(pkg.priceFrom, lang)}`);
  const facts = [
    dates.length ? { icon: "calendar" as const, label: it ? "Date" : "Dates", text: dates.join(" · ") } : null,
    pkg.days > 0 ? { icon: "clock" as const, label: it ? "Durata" : "Duration", text: pkg.stay ? packageStay(pkg, lang) : (it ? `${pkg.days} giorni · ${pkg.nights} notti` : `${pkg.days} days · ${pkg.nights} nights`) } : null,
    groupText ? { icon: "people" as const, label: it ? "Gruppo" : "Group", text: groupText } : null,
    { icon: "euro" as const, label: pkg.fare || carnival ? (it ? "Prezzo" : "Price") : (it ? "Prezzo da" : "Price from"), text: price },
  ].filter((row): row is { icon: "calendar" | "clock" | "people" | "euro"; label: string; text: string } => !!row);
  const params = new URLSearchParams({ package: pkg.slug, lang });
  if (dates[0]) params.set("when", dates[0]);
  const requestHref = `/plan-your-trip?${params.toString()}`;
  const basket = useBasket();
  const basketId = `pkg:${pkg.slug}`;
  const inBasket = basket.some((line) => line.id === basketId);
  const [openIntro, setOpenIntro] = useState(false);
  const [openDays, setOpenDays] = useState<Set<number>>(() => new Set([0]));
  const [optionId, setOptionId] = useState(pkg.options?.[0]?.id ?? "");
  const days = packageDays(pkg, lang, optionId);
  const [tab, setTab] = useState<"itinerary" | "included" | "info">("itinerary");
  const [barOn, setBarOn] = useState(false);
  const [barAway, setBarAway] = useState(false);
  const requestRef = useRef<HTMLAnchorElement>(null);
  const backRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    const place = () => {
      const back = backRef.current;
      const header = document.querySelector<HTMLElement>(".travel-header");
      const hero = back?.closest(".pkd-phone-hero");
      if (!back || !header || !hero) return;
      if (!window.matchMedia("(max-width: 768px)").matches) {
        back.style.top = "";
        return;
      }
      const top = Math.max(84, Math.round(header.getBoundingClientRect().height + 12));
      back.style.top = `${top}px`;
    };
    place();
    const frame = window.requestAnimationFrame(place);
    window.addEventListener("resize", place);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener("resize", place);
    };
  }, [pkg.slug]);

  useEffect(() => {
    setOpenIntro(false);
    setTab("itinerary");
    setOpenDays(new Set([0]));
    setOptionId(pkg.options?.[0]?.id ?? "");
  }, [pkg.slug]);

  useEffect(() => {
    const button = requestRef.current ?? document.getElementById("lg-open-quote");
    if (!button) return;
    const onScroll = () => {
      const rect = button.getBoundingClientRect();
      const mobile = window.matchMedia("(max-width: 768px)").matches;
      // Keep the sticky bar hidden while any part of the main request button is still on screen.
      const ctaVisible = rect.width > 0 && rect.bottom > 0 && rect.top < window.innerHeight;
      setBarOn(mobile && !ctaVisible);
      const footer = document.getElementById("main-footer");
      setBarAway(!!footer && footer.getBoundingClientRect().top < window.innerHeight - 24);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [pkg.slug]);

  const tabs = [
    ["itinerary", it ? "Itinerario" : "Itinerary"],
    ["included", it ? "Incluso" : "Included"],
    ["info", "Info"],
  ] as const;

  const bar = barOn ? (
    <div className={`pkd-phone-bar${barAway ? " is-away" : ""}`}>
      <b>{barLead}</b>
      <a href={requestHref}>{it ? "Richiedi" : "Request"} <UiArrow /></a>
    </div>
  ) : null;

  if (longevity) return null;

  return (
    <div className="pkd-phone">
      {longevity ? null : (
        <>
      <section className="pkd-phone-hero">
        {photo ? <img src={photo} srcSet={packagePhotoSrcSet(photo)} sizes={packagePhotoSrcSet(photo) ? "100vw" : undefined} alt={packagePhotoAlt(photo, lang) || "Sardinia travel photo"} style={carnivalPhotoFocus(photo) || packagePhotoFocus(photo) ? { objectPosition: carnivalPhotoFocus(photo) || packagePhotoFocus(photo) } : undefined} /> : null}
        <span className="pkd-phone-shade" />
        {photo && isStockPhoto(photo) ? <StockLabel corner="right" /> : null}
        <a ref={backRef} className="pkd-phone-back" href={it ? "/pacchetti" : "/packages"} aria-label={it ? "Torna ai pacchetti" : "Back to Packages"}><Icon name="back" /></a>
        <div className="pkd-phone-copy">
          {theme ? <p>{theme}</p> : null}
          <h2>{copy.title}</h2>
          {copy.themes ? <p className="pkd-themes">{copy.themes}</p> : null}
          <div className={`pkd-phone-intro acc${openIntro ? " is-open" : ""}`}>
            <div className="acc-a">
              <div className="acc-in"><p className="acc-body">{copy.overview ?? copy.intro}</p></div>
            </div>
          </div>
          <button type="button" onClick={() => setOpenIntro((open) => !open)}>
            {openIntro ? (it ? "Mostra meno ⌃" : "Show less ⌃") : (it ? "Leggi di più ⌄" : "Read more ⌄")}
          </button>
        </div>
      </section>

      <ul className="pkd-phone-facts">
        {facts.map((fact) => (
          <li key={fact.label}>
            <span className="pkd-phone-fact-label"><Icon name={fact.icon} />{fact.label}</span>
            <strong>{fact.text}</strong>
          </li>
        ))}
      </ul>

      <div className="pkd-phone-actions">
        <a className="pkd-phone-request button-02" href={requestHref} ref={requestRef}>
          <span className="inner">{it ? "Richiedi questo viaggio" : "Request this trip"}</span>
          <span className="circle" aria-hidden="true"><span><UiArrow /></span></span>
        </a>
        <button type="button" className={inBasket ? "is-on" : ""} aria-pressed={inBasket} aria-label={inBasket ? (it ? "Rimuovi dalla selezione" : "Remove from your trip") : (it ? "Aggiungi al tuo viaggio" : "Add to your trip")} onClick={() => toggleBasket(basketId)}>
          <Icon name="basket" />
        </button>
      </div>
        </>
      )}

      <div className="pkd-phone-tabs" role="tablist">
        {tabs.map(([id, label]) => (
          <button key={id} type="button" role="tab" aria-selected={tab === id} className={tab === id ? "is-on" : ""} onClick={() => setTab(id)}>{label}</button>
        ))}
      </div>

      {copy.quote ? <blockquote className="pkd-quote">{it ? `«${copy.quote}»` : `“${copy.quote}”`}</blockquote> : null}

      {tab === "itinerary" ? (
        <>
        {pkg.options?.length ? <PackageOptions options={pkg.options} lang={lang} value={optionId} onChange={(id) => { setOptionId(id); setOpenDays(new Set([0])); }} /> : null}
        <ol className="pkd-phone-days" key={optionId || "days"}>
          {days.map((day, index) => {
            const parts = splitDay(day.title);
            const carnival = pkg.slug === "pacchetto-carnevale" ? {
              "3 February": "Arrival in Olbia", "3 febbraio": "Arrivo a Olbia",
              "5 February": "Oristano & Tharros", "5 febbraio": "Oristano e Tharros",
              "6 February": "Cabras & the Giants", "6 febbraio": "Cabras e i Giganti",
              "8 February": "Cheese-making in Seulo", "8 febbraio": "Lavorazione del formaggio a Seulo",
            }[parts.date] : "";
            const heading = parts.heading || carnival || day.title;
            const hike = parseDayHike(day.text);
            const chunks = hike ? splitAtDistanceLine(day.text) : null;
            const text = chunks ? `${chunks.lead}${chunks.rest ? ` ${chunks.rest}` : ""}` : day.text;
            const dayPhoto = longevity ? longevityDayPhoto(day.title, day.text, index) : null;
            const coastalDay = pkg.slug === COASTAL_SLUG ? coastalDayPhoto(index) : null;
            const thumb = dayPhoto ? longevitySrc(dayPhoto.filename) : coastalDay ? coastalSrc(coastalDay.file) : carnivalDayPhoto(pkg.slug, day) ?? DAY_PHOTOS[index % DAY_PHOTOS.length];
            const open = openDays.has(index);
            return (
              <li key={`${day.title}-${index}`}>
                <span className="pkd-phone-daymark">{`${it ? "Giorno" : "Day"} ${index + 1}`}</span>
                <span className="pkd-phone-daydot" aria-hidden="true" />
                <div className={`pkd-phone-day acc${open ? " is-open" : ""}`}>
                  <button type="button" className="acc-q" aria-expanded={open} onClick={() => setOpenDays((prev) => {
                    const next = new Set(prev);
                    if (next.has(index)) next.delete(index);
                    else next.add(index);
                    return next;
                  })}>
                    {parts.date ? <span>{parts.date}</span> : null}
                    <strong>{heading}</strong>
                    <i className="acc-icon is-plus" aria-hidden="true" />
                  </button>
                  <div className="acc-a">
                    <div className="acc-in">
                      <div className="acc-body">
                        <p>{text}</p>
                        {pkg.slug === CAMMINI_SLUG || pkg.slug === "sardinia-hiking" || (pkg.slug === COASTAL_SLUG && !coastalDay) ? null : (
                          <figure><img src={thumb} srcSet={packagePhotoSrcSet(thumb)} sizes={packagePhotoSrcSet(thumb) ? "92vw" : undefined} alt={dayPhoto ? (it ? dayPhoto.alt_it : dayPhoto.alt_en) : packagePhotoAlt(thumb, lang) || "Sardinia travel photo"} width={dayPhoto?.width ?? coastalDay?.width} height={dayPhoto?.height ?? coastalDay?.height} loading={longevity || coastalDay ? "lazy" : undefined} decoding={longevity || coastalDay ? "async" : undefined} style={carnivalPhotoFocus(thumb) || packagePhotoFocus(thumb) ? { objectPosition: carnivalPhotoFocus(thumb) || packagePhotoFocus(thumb) } : undefined} />{isStockPhoto(thumb) ? <StockLabel /> : null}</figure>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ol>
        </>
      ) : null}

      {tab === "included" ? (
        <div className="pkd-phone-lists">
          {copy.highlights?.length ? (
            <section>
              <h2>{it ? "In evidenza" : "Highlights"}</h2>
              <ul>{copy.highlights.map((item) => <li key={item}><Icon name="check" />{item}</li>)}</ul>
              {copy.note ? <p className="pkd-note">{copy.note}</p> : null}
            </section>
          ) : null}
          {copy.included.length ? (
            <section>
              <h2>{t.included}</h2>
              <ul>{copy.included.map((item) => <li key={item}><Icon name="check" />{item}</li>)}</ul>
            </section>
          ) : null}
          {copy.excluded.length ? (
            <section>
              <h2>{t.excluded}</h2>
              <ul>{copy.excluded.map((item) => <li key={item} className="is-out"><Icon name="cross" />{item}</li>)}</ul>
            </section>
          ) : null}
        </div>
      ) : null}

      {tab === "info" ? (
        <ul className="pkd-phone-info">
          {facts.map((fact) => (
            <li key={fact.label}><Icon name={fact.icon} /><span><small>{fact.label}</small><strong>{fact.text}</strong></span></li>
          ))}
        </ul>
      ) : null}

      {typeof document !== "undefined" && bar ? createPortal(bar, document.body) : null}
    </div>
  );
}
