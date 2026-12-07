"use client";

import { useEffect, useMemo, useState } from "react";
import { createPortal } from "react-dom";
import { BookingSteps } from "../destinations/north-sardinia/BookingSteps";
import type { BookingStep } from "../destinations/north-sardinia/BookingSteps";
import { useSiteLang } from "../siteLang";
import { EVENTS, HERO_IMAGE, UI } from "./events";
import type { IslandEvent, SeasonId } from "./events";

const SEASONS: SeasonId[] = ["winter", "spring", "summer", "autumn"];

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function Photo({ event, label }: { event: IslandEvent; label: string }) {
  return event.image
    ? <img src={event.image} alt="" />
    : <p className="north-split-ph">{label}</p>;
}

function Panel({ event, onClose }: { event: IslandEvent; onClose: () => void }) {
  const lang = useSiteLang();
  const t = UI[lang];
  const copy = event[lang];
  return (
    <aside className="nsp" aria-label={copy.name}>
      <button type="button" className="nsp-close" onClick={onClose} aria-label={lang === "it" ? "Chiudi" : "Close"}>×</button>
      <div className="nsp-scroll">
        <div className="nsp-carousel">
          <Photo event={event} label={t.photo} />
        </div>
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
  const [month, setMonth] = useState<number | null>(null);
  const [openId, setOpenId] = useState<string | null>(null);
  const [pickedId, setPickedId] = useState(EVENTS[0].id);

  const list = useMemo(() => EVENTS.filter((event) => {
    if (season !== "all" && event.season !== season) return false;
    if (month != null && !event.months.includes(month)) return false;
    return true;
  }), [season, month]);

  const open = EVENTS.find((event) => event.id === openId) ?? null;
  const picked = EVENTS.find((event) => event.id === pickedId) ?? EVENTS[0];

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setOpenId(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const choose = (event: IslandEvent) => {
    setPickedId(event.id);
    setOpenId(event.id);
  };

  const steps: BookingStep[] = t.steps.map((step, index) => ({
    n: step.n,
    title: step.title,
    line: step.line,
    text: step.line,
    checks: [],
    mark: (["calendar", "doc", "pin"] as const)[index],
    mock: index === 0 ? (
      <div className="ev-preview">
        <Photo event={picked} label={t.photo} />
        <div>
          <strong>{picked[lang].name}</strong>
          <span>{picked[lang].place}</span>
          <span>{picked[lang].month}</span>
        </div>
      </div>
    ) : null,
  }));

  return (
    <div className="ev-page">
      <section className="pk-slidehero" aria-label={t.title}>
        <div className="pk-slidehero-media" aria-hidden="true">
          <div className="pk-slidehero-bg is-on">
            <div className="pk-slidehero-photo">
              <img src={HERO_IMAGE} alt="" style={{ objectPosition: "center 42%" }} />
            </div>
          </div>
        </div>
        <div className="pk-slidehero-shade" aria-hidden="true" />
        <div className="pk-slidehero-ui">
          <div className="pk-slidehero-titlewrap">
            <div className="pk-slidehero-titles">
              <p className="north-eyebrow ev-hero-eyebrow">{t.eyebrow}</p>
              <h1 className="pk-slidehero-title is-in">{t.title}</h1>
            </div>
            <p className="pk-slidehero-count" aria-hidden="true"><span>01</span><span className="pk-slidehero-count-muted"> — 10</span></p>
          </div>
          <div className="pk-slidehero-bottom">
            <div className="pk-slidehero-copy">
              <div className="pk-slidehero-explore">
                <a href="#ev-collection" onClick={(event) => { event.preventDefault(); document.getElementById("ev-collection")?.scrollIntoView({ behavior: "smooth" }); }}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5v14" /><path d="m6 13 6 6 6-6" /></svg>
                  <span>{t.cta}</span>
                </a>
              </div>
              <p className="pk-slidehero-desc">{t.description}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="ev-collection" id="ev-collection" aria-labelledby="ev-collection-title">
        <p className="north-eyebrow">{t.collectionEyebrow}</p>
        <h2 id="ev-collection-title">{t.collectionTitle}</h2>
        <div className="ev-filters" role="group" aria-label={t.all}>
          <button type="button" className="north-category" aria-pressed={season === "all"} onClick={() => setSeason("all")}>{t.all}</button>
          {SEASONS.map((id) => (
            <button type="button" className="north-category" key={id} aria-pressed={season === id} onClick={() => setSeason(id)}>{t.seasons[id]}</button>
          ))}
        </div>
        <div className="ev-meta">
          <p>{t.count(list.length)}</p>
          <p>{t.yearSpan}</p>
        </div>
        {list.length === 0 ? <p className="ev-empty">{t.empty}</p> : (
          <div className="ev-grid">
            {list.map((event) => {
              const copy = event[lang];
              return (
                <button type="button" className={`ev-card${event.featured ? " is-featured" : ""}`} key={event.id} onClick={() => choose(event)} aria-label={copy.name}>
                  <Photo event={event} label={t.photo} />
                  <span className="north-split-shade" aria-hidden="true" />
                  <span className="north-hot-category">{copy.season}</span>
                  <span className="ev-card-num">{event.n}</span>
                  <span className="ev-card-copy">
                    <p className="ev-card-when">{copy.month} · {copy.season}</p>
                    <p className="ev-card-place">{copy.place}</p>
                    <strong>{copy.name}</strong>
                    {event.featured ? <p>{copy.description}</p> : null}
                  </span>
                  <span className="north-split-go" aria-hidden="true"><Arrow /></span>
                </button>
              );
            })}
          </div>
        )}
      </section>

      <section className="ev-calendar" aria-labelledby="ev-calendar-title">
        <p className="north-eyebrow">{t.calendarEyebrow}</p>
        <h2 id="ev-calendar-title">{t.calendarTitle}</h2>
        <div className="ev-months">
          {t.months.map((name, index) => {
            const value = index + 1;
            const dots = EVENTS.filter((event) => event.months.includes(value)).length;
            return (
              <button type="button" className={`ev-month${month === value ? " is-on" : ""}`} key={name} aria-pressed={month === value} onClick={() => setMonth(month === value ? null : value)}>
                <span className="ev-dots" aria-hidden="true">{Array.from({ length: dots }, (_, dot) => <i key={dot} />)}</span>
                {name}
              </button>
            );
          })}
        </div>
        {month != null ? <button type="button" className="ev-clear" onClick={() => setMonth(null)}>{t.clearMonth}</button> : null}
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
      <div className="ev-plan">
        <a className="nsp-reserve" href="/contact">{t.plan} <Arrow /></a>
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
