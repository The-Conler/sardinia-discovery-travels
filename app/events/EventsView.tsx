"use client";

import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { BookingIco, BookingSteps } from "../destinations/north-sardinia/BookingSteps";
import type { BookingStep } from "../destinations/north-sardinia/BookingSteps";
import { useSiteLang } from "../siteLang";
import { StockLabel } from "../stock/StockLabel";
import { eventStock, isStockPhoto } from "../stock/slots";
import { EVENTS, HERO_IMAGE, UI } from "./events";
import type { IslandEvent, SeasonId } from "./events";

const SEASONS: SeasonId[] = ["winter", "spring", "summer", "autumn"];
const PREVIEW_ID = "mamoiada";

function lead(text: string) {
  const sentence = text.split(/(?<=\.)\s/)[0] ?? text;
  return sentence;
}

function Mini({ kind }: { kind: "pin" | "calendar" }) {
  return (
    <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {kind === "pin" ? <path d="M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11z" /> : <><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3v4M16 3v4M4 10h16" /></>}
      {kind === "pin" ? <circle cx="12" cy="10" r="2.2" /> : null}
    </svg>
  );
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function Panel({ event, onClose }: { event: IslandEvent; onClose: () => void }) {
  const lang = useSiteLang();
  const t = UI[lang];
  const copy = event[lang];
  const standIn = event.image ? null : eventStock(event.id);
  const src = event.image || standIn;
  return (
    <aside className="nsp" aria-label={copy.name}>
      <button type="button" className="nsp-close" onClick={onClose} aria-label={lang === "it" ? "Chiudi" : "Close"}>×</button>
      <div className="nsp-scroll">
        <div className={`nsp-carousel${src ? "" : " is-empty"}`}>
          {src ? <img src={src} alt="" /> : null}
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
        <a className="button-02" href={`/contact?${new URLSearchParams({ experience: event.id, title: copy.name })}`}><span className="inner">{t.ask}</span><span className="circle" aria-hidden="true"><span>→</span></span></a>
      </div>
    </aside>
  );
}

export function EventsView() {
  const lang = useSiteLang();
  const t = UI[lang];
  const [season, setSeason] = useState<SeasonId | "all">("all");
  const [openId, setOpenId] = useState<string | null>(null);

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
        <img src={preview.image} alt="" />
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
          <img src={HERO_IMAGE} alt="" />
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
              <span className="circle" aria-hidden="true"><span>→</span></span>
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
              return (
                <button type="button" className="ev-card" key={event.id} onClick={() => setOpenId(event.id)} aria-label={copy.name}>
                  <span className="ev-card-photo">
                    {event.image || eventStock(event.id) ? <img src={event.image || eventStock(event.id) || ""} alt="" /> : null}
                    {isStockPhoto(event.image || eventStock(event.id)) ? <StockLabel /> : null}
                  </span>
                  <span className="ev-card-body">
                    <span className="ev-card-pill">{copy.season}</span>
                    <strong>{copy.name}</strong>
                    <span className="ev-card-line">{lead(copy.description)}</span>
                    <span className="ev-card-when">
                      <Mini kind="calendar" />
                      <span>
                        <small>{t.dateLabel}</small>
                        <b>{copy.month}</b>
                      </span>
                    </span>
                    <span className="ev-card-foot">
                      <span className="ev-card-place"><Mini kind="pin" /> {copy.place}</span>
                      <span className="ev-card-go" aria-hidden="true"><Arrow /></span>
                    </span>
                  </span>
                </button>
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
