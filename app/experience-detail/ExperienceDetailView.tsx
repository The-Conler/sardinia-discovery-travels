"use client";

import { UiArrow, UiCheck, UiCross, UiChevronLeft, UiChevronRight } from "../UiGlyph";

import { useEffect, useState, useSyncExternalStore, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { StockMark } from "../stock/StockLabel";
import { openBasketDrawer, useBasket } from "../basket/store";
import { detailCopy } from "./copy";
import { itineraryStopView } from "../itineraryTime";
import type { DetailFact, DetailModel, DetailStep } from "./model";
import "./experience-detail.css";

function titleParts(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length < 3) return { lead: title, accent: "" };
  return { lead: words.slice(0, -1).join(" "), accent: words[words.length - 1] };
}

function AboutIcon({ label }: { label: string }) {
  const text = label.toLowerCase();
  const common = { width: 18, height: 18, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (/durat|hour|ore|time|quando|when|season|stagion/.test(text)) {
    return <svg {...common}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>;
  }
  if (/group|guest|people|partecip|ospit|grupp/.test(text)) {
    return <svg {...common}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
  }
  if (/lang|lingu/.test(text)) {
    return <svg {...common}><path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" /></svg>;
  }
  if (/meet|depart|place|location|luogo|partenz|punto|area|zona/.test(text)) {
    return <svg {...common}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>;
  }
  return <svg {...common}><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg>;
}

function mobileTitle(title: string) {
  const match = title.match(/^(.*?)(\bLuxury\b)(.*)$/i);
  if (match) return { lead: match[1], accent: match[2], tail: match[3] };
  return { ...titleParts(title), tail: "" };
}

function fact(model: DetailModel, test: RegExp) {
  return [...model.about, ...model.meta].find((item) => test.test(item.label))?.value || "";
}

/** Category labels that only repeat the tour badge, such as "Quad tour / Type". */
function isCategoryFact(label: string) {
  return /^(type|tipo|experience|esperienza)$/i.test(label.trim());
}

function usefulFacts(items: DetailFact[]) {
  return items.filter((item) => item.label && item.value && !isCategoryFact(item.label));
}

const MONTHS: [RegExp, string, string][] = [
  [/january|gennaio/i, "Jan", "Gen"],
  [/february|febbraio/i, "Feb", "Feb"],
  [/march|marzo/i, "Mar", "Mar"],
  [/april|aprile/i, "Apr", "Apr"],
  [/\bmay\b|maggio/i, "May", "Mag"],
  [/june|giugno/i, "Jun", "Giu"],
  [/july|luglio/i, "Jul", "Lug"],
  [/august|agosto/i, "Aug", "Ago"],
  [/september|settembre/i, "Sep", "Set"],
  [/october|ottobre/i, "Oct", "Ott"],
  [/november|novembre/i, "Nov", "Nov"],
  [/december|dicembre/i, "Dec", "Dic"],
];

function compactSeason(value: string, it: boolean) {
  if (/year[- ]round|all year|tutto l['’]anno/i.test(value)) return it ? "Tutto l'anno" : "Year-round";
  const found = MONTHS.flatMap(([test, en, ita]) => {
    const match = value.match(test);
    return match?.index == null ? [] : [{ index: match.index, label: it ? ita : en }];
  }).sort((a, b) => a.index - b.index);
  if (found.length >= 2) return `${found[0].label} – ${found[found.length - 1].label}`;
  if (found.length === 1) return found[0].label;
  return "";
}

function compactPrice(value: string | undefined) {
  if (!value) return "";
  const match = value.replace(/\s+/g, " ").match(/(?:from|da)?\s*€\s*[\d.\s]+(?:,\d+)?|€\s*[\d.,]+|[\d.,]+\s*€/i);
  if (!match) return "";
  const amount = match[0].replace(/\s+/g, " ").trim();
  return /^(from|da)\b/i.test(value.trim()) || /^(from|da)\b/i.test(amount) ? amount : amount;
}

function compactDuration(value: string) {
  return value.split(/,\s+|·/)[0]?.trim() || value;
}

function barLead(model: DetailModel, copy: ReturnType<typeof detailCopy>) {
  const season = compactSeason(fact(model, /season|stagion|when|quando/i), model.it);
  if (season) return season;
  const price = compactPrice(model.priceLine);
  if (price) return price;
  const duration = fact(model, /durat|hour|ore/i);
  if (duration) return compactDuration(duration);
  const when = compactDuration(fact(model, /season|stagion|when|quando/i));
  if (when && when.length <= 22) return when;
  return copy.request;
}

function MobileDetail({
  model,
  booking,
  photos,
  copy,
  more,
  setMore,
  openInfo,
  setOpenInfo,
  onOpen,
  onCheck,
}: {
  model: DetailModel;
  booking: ReactNode;
  photos: DetailModel["photos"];
  copy: ReturnType<typeof detailCopy>;
  more: boolean;
  setMore: (value: boolean) => void;
  openInfo: Set<string>;
  setOpenInfo: (update: (prev: Set<string>) => Set<string>) => void;
  onOpen: (index: number) => void;
  onCheck?: () => void;
}) {
  const title = mobileTitle(model.title);
  const description = model.overview.join("\n\n") || model.lead;
  const long = description.length > 280;
  const shownDesc = !long || more ? description : `${description.slice(0, 260).trim()}…`;
  const duration = fact(model, /durat|hour|ore/i);
  const group = fact(model, /group|guest|people|partecip|ospit/i);
  const languages = fact(model, /lang|lingu/i);
  const leadLine = barLead(model, copy);
  const unsuitable = model.know.filter((line) => /not suitable|non adatto|pregnant|incinta|under 1[0-8]|sotto i/i.test(line));
  const important = [...model.know.filter((line) => !unsuitable.includes(line)), ...model.bring];
  const basket = useBasket();
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [barAway, setBarAway] = useState(false);
  useEffect(() => {
    if (!mounted) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      const footer = document.getElementById("main-footer");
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
    const wrapper = document.getElementById("smooth-wrapper");
    wrapper?.addEventListener("scroll", onScroll, { passive: true });
    type ST = { addEventListener: (t: string, fn: () => void) => void; removeEventListener: (t: string, fn: () => void) => void };
    const scrollTrigger = (window as unknown as { ScrollTrigger?: ST }).ScrollTrigger;
    scrollTrigger?.addEventListener("scroll", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      wrapper?.removeEventListener("scroll", onScroll);
      scrollTrigger?.removeEventListener("scroll", onScroll);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [mounted]);
  const thumbs = photos.slice(1, 3);
  const scrollToBook = () => {
    const el = document.getElementById("ed-m-book");
    const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo: (node: Element, smooth: boolean, position: string) => void } | undefined } }).ScrollSmoother?.get?.();
    if (el && smoother) smoother.scrollTo(el, true, "top 80px");
    else el?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const rows = [
    { key: "cancel", title: copy.flexCancel, text: model.cancelBoat ? copy.cancelShared : copy.cancelStandard },
    { key: "pay", title: copy.requestNow, text: copy.requestNowLead },
    duration ? { key: "duration", title: model.it ? `Durata ${duration}` : `Duration ${duration}`, text: model.departure || model.returning || duration } : null,
    languages ? { key: "lang", title: model.cancelBoat ? (model.it ? "Skipper" : "Skipper") : (model.it ? "Guida" : "Guide"), text: languages } : null,
    group ? { key: "group", title: model.it ? "Gruppo" : "Group size", text: group } : null,
  ].filter((row): row is { key: string; title: string; text: string } => !!row);

  return (
    <div className="ed-mob">
      <div className="ed-m-head">
        <div className="ed-m-tags">
          {model.badges.filter(Boolean).map((badge, index) => (
            <span key={badge} className={index === 0 ? "is-solid" : "is-soft"}>{badge}</span>
          ))}
        </div>
        <p className="ed-m-title">
          {title.accent ? <>{title.lead.trim()}{title.lead.trim() ? " " : ""}<em>{title.accent}</em>{title.tail}</> : model.title}
        </p>
        {model.lead ? <p className="ed-m-lead">{model.lead}</p> : null}
      </div>

      {photos[0] ? (
        <div className="ed-m-gal">
          <div className="ed-m-hero">
            <button type="button" className="ed-m-shot" onClick={() => onOpen(0)}>
              <img src={photos[0].src} srcSet={photos[0].srcSet} alt={photos[0].alt} />
            </button>
            <div className="ed-m-fab">
              <button type="button" aria-pressed={model.saved} aria-label={model.saved ? copy.saved : copy.save} onClick={model.onSave}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8z" /></svg>
              </button>
              <button type="button" aria-label={copy.share} onClick={model.onShare}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M4 12v8a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-8" /><path d="m16 6-4-4-4 4" /><path d="M12 2v13" /></svg>
              </button>
            </div>
            <span className="ed-m-count">1 / {photos.length}</span>
          </div>
          {thumbs.length ? (
            <div className={`ed-m-thumbs${thumbs.length === 1 ? " is-one" : ""}`}>
              {thumbs.map((photo, index) => (
                <button type="button" key={photo.src} onClick={() => onOpen(index + 1)}>
                  <img src={photo.src} srcSet={photo.srcSet} alt={photo.alt} />
                </button>
              ))}
              {photos.length > 1 ? (
                <div className="ed-m-dots" aria-hidden="true">
                  {Array.from({ length: Math.min(photos.length, 5) }, (_, index) => <i key={index} className={index === 0 ? "is-on" : undefined} />)}
                </div>
              ) : null}
            </div>
          ) : null}
        </div>
      ) : null}

      <div className="ed-m-body">
        <div className="ed-m-trust">
          <span aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" /></svg>
          </span>
          <div>
            <b>{copy.curatedTeam}</b>
            <p>{copy.curatedTeamLead}</p>
          </div>
        </div>
        <div className="ed-m-feats">
          {rows.map((row) => (
            <div className="ed-m-feat" key={row.key}>
              <span className="ed-m-ico" aria-hidden="true">
                {row.key === "group" ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                ) : row.key === "duration" ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>
                ) : row.key === "lang" ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="9" /><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" /></svg>
                ) : row.key === "pay" ? (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="18" height="12" x="3" y="6" rx="2" /><path d="M3 10h18" /></svg>
                ) : (
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><rect width="16" height="16" x="4" y="4" rx="2" /><path d="m8 12 3 3 5-6" /></svg>
                )}
              </span>
              <div>
                <b>{row.title}</b>
                <p>{row.text}</p>
              </div>
            </div>
          ))}
        </div>

        {model.highlights.some((item) => {
          const needle = item.replace(/\s+/g, " ").trim().toLowerCase();
          const hay = [...model.overview, ...model.steps.map((step) => `${step.title} ${step.text || ""}`)].join(" ").replace(/\s+/g, " ").toLowerCase();
          return needle && !hay.includes(needle);
        }) ? (
          <section className="ed-m-sec">
            <h2>{copy.highlights}</h2>
            <ul className="ed-m-bullets">{model.highlights.filter((item) => {
              const needle = item.replace(/\s+/g, " ").trim().toLowerCase();
              const hay = [...model.overview, ...model.steps.map((step) => `${step.title} ${step.text || ""}`)].join(" ").replace(/\s+/g, " ").toLowerCase();
              return needle && !hay.includes(needle);
            }).map((item) => <li key={item}>{item}</li>)}</ul>
          </section>
        ) : null}

        {model.steps.length ? (
          <section className="ed-m-sec">
            <h2>{copy.itinerary}</h2>
            <ol className="ed-m-time">
              {model.steps.map((step, index) => {
                const stop = itineraryStopView(step, index, model.it ? "it" : "en");
                return (
                <li key={`${step.title}-${index}`}>
                  {stop.mobile ? <small>{stop.mobile}</small> : null}
                  <span aria-hidden="true" />
                  <div>
                    <b>{stop.text}</b>
                    {stop.detail ? <p>{stop.detail}</p> : null}
                  </div>
                </li>
                );
              })}
            </ol>
          </section>
        ) : null}

        {description ? (
          <section className="ed-m-sec">
            <h2>{copy.fullDesc}</h2>
            <p className="ed-m-desc">{shownDesc}</p>
            {long ? <button type="button" className="ed-m-more" onClick={() => setMore(!more)}>{more ? copy.seeLess : copy.seeMore}</button> : null}
          </section>
        ) : null}

        {model.included.length || model.excluded.length ? (
          <section className="ed-m-sec">
            <h2>{copy.includes}</h2>
            <ul className="ed-m-inc">
              {model.included.map((item) => <li key={item}><UiCheck />{item}</li>)}
              {model.excluded.map((item) => <li key={item} className="is-out"><UiCross />{item}</li>)}
            </ul>
          </section>
        ) : null}

        {unsuitable.length ? (
          <div className={`ed-m-acc acc${openInfo.has("unsuitable") ? " is-open" : ""}`}>
            <button type="button" className="acc-q" aria-expanded={openInfo.has("unsuitable")} onClick={() => setOpenInfo((prev) => { const next = new Set(prev); if (next.has("unsuitable")) next.delete("unsuitable"); else next.add("unsuitable"); return next; })}>{copy.unsuitable}<i className="acc-icon is-plus" aria-hidden="true" /></button>
            <div className="acc-a"><div className="acc-in"><ul className="acc-body">{unsuitable.map((line) => <li key={line}>{line}</li>)}</ul></div></div>
          </div>
        ) : null}
        {model.departure ? (
          <div className={`ed-m-acc acc${openInfo.has("meeting") ? " is-open" : ""}`}>
            <button type="button" className="acc-q" aria-expanded={openInfo.has("meeting")} onClick={() => setOpenInfo((prev) => { const next = new Set(prev); if (next.has("meeting")) next.delete("meeting"); else next.add("meeting"); return next; })}>{copy.meeting}<i className="acc-icon is-plus" aria-hidden="true" /></button>
            <div className="acc-a"><div className="acc-in"><p className="acc-body">{[model.departure, model.returning].filter(Boolean).join(" · ")}</p></div></div>
          </div>
        ) : null}
        {important.length ? (
          <div className={`ed-m-acc acc${openInfo.has("important") ? " is-open" : ""}`}>
            <button type="button" className="acc-q" aria-expanded={openInfo.has("important")} onClick={() => setOpenInfo((prev) => { const next = new Set(prev); if (next.has("important")) next.delete("important"); else next.add("important"); return next; })}>{copy.important}<i className="acc-icon is-plus" aria-hidden="true" /></button>
            <div className="acc-a"><div className="acc-in"><ul className="acc-body">{important.map((line) => <li key={line}>{line}</li>)}</ul></div></div>
          </div>
        ) : null}

        <section className="ed-m-sec">
          <h2>{copy.cancel}</h2>
          <dl className="ed-m-cancel">
            {(model.cancelBoat ? copy.cancelBoatRows : copy.cancelRows).map(([when, refund]) => (
              <div key={when}><dt>{when}</dt><dd>{refund}</dd></div>
            ))}
          </dl>
          <p className="ed-m-note">{(model.cancelBoat ? copy.cancelBoatNotes : copy.cancelNotes)[0]}</p>
        </section>

        <div className="ed-m-book" id="ed-m-book">
          <h2>{copy.bookBox}</h2>
          {booking}
        </div>
      </div>

      {mounted ? createPortal(
        <div className={`ed-m-bar${barAway ? " is-away" : ""}`} aria-hidden={barAway} inert={barAway || undefined}>
          <div>
            <b>{leadLine}</b>
            <small>{copy.barSub}</small>
          </div>
          <button type="button" onClick={onCheck || scrollToBook}>{copy.barCheck} <UiArrow /></button>
          <button type="button" className="ed-m-bar-bag" aria-label={model.it ? "Apri la selezione" : "Open your trip selection"} onClick={() => openBasketDrawer()}>
            <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
            {basket.length > 0 ? <i>{basket.length}</i> : null}
          </button>
        </div>,
        document.body,
      ) : null}
    </div>
  );
}

