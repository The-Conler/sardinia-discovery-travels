"use client";

import { UiArrow, UiCross } from "../UiGlyph";

import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { BookingIco, BookingSteps } from "../destinations/north-sardinia/BookingSteps";
import type { BookingStep } from "../destinations/north-sardinia/BookingSteps";
import { useSiteLang } from "../siteLang";
import { StockLabel } from "../stock/StockLabel";
import { eventStock, isStockPhoto } from "../stock/slots";
import { EVENTS, HERO_IMAGE, UI } from "./events";
import { carnivalPhotoFocus } from "../pacchetti/packages";
import type { IslandEvent, SeasonId } from "./events";
import { toggleBasket, useBasket } from "../basket/store";
import { basketCopy } from "../basket/copy";
import { CardExploreButton } from "../CardExplore";

const SEASONS: SeasonId[] = ["winter", "spring", "summer", "autumn"];
const PREVIEW_ID = "mamoiada";

/** Dates taken from Valentina's card reference. They are not confirmed festival dates. */
const ILLUSTRATIVE: Record<string, { on: string; en: string; it: string; category: { en: string; it: string } }> = {
  "sa-sartiglia": {
    on: "2027-02-07",
    en: "Masked riders and equestrian tradition in the streets of Oristano.",
    it: "La Sartiglia è la giostra equestre al centro del Carnevale di Oristano.",
    category: { en: "Tradition", it: "Tradizione" },
  },
  "sant-efisio": {
    on: "2027-05-01",
    en: "A procession through Cagliari celebrating one of Sardinia's enduring traditions.",
    it: "La festa di Sant'Efisio è la grande processione di maggio a Cagliari.",
    category: { en: "Tradition", it: "Tradizione" },
  },
  mamoiada: {
    on: "2027-01-17",
    en: "Traditional masks, cowbells and village celebrations in Mamoiada.",
    it: "Il Carnevale di Mamoiada è uno dei riti di maschera più antichi della Sardegna.",
    category: { en: "Carnival", it: "Carnevale" },
  },
};

function categoryOf(event: IslandEvent, lang: "en" | "it") {
  const known = ILLUSTRATIVE[event.id];
  if (known) return known.category[lang];
  if (/carnival|carnevale/i.test(event.en.name)) return lang === "it" ? "Carnevale" : "Carnival";
  if (/jazz/i.test(event.en.name)) return lang === "it" ? "Musica" : "Music";
  return lang === "it" ? "Tradizione" : "Tradition";
}

function lead(text: string) {
  return text.split(/(?<=\.)\s/)[0] ?? text;
}

function daysUntil(iso: string, today: Date) {
  const [year, month, day] = iso.split("-").map(Number);
  const target = new Date(year, month - 1, day);
  const start = new Date(today.getFullYear(), today.getMonth(), today.getDate());
  return Math.round((target.getTime() - start.getTime()) / 86400000);
}

function formatWhen(iso: string, lang: "en" | "it") {
  const [year, month, day] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat(lang === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "short", year: "numeric" }).format(new Date(year, month - 1, day)).replace(/\./g, "");
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function BagCheck() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function Mini({ kind }: { kind: "pin" | "calendar" | "clock" }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "pin" ? (
        <>
          <path d="M12 21s-6.2-5.4-6.2-10.2a6.2 6.2 0 1 1 12.4 0C18.2 15.6 12 21 12 21z" />
          <circle cx="12" cy="10.8" r="2.1" />
        </>
      ) : null}
      {kind === "calendar" ? (
        <>
          <rect x="3.5" y="5" width="17" height="15" rx="2" />
          <path d="M8 3.5v3.5M16 3.5v3.5M3.5 10h17" />
        </>
      ) : null}
      {kind === "clock" ? (
        <>
          <circle cx="12" cy="12" r="8" />
          <path d="M12 8v4.5l2.8 1.8" />
        </>
      ) : null}
    </svg>
  );
}

