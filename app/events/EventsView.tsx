"use client";

import { useEffect, useMemo, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { BookingIco } from "../destinations/north-sardinia/BookingSteps";
import { useSiteLang } from "../siteLang";
import { EVENTS, HERO_IMAGE, UI } from "./events";
import type { IslandEvent, SeasonId } from "./events";

const SEASONS: SeasonId[] = ["winter", "spring", "summer", "autumn"];
const PREVIEW_ID = "sa-sartiglia";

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
  return (
    <aside className="nsp" aria-label={copy.name}>
      <button type="button" className="nsp-close" onClick={onClose} aria-label={lang === "it" ? "Chiudi" : "Close"}>×</button>
      <div className="nsp-scroll">
        {event.image ? (
          <div className="nsp-carousel">
            <img src={event.image} alt="" />
          </div>
        ) : null}
        <h3 className="nsp-title">{copy.name}</h3>
        <p className="nsp-cat">{copy.season}</p>
        <p className="nsp-summary">{copy.description}</p>
        <dl className="nsp-facts">
          <div><dt>{t.location}</dt><dd>{copy.place}</dd></div>
          <div><dt>{t.month}</dt><dd>{copy.month}</dd></div>
          <div><dt>{t.season}</dt><dd>{copy.season}</dd></div>
        </dl>
        <div className="nsp-foot">
          <a className="nsp-reserve" href="/contact">{t.ask} <Arrow /></a>
        </div>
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
  const preview = EVENTS.find((event) => event.id === PREVIEW_ID) ?? EVENTS[0];
  const previewCopy = preview[lang];

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenId(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const scrollToGrid = (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    document.getElementById("ev-collection")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="ev-page">
      <section className="ev-hero" aria-label={`${t.title[0]} ${t.title[1]}`}>
        <div className="ev-hero-media" aria-hidden="true">
          <img src={HERO_IMAGE} alt="" />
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
            <a className="ev-pill" href="#ev-collection" onClick={scrollToGrid}>
              {t.cta} <Arrow />
            </a>
          </div>
          <p className="ev-hero-count" aria-hidden="true"><span>01</span><span className="ev-hero-rule" /><span>10</span></p>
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
                  {event.image ? <img src={event.image} alt="" /> : null}
                  <span className="ev-card-shade" aria-hidden="true" />
                  <span className="ev-card-copy">
                    <span className="ev-card-num">{event.n}</span>
                    <strong>{copy.name}</strong>
                    <span className="ev-card-meta">{copy.place} · {copy.month}</span>
                  </span>
                  <span className="ev-card-go" aria-hidden="true"><Arrow /></span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      <section className="ev-journey" aria-labelledby="ev-how-title">
        <p className="ev-kicker">{t.howEyebrow}</p>
        <h2 id="ev-how-title"><span>{t.howTitleBefore} </span><span className="ev-accent">{t.howTitleAccent}</span></h2>
        <p className="ev-journey-sub">{t.howDescription}</p>
        <div className="ev-steps">
          <article className="ev-step is-wide">
            <p className="ev-step-n">{t.steps[0].n}</p>
            <h3>{t.steps[0].title}</h3>
            <p>{t.steps[0].line}</p>
            <button type="button" className="ev-pick" onClick={() => setOpenId(preview.id)}>
              {preview.image ? <img src={preview.image} alt="" /> : null}
              <span>
                <strong>{previewCopy.name}</strong>
                <span><BookingIco kind="pin" /> {previewCopy.place}</span>
                <span><BookingIco kind="calendar" /> {previewCopy.month}</span>
              </span>
              <span className="ev-card-go" aria-hidden="true"><Arrow /></span>
            </button>
          </article>
          <article className="ev-step">
            <p className="ev-step-n">{t.steps[1].n}</p>
            <h3>{t.steps[1].title}</h3>
            <p>{t.steps[1].line}</p>
            <span className="ev-step-mark" aria-hidden="true"><BookingIco kind="calendar" /></span>
          </article>
          <article className="ev-step">
            <p className="ev-step-n">{t.steps[2].n}</p>
            <h3>{t.steps[2].title}</h3>
            <p>{t.steps[2].line}</p>
            <span className="ev-step-mark" aria-hidden="true"><BookingIco kind="pin" /></span>
          </article>
        </div>
        <div className="ev-plan">
          <a className="ev-pill" href="/contact">{t.plan} <Arrow /></a>
        </div>
      </section>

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
