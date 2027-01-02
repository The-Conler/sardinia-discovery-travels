"use client";

import { UiArrow, UiCross, UiChevronLeft, UiChevronRight } from "../../UiGlyph";
import { useState, useEffect, useCallback, useRef, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { galleryArrow } from "../../galleryKey";
import { useSiteLang } from "../../siteLang";
import { StockLabel } from "../../stock/StockLabel";
import { isStockPhoto } from "../../stock/slots";
import { experienceStock } from "../../stock/slots";
import { toggleBasket, useBasket } from "../../basket/store";
import { itineraryStopView } from "../../itineraryTime";
import { basketCopy } from "../../basket/copy";
import { CardExploreButton } from "../../CardExplore";

type Experience = { title: string };
export type FactRow = { icon: "clock" | "timer" | "users" | "pin" | "globe" | "calendar" | "check"; label: string; value: string };
export type DetailBody = {
  lead: string | null;
  extra: string | null;
  modeLabel: string | null;
  mode: string | null;
  facts: FactRow[];
  included: string[];
  notIncluded: string[];
  itinerary: string[];
  options: string[];
  notes: string[];
  other: { label: string; value: string }[];
};
export type ExperienceCard = {
  id?: string;
  sourceId?: string;
  detail?: unknown;
  title: string;
  category: string;
  image: string | null;
  gallery: string[];
  labels: { included: string; excluded: string; itinerary: string; options: string; notes: string; gallery: string };
  body: DetailBody;
  variants: { label: string; body: DetailBody }[];
};

// Real icons from the Lucide icon set (ISC-licensed), inlined verbatim.
function CatIcon({ name }: { name: string }) {
  const p = { className: "north-cat-icon", viewBox: "0 0 24 24", width: 16, height: 16, fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  switch (name) {
    case "Boat tour":
      return <svg {...p}><path d="M22 18H2a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4Z" /><path d="M21 14 10 2 3 14h18Z" /><path d="M10 2v16" /></svg>;
    case "Food & Wine":
      return <svg {...p}><path d="M8 22h8" /><path d="M7 10h10" /><path d="M12 15v7" /><path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-1-8H8c-.5 4-1 6-1 8a5 5 0 0 0 5 5Z" /></svg>;
    case "City tour":
      return <svg {...p}><path d="M10 18v-7" /><path d="M11.12 2.2a2 2 0 0 1 1.76 0l7.86 3.85c.48.23.31.95-.22.95H3.48c-.53 0-.7-.72-.22-.95z" /><path d="M14 18v-7" /><path d="M18 18v-7" /><path d="M3 22h18" /><path d="M6 18v-7" /></svg>;
    case "Artisan crafts":
      return <svg {...p}><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" /></svg>;
    case "Historical sites":
      return <svg {...p}><path d="M10 18v-7" /><path d="M14 18v-7" /><path d="M18 18v-7" /><path d="M3 22h18" /><path d="m3 10 9-7 9 7" /></svg>;
    case "Local events":
      return <svg {...p}><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /></svg>;
    case "Adventure":
      return <svg {...p}><path d="m8 3 4 8 5-5 5 15H2L8 3z" /></svg>;
    default: // Highlights
      return <svg {...p}><path d="M11.5 2.3a.5.5 0 0 1 .9 0l2.3 4.7a2 2 0 0 0 1.5 1.1l5.2.8a.5.5 0 0 1 .3.9l-3.7 3.6a2 2 0 0 0-.6 1.9l.9 5.1a.5.5 0 0 1-.8.6l-4.6-2.4a2 2 0 0 0-2 0L6.4 21a.5.5 0 0 1-.8-.6l.9-5.1a2 2 0 0 0-.6-1.9L2.2 9.8a.5.5 0 0 1 .3-.9l5.2-.8a2 2 0 0 0 1.6-1.1z" /></svg>;
  }
}

function HeartIcon() {
  return (
    <svg className="north-heart-icon" viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" />
    </svg>
  );
}

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function BagCheck() {
  return (
    <svg viewBox="0 0 24 24" width={18} height={18} fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

function Lightbox({ images, index, onClose, onNav }: { images: string[]; index: number; onClose: () => void; onNav: (dir: number) => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowRight") onNav(1);
      else if (e.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onNav]);
  return createPortal(
    <div className="north-lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <button type="button" className="north-lightbox-close" onClick={onClose} aria-label="Close"><UiCross /></button>
      <button type="button" className="north-lightbox-nav prev" onClick={e => { e.stopPropagation(); onNav(-1); }} aria-label="Previous image"><UiChevronLeft /></button>
      <img className="north-lightbox-img" src={images[index]} alt="Experience photo from North Sardinia" onClick={e => e.stopPropagation()} />
      {isStockPhoto(images[index]) ? <StockLabel corner="right" /> : null}
      <button type="button" className="north-lightbox-nav next" onClick={e => { e.stopPropagation(); onNav(1); }} aria-label="Next image"><UiChevronRight /></button>
      <div className="north-lightbox-count">{index + 1} / {images.length}</div>
    </div>,
    document.body,
  );
}

// Small line icons from the Lucide set (ISC licence), inlined.
const lineProps = { viewBox: "0 0 24 24", width: 16, height: 16, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
type LineName = "arrow" | "left" | "right" | "clock" | "timer" | "users" | "pin" | "globe" | "check-circle" | "undo" | "calendar" | "check";
function Line({ name, className }: { name: LineName; className?: string }) {
  const p = { ...lineProps, className };
  switch (name) {
    case "arrow": return <svg {...p}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>;
    case "left": return <svg {...p}><path d="m15 18-6-6 6-6" /></svg>;
    case "right": return <svg {...p}><path d="m9 18 6-6-6-6" /></svg>;
    case "clock": return <svg {...p}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>;
    case "timer": return <svg {...p}><path d="M10 2h4" /><path d="m12 14 3-3" /><circle cx="12" cy="14" r="8" /></svg>;
    case "users": return <svg {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
    case "pin": return <svg {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>;
    case "globe": return <svg {...p}><circle cx="12" cy="12" r="10" /><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20" /><path d="M2 12h20" /></svg>;
    case "check-circle": return <svg {...p}><circle cx="12" cy="12" r="10" /><path d="m9 12 2 2 4-4" /></svg>;
    case "undo": return <svg {...p}><path d="M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8" /><path d="M3 3v5h5" /></svg>;
    case "calendar": return <svg {...p}><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /></svg>;
    default: return <svg {...p}><path d="M20 6 9 17l-5-5" /></svg>;
  }
}

/** A short complete sentence from the card's own copy. Clauses drop off until it fits two lines. */
function cardSentence(raw: string): string {
  const clean = raw.replace(/\s+/g, " ").trim();
  if (!clean) return "";
  const end = clean.search(/[.!?](\s|$)/);
  let sentence = (end >= 0 ? clean.slice(0, end + 1) : clean).trim();
  const limit = 84;
  if (sentence.length <= limit) return sentence;
  const body = sentence.replace(/[.!?]$/, "");
  const parts = body.split(/,\s+/);
  let built = parts[0];
  for (let i = 1; i < parts.length; i++) {
    const next = `${built}, ${parts[i]}`;
    if (next.length + 1 > limit) break;
    built = next;
  }
  return /[.!?]$/.test(built) ? built : `${built}.`;
}

function shortChip(value: string, max = 22): string {
  let text = value.replace(/\([^)]*\)/g, " ").replace(/\s+/g, " ").trim();
  text = text.split(" · ")[0]?.trim() ?? "";
  if (text.includes(":")) text = text.split(":").slice(1).join(":").trim();
  text = text.replace(/^\d+\.\s*/, "");
  const dash = text.match(/^(.*?)\s+-\s+(.*)$/);
  if (dash && !/\d/.test(dash[1])) text = dash[1].trim();
  if (text.length > max) text = text.split(",")[0].trim();
  if (!text || text.length > max) return "";
  return text;
}

function cardOverlay(h: ExperienceCard) {
  const facts = h.body?.facts ?? [];
  const byLabel = (test: RegExp) => facts.find((fact) => test.test(fact.label))?.value.trim() || "";
  const durationFull = shortChip(byLabel(/durat/i), 28);
  const durationLead = durationFull.split(",")[0]?.trim() ?? "";
  const duration = durationLead.length <= 16 ? durationLead : "";
  const group = shortChip(byLabel(/participant|grupp|group size|persone/i), 16);
  const pin = facts.find((fact) => fact.icon === "pin")?.value.trim() || "";
  const location = shortChip(pin, 22);
  const description = cardSentence(h.body?.lead || "");
  const meta = [
    duration ? { icon: "clock" as const, text: duration } : null,
    group ? { icon: "users" as const, text: group } : null,
    location ? { icon: "pin" as const, text: location } : null,
  ].filter((item): item is { icon: "clock" | "users" | "pin"; text: string } => !!item);
  return { description, meta };
}

function cardSrcSet(src: string) {
  const match = src.match(/^(.*)-(\d+)\.webp$/);
  if (!match || Number(match[2]) <= 900) return undefined;
  return `${match[1]}-800.webp 800w, ${src} ${match[2]}w`;
}

function factValue(h: ExperienceCard, test: RegExp) {
  return h.body?.facts.find((fact) => test.test(fact.label))?.value.trim() || "";
}

function SplitCard({ h, active, saved, inBasket, onSelect, onToggleSave, onToggleBasket }: { h: ExperienceCard; active: boolean; saved: boolean; inBasket: boolean; onSelect: (h: ExperienceCard) => void; onToggleSave: (title: string) => void; onToggleBasket: () => void }) {
  const lang = useSiteLang();
  const it = lang === "it";
  const tip = basketCopy(lang);
  const standIn = h.image ? null : experienceStock(h.title);
  const src = h.image || standIn;
  const overlay = cardOverlay(h);
  const pill = (value: string, max = 28) => {
    const text = value.replace(/\s+/g, " ").trim();
    if (!text) return "";
    return text.length > max ? `${text.slice(0, max - 1).trim()}…` : text;
  };
  const duration = pill(factValue(h, /durat/i));
  const group = pill(factValue(h, /participant|grupp|group size|persone|guest/i));
  const place = pill(h.body?.facts.find((fact) => fact.icon === "pin")?.value.trim() || "");
  const meta = [
    duration ? { icon: "clock" as const, text: duration } : null,
    place ? { icon: "pin" as const, text: place } : null,
    group ? { icon: "users" as const, text: group } : null,
  ].filter((item): item is { icon: "clock" | "pin" | "users"; text: string } => !!item);
  return (
    <article data-flip={h.title} className={`dest-card xp-card${active ? " is-active" : ""}${standIn ? " has-stock" : ""}`}>
      <button type="button" className="dest-card-open xp-card-open" aria-pressed={active} aria-label={`${h.title}, show details`} onClick={() => onSelect(h)} />
      <div className="dest-card-photo xp-card-photo">
        {src ? <img src={src} srcSet={cardSrcSet(src)} sizes={cardSrcSet(src) ? "(min-width: 1024px) 25vw, 92vw" : undefined} alt={h.title} loading="lazy" decoding="async" style={src.includes("sartiglia.webp") ? { objectPosition: "center 18%" } : src.includes("carnevale-barbaricino.webp") ? { objectPosition: "center 30%" } : src.includes("tempio-carnival.webp") ? { objectPosition: "center top" } : undefined} /> : <p className="north-split-ph">{it ? "Foto in arrivo" : "Photo coming soon"}</p>}
        {isStockPhoto(src) ? <StockLabel /> : null}
      </div>
      <div className="xp-card-blur" aria-hidden="true" />
      <div className="xp-card-shade" aria-hidden="true" />
      <div className="dest-card-top xp-card-top">
        <span className="dest-card-badge xp-card-badge"><CatIcon name={h.category} /> {h.category}</span>
        <span className="dest-card-actions xp-card-actions">
          <button type="button" className={`dest-card-icon xp-card-save${saved ? " is-on" : ""}`} aria-pressed={saved} aria-label={saved ? `Remove ${h.title} from saved` : `Save ${h.title}`} onClick={(e) => { e.stopPropagation(); onToggleSave(h.title); }}>
            <HeartIcon />
          </button>
        </span>
      </div>
      <div className="dest-card-body xp-card-body">
        <h3>{h.title}</h3>
        {overlay.description ? <p className="dest-card-desc xp-card-desc">{overlay.description}</p> : null}
        {meta.length ? (
          <div className="dest-card-meta xp-card-meta">
            {meta.map((item) => <span key={item.icon}><Line name={item.icon} />{item.text}</span>)}
          </div>
        ) : null}
        <div className="xp-card-cta">
          <CardExploreButton className="dest-card-go" onClick={() => onSelect(h)}>
            {it ? "Scopri l'esperienza" : "Explore experience"}
          </CardExploreButton>
          {h.id ? (
            <button type="button" className={`xp-card-basket${inBasket ? " is-on" : ""}`} aria-pressed={inBasket} aria-label={inBasket ? tip.addedTip : tip.addTip} onClick={(e) => { e.stopPropagation(); onToggleBasket(); }}>
              {inBasket ? <BagCheck /> : <BagIcon />}
            </button>
          ) : null}
        </div>
      </div>
    </article>
  );
}

type Tab = "included" | "excluded" | "itinerary" | "options" | "notes" | "gallery";

function FactList({ rows }: { rows: FactRow[] }) {
  if (!rows.length) return null;
  return (
    <dl className="nsp-facts">
      {rows.map(row => (
        <div data-anim key={row.label} {...(row.value.length > 36 ? { "data-long": "true" } : {})}><dt><Line name={row.icon} /> {row.label}</dt><dd>{row.value}</dd></div>
      ))}
    </dl>
  );
}

function BulletList({ items }: { items: string[] }) {
  if (!items.length) return null;
  return <ul className="nsp-list">{items.map(item => <li key={item}><Line name="check" />{item}</li>)}</ul>;
}

function BodyCopy({ body }: { body: DetailBody }) {
  return (
    <>
      {body.lead ? <p data-anim className="nsp-summary">{body.lead}</p> : null}
      {body.extra ? <p data-anim className="nsp-summary">{body.extra}</p> : null}
      {body.mode ? <p data-anim className="nsp-summary"><strong>{body.modeLabel}</strong> {body.mode}</p> : null}
      <FactList rows={body.facts} />
      {body.other.length > 0 && (
        <dl className="nsp-facts">
          {body.other.map(row => <div data-anim key={row.label}><dt>{row.label}</dt><dd>{row.value}</dd></div>)}
        </dl>
      )}
    </>
  );
}

function DetailPanel({ h, sheet, onClose, ghost }: { h: ExperienceCard; sheet?: boolean; onClose?: () => void; ghost?: string | null }) {
  const gallery = h.gallery;
  const n = gallery.length;
  const standIn = !n && !h.image ? experienceStock(h.title) : null;
  const slides = n ? gallery : h.image ? [h.image] : standIn ? [standIn] : [];
  const [slide, setSlide] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [variant, setVariant] = useState(0);
  const step = (dir: number) => { if (n) setSlide(i => (i + dir + n) % n); };
  const nav = (dir: number) => setLightbox(i => (i === null || !slides.length ? i : (i + dir + slides.length) % slides.length));
  const panelRef = useRef<HTMLElement>(null);
  useEffect(() => {
    if (n < 2) return;
    const onKey = (event: KeyboardEvent) => {
      const dir = galleryArrow(event);
      if (!dir) return;
      const panel = panelRef.current;
      if (!panel || panel.getClientRects().length === 0) return;
      if (lightbox !== null || document.querySelector(".north-lightbox")) return;
      const claimed = event as KeyboardEvent & { galleryClaimed?: boolean };
      if (claimed.galleryClaimed) return;
      claimed.galleryClaimed = true;
      event.preventDefault();
      setSlide((i) => (i + dir + n) % n);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [n, lightbox]);
  const tabs: [Tab, string][] = [
    h.body.itinerary.length ? ["itinerary", h.labels.itinerary] as [Tab, string] : null,
    h.body.included.length ? ["included", h.labels.included] as [Tab, string] : null,
    h.body.notIncluded.length ? ["excluded", h.labels.excluded] as [Tab, string] : null,
    h.body.options.length ? ["options", h.labels.options] as [Tab, string] : null,
    h.body.notes.length ? ["notes", h.labels.notes] as [Tab, string] : null,
    n ? ["gallery", h.labels.gallery] as [Tab, string] : null,
  ].filter((tab): tab is [Tab, string] => tab !== null);
  const [tab, setTab] = useState<Tab>(tabs[0]?.[0] ?? "gallery");
  const active = tabs.some(([id]) => id === tab) ? tab : tabs[0]?.[0];
  const chosen = h.variants[variant] ?? h.variants[0];
  const lang = useSiteLang();
  const basket = useBasket();
  const ask = lang === "it" ? "Chiedi di questa" : "Ask about this";
  const addBasket = lang === "it" ? "Aggiungi al carrello" : "Add to basket";
  const addToBasket = () => {
    if (!h.id || basket.some((line) => line.id === h.id)) return;
    toggleBasket(h.id);
  };
  return (
    <aside ref={panelRef} className={`nsp${sheet ? " is-sheet" : ""}`} aria-label={`${h.title} details`}>
      {onClose && (
        <button type="button" className="nsp-close" onClick={onClose} aria-label={`Close details for ${h.title}`}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
        </button>
      )}
      <div className="nsp-scroll">
      <div className="nsp-top">
        <div className="nsp-carousel">
          {slides.length ? (
            <button type="button" className="nsp-slide" onClick={() => setLightbox(slide)} aria-label={`Open photo ${slide + 1} of ${slides.length}`}>
              {slides.map((src, i) => <img key={src + i} src={src} alt="Experience photo from North Sardinia" className={i === slide ? "is-on" : ""} loading={i === 0 ? "eager" : "lazy"} decoding="async" />)}
              {isStockPhoto(slides[slide]) ? <StockLabel /> : null}
              {ghost && <img src={ghost} alt="Experience photo from North Sardinia" className="nsp-ghost" />}
            </button>
          ) : (
            <p className="north-split-ph">{lang === "it" ? "Foto in arrivo" : "Photo coming soon"}</p>
          )}
          {n > 1 && <>
            <button type="button" className="nsp-arrow prev" onClick={() => step(-1)} aria-label="Previous photo"><Line name="left" /></button>
            <button type="button" className="nsp-arrow next" onClick={() => step(1)} aria-label="Next photo"><Line name="right" /></button>
          </>}
          {n > 0 && <span className="nsp-count" aria-live="polite">{slide + 1} / {n}</span>}
        </div>
        <div className="nsp-intro">
          <h3 data-anim className="nsp-title">{h.title}</h3>
          <p data-anim className="nsp-cat">{h.category}</p>
          <BodyCopy body={h.body} />
        </div>
      </div>
      {tabs.length > 0 && active && (
        <>
          <div data-anim className="nsp-tabs" role="tablist" aria-label="Experience details">
            {tabs.map(([id, label]) => <button key={id} type="button" role="tab" aria-selected={active === id} className="nsp-tab" onClick={() => setTab(id)}>{label}</button>)}
          </div>
          <div className="nsp-mid">
            <div data-anim className="nsp-tabbody" key={active}>
              {active === "included" && <BulletList items={h.body.included} />}
              {active === "excluded" && <BulletList items={h.body.notIncluded} />}
              {active === "itinerary" && (
                <ol className="nsp-timeline">
                  {h.body.itinerary.map((stepText, index) => {
                    const stop = itineraryStopView({ title: stepText }, index, lang === "it" ? "it" : "en");
                    return <li key={stepText}><span className="t"><span className="t-desk">{stop.desktop}</span><span className="t-mob">{stop.mobile}</span></span><span className="dot" /><div><strong>{stop.text}</strong></div></li>;
                  })}
                </ol>
              )}
              {active === "options" && <BulletList items={h.body.options} />}
              {active === "notes" && <BulletList items={h.body.notes} />}
              {active === "gallery" && n > 0 && (
                <div className="nsp-gallery">
                  {gallery.map((src, i) => <button type="button" key={src + i} onClick={() => setLightbox(i)} aria-label={`Open photo ${i + 1} of ${n}`}><img src={src} alt="Experience photo from North Sardinia" loading="lazy" />{isStockPhoto(src) ? <StockLabel /> : null}</button>)}
                </div>
              )}
            </div>
          </div>
        </>
      )}
      {h.variants.length > 0 && chosen && (
        <div className="nsp-mid">
          {h.variants.length > 1 && (
            <div className="nsp-tabs" role="tablist" aria-label="Variants">
              {h.variants.map((item, i) => <button key={item.label} type="button" role="tab" aria-selected={i === variant} className="nsp-tab" onClick={() => setVariant(i)}>{item.label}</button>)}
            </div>
          )}
          <BodyCopy body={chosen.body} />
          <BulletList items={chosen.body.included} />
          <BulletList items={chosen.body.notIncluded} />
          {chosen.body.itinerary.length > 0 && (
            <ol className="nsp-timeline">
              {chosen.body.itinerary.map((stepText, index) => {
                const stop = itineraryStopView({ title: stepText }, index, lang === "it" ? "it" : "en");
                return <li key={stepText}><span className="t"><span className="t-desk">{stop.desktop}</span><span className="t-mob">{stop.mobile}</span></span><span className="dot" /><div><strong>{stop.text}</strong></div></li>;
              })}
            </ol>
          )}
          <BulletList items={chosen.body.options} />
          <BulletList items={chosen.body.notes} />
        </div>
      )}
      <div data-anim className="nsp-foot">
        <a className="button-02" href={`/contact?${new URLSearchParams({ experience: h.id || h.title, title: h.title })}`}><span className="inner">{ask}</span><span className="circle" aria-hidden="true"><span><UiArrow /></span></span></a>
        <button type="button" className="button-02 button-02--teal" onClick={addToBasket}><span className="inner">{addBasket}</span><span className="circle" aria-hidden="true"><span><UiArrow /></span></span></button>
      </div>
      </div>
      {lightbox !== null && slides.length > 0 && typeof document !== "undefined" && <Lightbox images={slides} index={lightbox} onClose={() => setLightbox(null)} onNav={nav} />}
    </aside>
  );
}

// gsap and ScrollSmoother are loaded globally (app/layout.tsx); read them
// through a cast so this file does not redeclare the Window types.
type Tween = { kill: () => void };
type GsapSet = (t: unknown, v: Record<string, unknown>) => void;
type GsapLite = {
  to: (t: unknown, v: Record<string, unknown>) => Tween;
  fromTo: (t: unknown, a: Record<string, unknown>, b: Record<string, unknown>) => Tween;
  killTweensOf: (t: unknown) => void;
  set: GsapSet;
};
type Smoother = { paused: (v?: boolean) => boolean };
const getGsap = () => (typeof window === "undefined" ? undefined : (window as unknown as { gsap?: GsapLite }).gsap);
const getSmoother = () => (typeof window === "undefined" ? undefined : (window as unknown as { ScrollSmoother?: { get: () => Smoother | undefined } }).ScrollSmoother?.get());
const reducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function DetailModal({ h, onClose }: { h: ExperienceCard; onClose: () => void }) {
  useEffect(() => {
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const smoother = getSmoother();
    smoother?.paused(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && !document.querySelector(".north-lightbox")) onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      smoother?.paused(false);
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);
  return createPortal(
    <div className="dest-modal" role="dialog" aria-modal="true" aria-label={`${h.title} details`}>
      <button type="button" className="dest-modal-backdrop" aria-label="Close details" onClick={onClose} />
      <div className="dest-modal-dialog">
        <DetailPanel h={h} onClose={onClose} />
      </div>
    </div>,
    document.body,
  );
}

export function ExperienceBrowser({ experiences, highlights, heading }: { experiences: Experience[]; highlights: ExperienceCard[]; heading?: ReactNode }) {
  const lang = useSiteLang();
  const [category, setCategory] = useState("Highlights");
  const isHighlights = category === "Highlights";
  const basket = useBasket();
  const inBasket = new Set(basket.map((line) => line.id));
  const listFor = (cat: string) => (cat === "Highlights" ? highlights : highlights.filter(h => h.category === cat));
  const visible = listFor(category);
  const count = visible.length;
  const [selectedTitle, setSelectedTitle] = useState<string | undefined>(undefined);
  const selected = highlights.find(h => h.title === selectedTitle);
  const [saved, setSaved] = useState<string[]>([]);
  const toggleSave = (title: string) => setSaved(list => (list.includes(title) ? list.filter(t => t !== title) : [...list, title]));
  const listRef = useRef<HTMLDivElement>(null);
  const returnFocus = useRef<string | undefined>(undefined);

  const closeDetail = useCallback(() => {
    const title = returnFocus.current;
    setSelectedTitle(undefined);
    requestAnimationFrame(() => {
      if (!title) return;
      document.querySelector<HTMLButtonElement>(`.dest-card[data-flip="${CSS.escape(title)}"] .dest-card-open`)?.focus({ preventScroll: true });
    });
  }, []);

  const pickCategory = (next: string) => {
    setCategory(next);
    setSelectedTitle(undefined);
    listRef.current?.scrollTo({ top: 0, left: 0 });
  };
  const selectCard = (h: ExperienceCard) => {
    returnFocus.current = h.title;
    setSelectedTitle(h.title);
  };

  return <div className="north-browser north-split" id="north-experiences">
    <div className="north-split-top">
      {heading}
      <div className="north-categories dest-capsule" role="group" aria-label={lang === "it" ? "Categorie di esperienze" : "Experience categories"} style={{ ["--dest-tabs" as string]: String(experiences.length + 1) }}>
        <button type="button" className="north-category north-category-highlight" aria-pressed={isHighlights} onClick={() => pickCategory("Highlights")}>
          <span className="north-category-label"><span>{lang === "it" ? "In evidenza" : "Highlights"}</span></span>
        </button>
        {experiences.map((item, index) => <button type="button" className={`north-category north-category-${index}`} key={item.title} aria-pressed={category === item.title} onClick={() => pickCategory(item.title)}>
          <span className="north-category-label"><span>{item.title === "Boat tour" ? "Boat Tours" : item.title}</span></span>
        </button>)}
      </div>
    </div>
    <div className="north-split-body">
      <p className="sr-only" role="status" aria-live="polite">{count} {count === 1 ? "experience" : "experiences"}</p>
      <div className="north-split-left">
        <div className="north-split-left-inner">
          <div className="north-split-list dest-card-grid" ref={listRef} key={category}>
            {visible.length ? visible.map(h => <SplitCard key={h.title} h={h} active={selected?.title === h.title} saved={saved.includes(h.title)} inBasket={!!h.id && inBasket.has(h.id)} onSelect={selectCard} onToggleSave={toggleSave} onToggleBasket={() => { if (h.id) toggleBasket(h.id); }} />) : <p className="dest-empty">{lang === "it" ? "Nessuna esperienza in questa categoria." : "No experiences in this category."}</p>}
          </div>
        </div>
      </div>
    </div>
    {selected && typeof document !== "undefined" && <DetailModal key={selected.title} h={selected} onClose={closeDetail} />}
  </div>;
}