function Panel({ event, onClose }: { event: IslandEvent; onClose: () => void }) {
  const lang = useSiteLang();
  const t = UI[lang];
  const copy = event[lang];
  const standIn = event.image ? null : eventStock(event.id);
  const src = event.image || standIn;
  const basket = useBasket();
  const tip = basketCopy(lang);
  const basketId = `event:${event.id}`;
  const inBasket = basket.some((line) => line.id === basketId);
  return (
    <aside className="nsp" aria-label={copy.name}>
      <button type="button" className="nsp-close" onClick={onClose} aria-label={lang === "it" ? "Chiudi" : "Close"}><UiCross /></button>
      <div className="nsp-scroll">
        <div className={`nsp-carousel${src ? "" : " is-empty"}`}>
          {src ? <img src={src} alt={copy.name} style={carnivalPhotoFocus(src) ? { objectPosition: carnivalPhotoFocus(src) } : undefined} /> : null}
          {isStockPhoto(src) ? <StockLabel /> : null}
        </div>
        <h3 className="nsp-title">{copy.name}</h3>
        <p className="nsp-cat">{copy.season}</p>
        <p className="nsp-summary">{copy.description}</p>
        <dl className="nsp-facts">
          <div><dt>{t.location}</dt><dd>{copy.place}</dd></div>
          <div><dt>{t.month}</dt><dd>{copy.month}</dd></div>
          <div><dt>{t.season}</dt><dd>{copy.season}</dd></div>
        </dl>
      </div>
      <div className="nsp-foot">
        <a className="button-02" href={`/contact?${new URLSearchParams({ experience: event.id, title: copy.name })}`}><span className="inner">{t.ask}</span><span className="circle" aria-hidden="true"><span><UiArrow /></span></span></a>
        <button type="button" className={`xp-card-basket${inBasket ? " is-on" : ""}`} aria-pressed={inBasket} aria-label={inBasket ? tip.addedTip : tip.addTip} onClick={() => toggleBasket(basketId)}>
          {inBasket ? <BagCheck /> : <BagIcon />}
        </button>
      </div>
    </aside>
  );
}