function FactList({ items, excluded }: { items: string[]; excluded?: boolean }) {
  return (
    <ul>
      {items.map((item) => (
        <li key={item} className={excluded ? "is-out" : undefined}>
          <span className={excluded ? "ed-cross" : "ed-check"} aria-hidden="true">{excluded ? <UiCross /> : <UiCheck />}</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function ExperienceDetailView({ model, booking, onCheck }: { model: DetailModel; booking: ReactNode; onCheck?: () => void }) {
  const copy = detailCopy(model.it);
  const [light, setLight] = useState<number | null>(null);
  const [more, setMore] = useState(false);
  const [openInfo, setOpenInfo] = useState<Set<string>>(() => new Set());
  const photos = model.photos.filter((photo) => photo.src);
  const shown = photos.slice(0, 4);
  const extra = Math.max(0, photos.length - shown.length);
  const parts = titleParts(model.title);
  const included = model.included.length ? model.included : [];
  const excluded = model.excluded;
  const aboutFacts = usefulFacts(model.about);
  const metaFacts = usefulFacts(model.meta);
  const specFacts = usefulFacts(model.specs);
  const factsFallback: DetailFact[] = !included.length && !excluded.length ? aboutFacts.slice(0, 4) : [];
  const steps: DetailStep[] = model.steps.length ? model.steps : model.highlights.map((title) => ({ title }));
  const showExpect = steps.length > 0 || !!model.stepNote;
  const showIncluded = included.length > 0 || excluded.length > 0 || factsFallback.length > 0;
  const bring = model.bring;
  const know = model.know.length ? model.know : aboutFacts.map((item) => `${item.label}: ${item.value}`);

  useEffect(() => {
    if (light == null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLight(null);
      if (event.key === "ArrowRight") setLight((index) => index == null ? index : (index + 1) % photos.length);
      if (event.key === "ArrowLeft") setLight((index) => index == null ? index : (index - 1 + photos.length) % photos.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [light, photos.length]);

  const open = (index: number) => setLight(index);

  return (
    <div className="ed">
      <div className="ed-wrap ed-desk">
        <div className="ed-crumb-row">
          <nav className="ed-crumbs" aria-label="Breadcrumb">
            {model.crumbs.map((crumb, index) => (
              <span key={`${crumb.label}-${index}`}>
                {index > 0 ? <span className="ed-sep">/</span> : null}
                {crumb.href ? <a href={crumb.href}>{crumb.label}</a> : <span className="ed-current">{crumb.label}</span>}
              </span>
            ))}
          </nav>
          <div className="ed-badges">
            {model.badges.filter(Boolean).map((badge, index) => (
              <span key={badge} className={index === 0 ? "is-teal" : "is-dark"}>{badge}</span>
            ))}
          </div>
        </div>

        <header className="ed-title">
          <h1>
            {parts.accent ? <>{parts.lead} <em>{parts.accent}</em></> : model.title}
          </h1>
          <div className="ed-meta">
            <ul>
              {metaFacts.map((item) => (
                <li key={`${item.label}-${item.value}`}><span>{item.label}</span> {item.value}</li>
              ))}
            </ul>
            <div className="ed-meta-actions">
              <button type="button" aria-pressed={model.saved} onClick={model.onSave}>{model.saved ? copy.saved : copy.save}</button>
              <button type="button" onClick={model.onShare}>{model.shareLabel}</button>
            </div>
          </div>
        </header>

        {shown.length ? (
          <div className={`ed-bento n${shown.length}`}>
            <button type="button" className="ed-hero" onClick={() => open(0)}>
              <img src={shown[0].src} srcSet={shown[0].srcSet} alt={shown[0].alt} />
              <StockMark src={shown[0].src} />
            </button>
            {shown.length > 1 ? (
              <div className="ed-side-shots">
                <button type="button" className="ed-tile" onClick={() => open(1)}>
                  <img src={shown[1].src} srcSet={shown[1].srcSet} alt={shown[1].alt} />
                  <StockMark src={shown[1].src} />
                </button>
                {shown.length > 2 ? (
                  <div className="ed-side-bottom">
                    {shown.slice(2).map((photo, index) => (
                      <button type="button" key={photo.src} className="ed-tile" onClick={() => open(index + 2)}>
                        <img src={photo.src} srcSet={photo.srcSet} alt={photo.alt} />
                        <StockMark src={photo.src} />
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            ) : null}
            {extra > 0 ? (
              <button type="button" className="ed-more" onClick={() => open(0)}>+{extra} {copy.photos}</button>
            ) : null}
          </div>
        ) : null}

        <div className="ed-split">
          <div className="ed-main">
            {model.lead ? <p className="ed-lead">{model.lead}</p> : null}
            {aboutFacts.length ? (
              <section>
                <h2>{copy.about}</h2>
                <div className="ed-about">
                  {aboutFacts.map((item) => (
                    <div className="ed-about-item" key={`${item.label}-${item.value}`}>
                      <span className="ed-about-icon"><AboutIcon label={item.label} /></span>
                      <div>
                        <strong>{item.label}</strong>
                        <p>{item.value}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            ) : null}
            {model.highlights.some((item) => {
              const needle = item.replace(/\s+/g, " ").trim().toLowerCase();
              const hay = [...model.overview, ...model.steps.map((step) => `${step.title} ${step.text || ""}`)].join(" ").replace(/\s+/g, " ").toLowerCase();
              return needle && !hay.includes(needle);
            }) ? (
              <section>
                <h2>{copy.highlights}</h2>
                <ul className="ed-highlights">
                  {model.highlights.filter((item) => {
                    const needle = item.replace(/\s+/g, " ").trim().toLowerCase();
                    const hay = [...model.overview, ...model.steps.map((step) => `${step.title} ${step.text || ""}`)].join(" ").replace(/\s+/g, " ").toLowerCase();
                    return needle && !hay.includes(needle);
                  }).map((item) => <li key={item}>{item}</li>)}
                </ul>
              </section>
            ) : null}
            <div className="ed-low">
          <div className="ed-row">
            <article className="ed-card">
              <h2>{model.overviewTitle || copy.overview}</h2>
              {model.overview.flatMap((paragraph) => paragraph.split(/\n{2,}/)).filter(Boolean).map((paragraph) => <p key={paragraph.slice(0, 80)}>{paragraph}</p>)}
              {specFacts.length ? (
                <div className="ed-specs">
                  {specFacts.map((item) => (
                    <div key={`${item.label}-${item.value}`}><strong>{item.value}</strong><span>{item.label}</span></div>
                  ))}
                </div>
              ) : null}
            </article>
            {showIncluded ? (
            <article className="ed-card">
              <h2>{copy.included}</h2>
              {included.length || excluded.length ? (
                <div className="ed-inc">
                  {included.length ? (
                    <div>
                      <h3>{copy.includedHead}</h3>
                      <FactList items={included} />
                    </div>
                  ) : null}
                  {excluded.length ? (
                    <div>
                      <h3>{copy.excludedHead}</h3>
                      <FactList items={excluded} excluded />
                    </div>
                  ) : null}
                </div>
              ) : (
                <div className="ed-specs">
                  {factsFallback.map((item) => (
                    <div key={`${item.label}-${item.value}`}><strong>{item.value}</strong><span>{item.label}</span></div>
                  ))}
                </div>
              )}
            </article>
            ) : null}
          </div>

          <div className="ed-row">
            {showExpect ? (
            <article className="ed-card">
              <h2>{copy.expect}</h2>
              {model.stepNote ? <p className="ed-note">{model.stepNote}</p> : null}
              <ol className="ed-steps">
                {steps.map((step, index) => {
                  const stop = itineraryStopView(step, index, model.it ? "it" : "en");
                  return (
                  <li key={`${step.title}-${index}`}>
                    {stop.desktop ? <small>{stop.desktop}</small> : null}
                    <span aria-hidden="true" />
                    <div>
                      <strong>{stop.text}</strong>
                      {stop.detail ? <p>{stop.detail}</p> : null}
                      {step.image ? <img src={step.image} alt="" /> : null}
                    </div>
                  </li>
                  );
                })}
              </ol>
            </article>
            ) : null}
            <div className="ed-stack">
              {model.extras.map((extraCard) => (
                <article className="ed-card" key={extraCard.title}>
                  <p className="ed-eyebrow">{extraCard.eyebrow || copy.onBoard}</p>
                  <h2>{extraCard.title}</h2>
                  <ul className="ed-plain">
                    {extraCard.lines.map((line) => <li key={line}>{line}</li>)}
                  </ul>
                </article>
              ))}
              {(model.departure || model.returning) ? (
                <article className="ed-card">
                  <h2>{copy.departure}</h2>
                  <div className="ed-meet">
                    {model.departure ? <div><small>{copy.depart}</small><p>{model.departure}</p></div> : null}
                    {model.returning ? <div><small>{copy.ret}</small><p>{model.returning}</p></div> : null}
                  </div>
                </article>
              ) : null}
              <article className="ed-card ed-curated">
                <p className="ed-eyebrow">Sardinia Discovery Travels</p>
                <h2>{copy.curated}</h2>
                <p>{copy.curatedLead}</p>
                <a className="ed-link" href="/plan-your-trip">{copy.plan} <UiArrow /></a>
              </article>
            </div>
          </div>

          <div className="ed-row">
            <article className="ed-card">
              <h2>{copy.extra}</h2>
              <div className="ed-two">
                {bring.length ? (
                  <div>
                    <h3>{copy.bring}</h3>
                    <ul className="ed-plain">{bring.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                ) : null}
                {know.length ? (
                  <div>
                    <h3>{copy.know}</h3>
                    <ul className="ed-plain">{know.map((item) => <li key={item}>{item}</li>)}</ul>
                  </div>
                ) : null}
              </div>
            </article>
            <article className="ed-card">
              <h2>{copy.cancel}</h2>
              <p>{copy.cancelLead}</p>
              <dl className="ed-cancel">
                {(model.cancelBoat ? copy.cancelBoatRows : copy.cancelRows).map(([when, refund]) => (
                  <div key={when}><dt>{when}</dt><dd>{refund}</dd></div>
                ))}
              </dl>
              <ul className="ed-plain">
                {(model.cancelBoat ? copy.cancelBoatNotes : copy.cancelNotes).map((note) => <li key={note}>{note}</li>)}
              </ul>
              <a className="ed-link" href="/termini-e-condizioni">{copy.terms}</a>
            </article>
            </div>
            </div>
          </div>
          <aside className="ed-book">{booking}</aside>
        </div>
      </div>

      <MobileDetail
        model={model}
        booking={booking}
        photos={photos}
        copy={copy}
        more={more}
        setMore={setMore}
        openInfo={openInfo}
        setOpenInfo={setOpenInfo}
        onOpen={open}
        onCheck={onCheck}
      />

      {light != null && photos[light] ? createPortal(
        <div className="ed-light" role="dialog" aria-modal="true" aria-label={copy.photos}>
          <button type="button" className="ed-light-back" aria-label={copy.close} onClick={() => setLight(null)} />
          <button type="button" className="ed-light-x" aria-label={copy.close} onClick={() => setLight(null)}><UiCross /></button>
          {photos.length > 1 ? (
            <button type="button" className="ed-side is-prev" aria-label={copy.prev} onClick={() => setLight((index) => index == null ? index : (index - 1 + photos.length) % photos.length)}><UiChevronLeft /></button>
          ) : null}
          <div className="ed-light-frame">
            <img src={photos[light].src} srcSet={photos[light].srcSet} alt={photos[light].alt} />
          </div>
          {photos.length > 1 ? (
            <button type="button" className="ed-side is-next" aria-label={copy.next} onClick={() => setLight((index) => index == null ? index : (index + 1) % photos.length)}><UiChevronRight /></button>
          ) : null}
          <p>{light + 1} / {photos.length}</p>
        </div>,
        document.body,
      ) : null}
    </div>
  );
}
