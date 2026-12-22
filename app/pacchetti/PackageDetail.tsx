"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { galleryArrow, modalGalleryOpen } from "../galleryKey";
import { PK } from "./copy";
import { HERO_FOCUS, THEMES, spareNotes } from "./packages";
import type { SamplePackage } from "./packages";
import { useSiteLang } from "../siteLang";
import { HikeViz, parseDayHike, splitAtDistanceLine } from "./hikeViz";
import { StockLabel } from "../stock/StockLabel";
import { isStockPhoto, packageStock } from "../stock/slots";
import { PackageDetailMobile } from "./PackageDetailMobile";
import { toggleBasket, useBasket } from "../basket/store";
import "./package-detail-mobile.css";

const svg = { viewBox: "0 0 24 24", width: 18, height: 18, fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

function Icon({ name }: { name: "back" | "calendar" | "moon" | "clock" | "people" | "euro" | "arrow" | "bookmark" | "heart" | "chevron" | "basket" }) {
  if (name === "back") return <svg {...svg}><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></svg>;
  if (name === "calendar") return <svg {...svg}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>;
  if (name === "moon") return <svg {...svg}><path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z" /></svg>;
  if (name === "clock") return <svg {...svg}><circle cx="12" cy="12" r="9" /><path d="M12 7v6l4 2" /></svg>;
  if (name === "people") return <svg {...svg}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
  if (name === "euro") return <svg {...svg}><path d="M18 7.5A6.5 6.5 0 1 0 18 16.5" /><path d="M5 10.5h9M5 13.5h9" /></svg>;
  if (name === "bookmark") return <svg {...svg}><path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>;
  if (name === "heart") return <svg {...svg}><path d="M19.5 12.6 12 20l-7.5-7.4A4.5 4.5 0 0 1 12 6.2a4.5 4.5 0 0 1 7.5 6.4z" /></svg>;
  if (name === "chevron") return <svg {...svg} width={16} height={16}><path d="m9 18 6-6-6-6" /></svg>;
  if (name === "basket") return <svg {...svg} stroke="#11b6bb" strokeWidth={1.55}><path d="M6 7h15l-1.5 9h-12z" /><path d="M6 7 5 4H2" /><circle cx="9" cy="20" r="1" /><circle cx="18" cy="20" r="1" /></svg>;
  return <svg {...svg}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>;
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
  "/images/stock/experiences/nora.webp",
  "/images/stock/experiences/boat-tavolara.webp",
  "/images/stock/experiences/san-pantaleo.webp",
  "/images/stock/packages/hike-and-history.webp",
];

function splitDay(title: string) {
  const parts = title.split(/\s+[–—-]\s+/);
  const first = parts[0]?.trim() ?? "";
  const dated = /^\d/.test(first);
  if (dated && parts.length > 1) return { date: first, heading: parts.slice(1).join(" – ") };
  if (dated) return { date: first, heading: "" };
  return { date: "", heading: title };
}

/** Carnival days whose stored title is only a date. The reference names these days. */
const CARNIVAL_HEADING: Record<string, { it: string; en: string }> = {
  "3 February": { en: "Arrival in Olbia", it: "Arrivo a Olbia" },
  "3 febbraio": { en: "Arrival in Olbia", it: "Arrivo a Olbia" },
  "5 February": { en: "Oristano & Tharros", it: "Oristano e Tharros" },
  "5 febbraio": { en: "Oristano & Tharros", it: "Oristano e Tharros" },
  "6 February": { en: "Cabras & the Giants", it: "Cabras e i Giganti" },
  "6 febbraio": { en: "Cabras e i Giganti", it: "Cabras e i Giganti" },
  "8 February": { en: "Cheese-making in Seulo", it: "Lavorazione del formaggio a Seulo" },
  "8 febbraio": { en: "Cheese-making in Seulo", it: "Lavorazione del formaggio a Seulo" },
};

function dayHeading(slug: string, parts: { date: string; heading: string }, lang: "it" | "en") {
  if (parts.heading) return parts.heading;
  if (slug !== "pacchetto-carnevale") return "";
  return CARNIVAL_HEADING[parts.date]?.[lang] ?? "";
}

function groupNote(notes: string[] | undefined) {
  return notes?.find((note) => /grupp|person|people|persone/i.test(note)) ?? "";
}

function peopleFact(note: string, lang: "it" | "en") {
  const range = note.match(/(\d+)\s*[–-]\s*(\d+)/);
  const count = note.match(/(\d+)/);
  if (!count) return null;
  const label = lang === "it" ? "Gruppo" : "Group";
  const size = range ? `${range[1]}–${range[2]}` : count[1];
  return { icon: "people" as const, label, text: `${size} ${lang === "it" ? "persone" : "people"}` };
}

function FactTimeline({ items }: { items: string[] }) {
  if (!items.length) return null;
  return (
    <ol className="pkd-days">
      {items.map((item, index) => {
        const thumb = DAY_PHOTOS[index % DAY_PHOTOS.length];
        return (
          <li key={`${index}-${item}`}>
            <div className="pkd-daymark">
              <span>{String(index + 1).padStart(2, "0")}</span>
            </div>
            <span className="pkd-dot" aria-hidden="true" />
            <div className="pkd-daycopy">
              <strong>{item}</strong>
            </div>
            <figure className="pkd-dayphoto">
              <img src={thumb} alt="" />
              {isStockPhoto(thumb) ? <StockLabel /> : null}
            </figure>
          </li>
        );
      })}
    </ol>
  );
}

export function PackageDetail({ pkg }: { pkg: SamplePackage }) {
  const lang = useSiteLang();
  const t = PK[lang];
  const copy = pkg[lang];
  const photos = pkg.images.filter(Boolean);
  const standIn = photos.length ? "" : packageStock(pkg.slug) ?? "";
  const slides = photos.length ? photos : standIn ? [standIn] : [];
  const dates = pkg.dates.map((item) => item[lang]).filter(Boolean);
  const group = groupNote(copy.notes);
  const people = peopleFact(group, lang);
  const theme = THEMES.find((item) => item.id === pkg.theme)?.[lang] ?? "";
  const priceText = pkg.priceFrom == null
    ? (lang === "it" ? "Su richiesta" : "On request")
    : `${lang === "it" ? "€" : "€"}${Math.round(pkg.priceFrom).toString().replace(/\B(?=(\d{3})+(?!\d))/g, lang === "it" ? "." : ",")} / ${lang === "it" ? "persona" : "person"}`;
  const facts = [
    dates.length ? { icon: "calendar" as const, label: lang === "it" ? "Date" : "Dates", text: dates.join(" · ") } : null,
    pkg.days > 0 || pkg.nights > 0 ? { icon: "clock" as const, label: t.durationLabel, text: lang === "it" ? `${pkg.days} giorni · ${pkg.nights} notti` : `${pkg.days} days · ${pkg.nights} nights` } : null,
    people,
    { icon: "euro" as const, label: lang === "it" ? "Prezzo da" : "Price from", text: priceText },
  ].filter((row): row is { icon: "calendar" | "clock" | "people" | "euro"; label: string; text: string } => !!row);
  const highlights = spareNotes(copy.notes);
  const info = [
    ...highlights,
    ...(copy.notes?.filter((note) => /camera|room|colazione|breakfast/i.test(note)) ?? []),
    ...copy.excluded,
  ];
  const params = new URLSearchParams();
  params.set("package", pkg.slug);
  params.set("lang", lang);
  if (dates[0]) params.set("when", dates[0]);
  const peopleCount = group.match(/(\d+)\s*(persone|people|persons|person)/i);
  if (peopleCount) params.set("people", peopleCount[1]);
  const requestHref = `/plan-your-trip?${params.toString()}`;
  const [tab, setTab] = useState<"overview" | "itinerary" | "included" | "info">("overview");
  const basket = useBasket();
  const basketId = `pkg:${pkg.slug}`;
  const inBasket = basket.some((line) => line.id === basketId);
  const [slide, setSlide] = useState(0);
  const hikes = copy.days.map((day) => parseDayHike(day.text));

  useEffect(() => {
    setSlide(0);
    setTab("overview");
  }, [pkg.slug]);

  const tabSlot = useRef<HTMLDivElement>(null);
  const [tabFixed, setTabFixed] = useState<{ top: number; left: number; width: number; height: number } | null>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      if (window.matchMedia("(max-width: 768px)").matches) {
        setTabFixed(null);
        return;
      }
      const slot = tabSlot.current;
      if (!slot) return;
      const header = document.querySelector(".travel-header")?.getBoundingClientRect().bottom ?? 96;
      const spot = slot.getBoundingClientRect();
      const zoom = Number(getComputedStyle(document.documentElement).getPropertyValue("--site-zoom")) || 1;
      const scale = 1 / zoom;
      const gap = 16;
      const top = Math.round((header + gap) * scale);
      document.documentElement.style.setProperty("--pkd-tab-top", `${top}px`);
      const next = spot.top < header + gap ? { top, left: Math.round(spot.left * scale), width: Math.round(spot.width * scale), height: Math.round(slot.offsetHeight || spot.height) } : null;
      setTabFixed((prev) => {
        if (!prev && !next) return prev;
        if (prev && next && prev.top === next.top && prev.left === next.left && prev.width === next.width && prev.height === next.height) return prev;
        return next;
      });
    };
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const gsap = () => (window as unknown as { gsap?: { ticker: { add: (fn: () => void) => void; remove: (fn: () => void) => void } } }).gsap?.ticker;
    let ticker = gsap();
    ticker?.add(onScroll);
    const wait = window.setInterval(() => {
      if (ticker) { window.clearInterval(wait); return; }
      ticker = gsap();
      ticker?.add(onScroll);
    }, 200);
    return () => {
      document.documentElement.style.removeProperty("--pkd-tab-top");
      window.clearInterval(wait);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      ticker?.remove(onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pkg.slug]);

  useEffect(() => {
    if (slides.length < 2) return;
    const onKey = (event: KeyboardEvent) => {
      const dir = galleryArrow(event);
      if (!dir || modalGalleryOpen() || document.querySelector(".pk-drawer")) return;
      event.preventDefault();
      setSlide((current) => (current + dir + slides.length) % slides.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [slides.length]);

  useEffect(() => {
    if (slides.length < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => setSlide((current) => (current + 1) % slides.length), 6500);
    return () => window.clearInterval(timer);
  }, [pkg.slug, slides.length]);

  return (
    <div className="pk-detail pk-nsp-page pkd">
      <section className="pkd-open" aria-label={copy.title}>
        <div className="pkd-open-media" aria-hidden="true">
          {slides.map((src, index) => (
            <img key={src} src={src} alt="" className={index === slide % slides.length ? "is-on" : ""} style={{ objectPosition: HERO_FOCUS[pkg.slug] ?? "center" }} />
          ))}
          <span className="pkd-open-shade" />
          {isStockPhoto(slides[slide % Math.max(slides.length, 1)]) ? <StockLabel corner="right" /> : null}
        </div>
        <div className="pkd-open-frame">
          <a className="pkd-back" href={lang === "it" ? "/pacchetti" : "/packages"} aria-label={lang === "it" ? "Torna ai pacchetti" : "Back to Packages"}><Icon name="back" /></a>
          <div className="pkd-open-copy">
            {theme ? <p className="pkd-kicker">{theme}</p> : null}
            <h1>{copy.title}</h1>
            <p className="pkd-lead">{copy.intro}</p>
          </div>
        </div>
      </section>

      <section className="pkd-band" aria-label={t.travelDates}>
        {facts.length > 0 ? (
          <ul className="pkd-facts">
            {facts.map((fact) => (
              <li key={fact.icon}>
                <span className="pkd-fact-label"><Icon name={fact.icon} />{fact.label}</span>
                <strong>{fact.text}</strong>
              </li>
            ))}
          </ul>
        ) : <span />}
        <div className="pkd-actions">
          <a className="pkd-request" href={requestHref}>{pkg.priceFrom == null ? t.quote : t.request} →</a>
          <button type="button" className={`pkd-cart${inBasket ? " is-on" : ""}`} aria-pressed={inBasket} aria-label={inBasket ? (lang === "it" ? "Nel basket del viaggio" : "In my trip basket") : (lang === "it" ? "Aggiungi al basket del viaggio" : "Add to my trip basket")} onClick={() => toggleBasket(basketId)}>
            <Icon name="basket" />
          </button>
        </div>
      </section>

      <div ref={tabSlot} className="pkd-tabslot" style={tabFixed ? { height: tabFixed.height } : undefined}>
        {tabFixed ? null : (
          <div className="pkd-tabbar" id="pkd-itinerary">
            <div className="pkd-tablist" role="tablist" aria-label={copy.title}>
              {([
                ["overview", t.tabOverview],
                ["itinerary", t.tabItinerary],
                ["included", t.tabIncluded],
                ["info", t.tabInfo],
              ] as const).map(([id, label]) => (
                <button key={id} type="button" role="tab" aria-selected={tab === id} className={`pkd-tab${tab === id ? " is-on" : ""}`} onClick={() => setTab(id)}>{label}</button>
              ))}
            </div>
            <span className="pkd-tabrule" aria-hidden="true" />
          </div>
        )}
      </div>
      {tabFixed && createPortal(
        <div className="pkd-tabbar is-stuck" id="pkd-itinerary" style={{ top: tabFixed.top, left: tabFixed.left, width: tabFixed.width }}>
          <div className="pkd-tablist" role="tablist" aria-label={copy.title}>
            {([
              ["overview", t.tabOverview],
              ["itinerary", t.tabItinerary],
              ["included", t.tabIncluded],
              ["info", t.tabInfo],
            ] as const).map(([id, label]) => (
              <button key={id} type="button" role="tab" aria-selected={tab === id} className={`pkd-tab${tab === id ? " is-on" : ""}`} onClick={() => setTab(id)}>{label}</button>
            ))}
          </div>
          <span className="pkd-tabrule" aria-hidden="true" />
        </div>,
        document.body,
      )}

      {tab === "overview" && highlights.length > 0 ? (
        <section className="pkd-panel" aria-label={t.tabOverview}>
          <h2>{t.tabOverview}</h2>
          <ul className="pkd-openlist">
            {highlights.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      ) : null}

      {tab === "itinerary" && (
        <section className="pkd-panel" id="pkd-itinerary" aria-label={t.tabItinerary}>
          <h2>{t.journeyTitle}</h2>
          {dates[0] || pkg.days > 0 ? (
            <p className="pkd-journey-meta">{[dates[0], pkg.days > 0 ? `${pkg.days} ${lang === "it" ? "giorni" : "days"}` : ""].filter(Boolean).join(" · ")}</p>
          ) : null}
          <ol className="pkd-days">
            {copy.days.map((day, index) => {
              const parts = splitDay(day.title);
              const hike = hikes[index];
              const chunks = hike ? splitAtDistanceLine(day.text) : null;
              const thumb = DAY_PHOTOS[index % DAY_PHOTOS.length];
              return (
                <li key={`${day.title}-${index}`}>
                  <div className="pkd-daymark">
                    <span>{t.day(index + 1)}</span>
                    {parts.date ? <small>{parts.date}</small> : null}
                  </div>
                  <span className="pkd-dot" aria-hidden="true" />
                  <div className="pkd-daycopy">
                    {dayHeading(pkg.slug, parts, lang) ? <strong>{dayHeading(pkg.slug, parts, lang)}</strong> : null}
                    <p>{chunks ? `${chunks.lead}${chunks.rest ? ` ${chunks.rest}` : ""}` : day.text}</p>
                    {hike ? <HikeViz profile={hike} lang={lang} uid={`day-${index}`} /> : null}
                  </div>
                  {thumb ? (
                    <figure className="pkd-dayphoto">
                      <img src={thumb} alt="" />
                      {isStockPhoto(thumb) ? <StockLabel /> : null}
                    </figure>
                  ) : <span />}
                </li>
              );
            })}
          </ol>
        </section>
      )}

      {tab === "included" && (
        <section className="pkd-panel" aria-label={t.tabIncluded}>
          <h2>{t.tabIncluded}</h2>
          <FactTimeline items={copy.included} />
        </section>
      )}

      {tab === "info" && (
        <section className="pkd-panel" aria-label={t.tabInfo}>
          <h2>{t.tabInfo}</h2>
          <FactTimeline items={info} />
        </section>
      )}
      <PackageDetailMobile pkg={pkg} />
    </div>
  );
}