export function EventsView() {
  const lang = useSiteLang();
  const t = UI[lang];
  const basket = useBasket();
  const tip = basketCopy(lang);
  const inBasket = new Set(basket.map((line) => line.id));
  const [season, setSeason] = useState<SeasonId | "all">("all");
  const [openId, setOpenId] = useState<string | null>(null);
  const [today, setToday] = useState<Date | null>(null);
  useEffect(() => {
    setToday(new Date());
  }, []);

  const list = useMemo(
    () => EVENTS.filter((event) => season === "all" || event.season === season),
    [season],
  );
  const open = EVENTS.find((event) => event.id === openId) ?? null;
  const preview = EVENTS.find((event) => event.id === PREVIEW_ID && event.image) ?? EVENTS.find((event) => event.image) ?? null;
  const previewCopy = preview?.[lang];

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenId(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const it = lang === "it";
  const steps: BookingStep[] = t.steps.map((step, index) => ({
    n: step.n,
    title: step.title,
    line: step.line,
    text: step.line,
    checks: [],
    mark: (["calendar", "doc", "pin"] as const)[index],
    mock: index === 0 && preview?.image && previewCopy ? (
      <div className="north-mock ev-step-preview">
        <img src={preview.image} alt={previewCopy.name} style={carnivalPhotoFocus(preview.image) ? { objectPosition: carnivalPhotoFocus(preview.image) } : undefined} />
        {isStockPhoto(preview.image) ? <StockLabel /> : null}
        <div>
          <strong>{previewCopy.name}</strong>
          <span><BookingIco kind="pin" /> {previewCopy.place}</span>
          <span><BookingIco kind="calendar" /> {previewCopy.month}</span>
        </div>
      </div>
    ) : index === 1 && previewCopy ? (
      <div className="north-mock">
        <div className="north-mock-head">
          <span className="north-mock-avatar is-brand">S</span>
          <div>
            <strong>{it ? "Il piano" : "Your plan"}</strong>
            <span>{previewCopy.name}</span>
          </div>
        </div>
        <ul className="north-mock-list">
          <li><BookingIco kind="pin" /> {previewCopy.place}</li>
          <li><BookingIco kind="calendar" /> {previewCopy.month}</li>
          <li><BookingIco kind="clock" /> {it ? "Il giorno della festa, e un giorno intorno" : "The celebration day, and a day around it"}</li>
        </ul>
      </div>
    ) : index === 2 && previewCopy ? (
      <div className="north-mock">
        <div className="north-mock-head">
          <span className="north-mock-avatar is-brand">S</span>
          <div>
            <strong>{it ? "Il giorno" : "The day"}</strong>
            <span>{previewCopy.place} · {previewCopy.month}</span>
          </div>
        </div>
        <p className="north-mock-bubble">{it ? `Sei a ${previewCopy.place}, in mezzo alla festa.` : `You are in ${previewCopy.place}, in the middle of the celebration.`}</p>
      </div>
    ) : null,
  }));

  const scrollToGrid = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById("ev-collection")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="ev-page">
      <section className="ev-hero" aria-label={`${t.title[0]} ${t.title[1]}`}>
        <div className="ev-hero-media" aria-hidden="true">
          <img src={HERO_IMAGE} alt="" style={carnivalPhotoFocus(HERO_IMAGE) ? { objectPosition: carnivalPhotoFocus(HERO_IMAGE) } : undefined} />
          {isStockPhoto(HERO_IMAGE) ? <StockLabel corner="right" /> : null}
        </div>
        <div className="ev-hero-shade" aria-hidden="true" />
        <div className="ev-hero-ui">
          <div className="ev-hero-copy">
            <p className="ev-hero-eyebrow">{t.eyebrow}</p>
            <h1>
              <span>{t.title[0]}</span>
              <span>{t.title[1]}<span className="ev-hero-stop">.</span></span>
            </h1>
            <p className="ev-hero-desc">{t.description}</p>
            <a className="button-02 ev-pill" href="#ev-collection" onClick={scrollToGrid}>
              <span className="inner">{t.cta}</span>
              <span className="circle" aria-hidden="true"><span><UiArrow /></span></span>
            </a>
          </div>
          <p className="ev-hero-count" aria-hidden="true">
            <span>01</span>
            <span className="ev-hero-dashes">
              {Array.from({ length: 10 }, (_, i) => <span key={i} className={i === 0 ? "is-on" : undefined} />)}
            </span>
            <span>10</span>
          </p>
        </div>
      </section>

      <section className="ev-collection" id="ev-collection" aria-labelledby="ev-collection-title">
        <div className="ev-head">
          <div>
            <h2 id="ev-collection-title">{t.collectionTitle}</h2>
            <p>{t.collectionSub}</p>
            {list.some((event) => ILLUSTRATIVE[event.id]) ? <p className="ev-illustrative">{t.illustrative}</p> : null}
          </div>
          <div className="ev-filters" role="group" aria-label={t.all}>
            <button type="button" aria-pressed={season === "all"} onClick={() => setSeason("all")}>{t.all}</button>
            {SEASONS.map((id) => (
              <button type="button" key={id} aria-pressed={season === id} onClick={() => setSeason(id)}>{t.seasons[id]}</button>
            ))}
          </div>
        </div>
        {list.length === 0 ? <p className="ev-empty">{t.empty}</p> : (
          <div className="ev-grid">
            {list.map((event) => {
              const copy = event[lang];
              const sample = ILLUSTRATIVE[event.id];
              const days = sample && today ? daysUntil(sample.on, today) : null
              const countdown = days !== null && days >= 0 ? (lang === "it" ? `${days} giorni` : days === 1 ? "1 day" : `${days} days`) : null;
              const when = sample ? formatWhen(sample.on, lang) : copy.month;
              const basketId = `event:${event.id}`;
              const savedBasket = inBasket.has(basketId);
              const src = event.image || eventStock(event.id);
              return (
                <article className="ev-card xp-card" key={event.id}>
                  <button type="button" className="ev-card-open xp-card-open" onClick={() => setOpenId(event.id)} aria-label={copy.name} />
                  <div className="ev-card-photo xp-card-photo">
                    {src ? <img src={src} alt={copy.name} style={carnivalPhotoFocus(src) ? { objectPosition: carnivalPhotoFocus(src) } : undefined} /> : null}
                    {isStockPhoto(src) ? <StockLabel /> : null}
                  </div>
                  <div className="xp-card-blur" aria-hidden="true" />
                  <div className="xp-card-shade" aria-hidden="true" />
                  <div className="xp-card-top">
                    <span className="xp-card-badge">{categoryOf(event, lang)}</span>
                  </div>
                  <div className="xp-card-body">
                    <h2>{copy.name}</h2>
                    <p className="xp-card-desc">{sample ? sample[lang] : lead(copy.description)}</p>
                    <div className="xp-card-meta">
                      <span><Mini kind="calendar" />{countdown ? `${when} · ${countdown}` : when}</span>
                      <span><Mini kind="pin" />{copy.place}</span>
                    </div>
                    <div className="xp-card-cta">
                      <CardExploreButton onClick={() => setOpenId(event.id)}>
                        {it ? "Scopri l'evento" : "Explore event"}
                      </CardExploreButton>
                      <button type="button" className={`xp-card-basket${savedBasket ? " is-on" : ""}`} aria-pressed={savedBasket} aria-label={savedBasket ? tip.addedTip : tip.addTip} onClick={() => toggleBasket(basketId)}>
                        {savedBasket ? <BagCheck /> : <BagIcon />}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </section>

      <div className="ev-how">
        <BookingSteps
          steps={steps}
          label={t.howEyebrow}
          title={<><span>{t.howTitleBefore} </span><span className="north-steps-accent">{t.howTitleAccent}</span></>}
          subtitle={t.howDescription}
          titleId="ev-how-title"
        />
      </div>

      {open && typeof document !== "undefined" ? createPortal(
        <>
          <button type="button" className="ev-detail-back" aria-label={lang === "it" ? "Chiudi" : "Close"} onClick={() => setOpenId(null)} />
          <div className="ev-detail"><Panel event={open} onClose={() => setOpenId(null)} /></div>
          <div className="north-sheet ev-sheet">
            <button type="button" className="north-sheet-backdrop" aria-label={lang === "it" ? "Chiudi" : "Close"} onClick={() => setOpenId(null)} />
            <div className="north-sheet-body"><Panel event={open} onClose={() => setOpenId(null)} /></div>
          </div>
        </>,
        document.body,
      ) : null}
    </div>
  );
}
