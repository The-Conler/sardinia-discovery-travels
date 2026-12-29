"use client";

import { UiArrow, UiCross, UiChevronLeft, UiChevronRight } from "../UiGlyph";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { galleryArrow } from "../galleryKey";
import { PK } from "./copy";
import { StockMark } from "../stock/StockLabel";
import { THEMES, packageDays, packageFare, packagePrice, packageStay, spareNotes } from "./packages";
import type { SamplePackage } from "./packages";

const lineProps = { viewBox: "0 0 24 24", width: 16, height: 16, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
type LineName = "arrow" | "left" | "right" | "timer" | "users" | "pin" | "calendar" | "check";
function Line({ name }: { name: LineName }) {
  const p = lineProps;
  switch (name) {
    case "arrow": return <svg {...p}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>;
    case "left": return <svg {...p}><path d="m15 18-6-6 6-6" /></svg>;
    case "right": return <svg {...p}><path d="m9 18 6-6-6-6" /></svg>;
    case "timer": return <svg {...p}><path d="M10 2h4" /><path d="m12 14 3-3" /><circle cx="12" cy="14" r="8" /></svg>;
    case "users": return <svg {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
    case "pin": return <svg {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>;
    case "calendar": return <svg {...p}><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /></svg>;
    default: return <svg {...p}><path d="M20 6 9 17l-5-5" /></svg>;
  }
}

const MONTHS = {
  en: ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"],
  it: ["gennaio", "febbraio", "marzo", "aprile", "maggio", "giugno", "luglio", "agosto", "settembre", "ottobre", "novembre", "dicembre"],
};
const MONTHS_SHORT = {
  en: ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"],
  it: ["gen", "feb", "mar", "apr", "mag", "giu", "lug", "ago", "set", "ott", "nov", "dic"],
};

function shortDate(head: string, lang: "it" | "en") {
  const match = head.match(/^(\d{1,2})\s+([A-Za-zÀ-ÿ]+)/);
  if (!match) return null;
  const index = MONTHS[lang].findIndex((name) => name.toLowerCase() === match[2].toLowerCase());
  if (index < 0) return null;
  return `${match[1]} ${MONTHS_SHORT[lang][index]}`;
}

function Lightbox({ images, index, onClose, onNav }: { images: string[]; index: number; onClose: () => void; onNav: (dir: number) => void }) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      else if (event.key === "ArrowRight") onNav(1);
      else if (event.key === "ArrowLeft") onNav(-1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose, onNav]);
  return createPortal(
    <div className="north-lightbox" role="dialog" aria-modal="true" onClick={onClose}>
      <button type="button" className="north-lightbox-close" onClick={onClose} aria-label="Close"><UiCross /></button>
      <button type="button" className="north-lightbox-nav prev" onClick={(event) => { event.stopPropagation(); onNav(-1); }} aria-label="Previous image"><UiChevronLeft /></button>
      <img className="north-lightbox-img" src={images[index]} alt="Sardinia travel photo" onClick={(event) => event.stopPropagation()} />
      <StockMark src={images[index]} corner="right" />
      <button type="button" className="north-lightbox-nav next" onClick={(event) => { event.stopPropagation(); onNav(1); }} aria-label="Next image"><UiChevronRight /></button>
      <div className="north-lightbox-count">{index + 1} / {images.length}</div>
    </div>,
    document.body,
  );
}

export function PackageDrawer({
  pkg,
  lang,
  onClose,
}: {
  pkg: SamplePackage;
  lang: "it" | "en";
  onClose: () => void;
}) {
  const t = PK[lang];
  const copy = pkg[lang];
  const images = pkg.images;
  const n = images.length;
  const root = useRef<HTMLDivElement>(null);
  const lightboxRef = useRef<number | null>(null);
  const [slide, setSlide] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const [tab, setTab] = useState<"itinerary" | "included">("itinerary");
  lightboxRef.current = lightbox;
  const theme = THEMES.find((th) => th.id === pkg.theme)?.[lang] ?? "";
  const price = packagePrice(pkg.priceFrom);
  const group = copy.notes?.find((note) => /grupp|person|people|persone/i.test(note)) ?? "";
  const stay = copy.notes?.find((note) => /camera|room|colazione|breakfast/i.test(note)) ?? "";
  const facts = [
    { icon: "timer" as const, label: t.duration, value: pkg.stay ? packageStay(pkg, lang) : t.nights(pkg.days, pkg.nights) },
    pkg.dates.length ? { icon: "calendar" as const, label: t.factDates, value: pkg.dates.map((d) => d[lang]).join(" · ") } : null,
    group ? { icon: "users" as const, label: t.factGroup, value: group } : null,
    packageFare(pkg, lang) ? { icon: "euro" as const, label: t.factPrice, value: packageFare(pkg, lang)! } : pkg.priceFrom == null ? null : { icon: "euro" as const, label: t.factPrice, value: pkg.slug === "pacchetto-carnevale" ? `${price} ${t.per}` : `${t.from} ${price} ${t.per}${pkg.example ? ` · ${t.priceNote}` : ""}` },
  ].filter((row): row is { icon: "timer" | "calendar" | "users" | "euro"; label: string; value: string } => !!row);
  const know = [
    stay ? { label: t.factStay, value: stay } : null,
    copy.excluded.length ? { label: t.excluded, value: copy.excluded.join("; ") } : null,
  ].filter((row): row is { label: string; value: string } => !!row);
  const step = (dir: number) => { if (n > 0) setSlide((i) => (i + dir + n) % n); };
  const nav = (dir: number) => { if (n > 0) setLightbox((i) => (i === null ? i : (i + dir + n) % n)); };

  useEffect(() => {
    const panel = root.current;
    if (!panel) return;
    const items = () =>
      [...panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")].filter((el) => el.offsetParent !== null);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (lightboxRef.current !== null) return;
        event.preventDefault();
        onClose();
        return;
      }
      const dir = galleryArrow(event);
      if (dir && lightboxRef.current === null && n > 1) {
        event.preventDefault();
        setSlide((i) => (i + dir + n) % n);
        return;
      }
      if (event.key !== "Tab") return;
      const list = items();
      if (!list.length) return;
      const first = list[0];
      const last = list[list.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    panel.querySelector<HTMLElement>(".nsp-close")?.focus({ preventScroll: true });
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  return createPortal(
    <>
    <button type="button" className="pk-drawer-dim" aria-label={t.close} onClick={onClose} />
    <div
      ref={root}
      className="pk-drawer"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pk-drawer-title"
      onClick={(event) => event.stopPropagation()}
    >
      <aside className="nsp" aria-label={copy.title}>
        <button type="button" className="nsp-close" onClick={onClose} aria-label={t.close}>
          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18" /><path d="m6 6 12 12" /></svg>
        </button>
        <div className={`nsp-top${n === 0 ? " is-text" : ""}`}>
          {n > 0 && (
          <div className="nsp-carousel">
            <button type="button" className="nsp-slide" onClick={() => setLightbox(slide)} aria-label={`${slide + 1} / ${n}`}>
              {images.map((src, i) => <img key={src + i} src={src} alt="Sardinia travel photo" className={i === slide ? "is-on" : ""} loading={i === 0 ? "eager" : "lazy"} decoding="async" />)}
              <StockMark src={images[slide]} />
            </button>
            {n > 1 && <>
              <button type="button" className="nsp-arrow prev" onClick={() => step(-1)} aria-label="Previous photo"><Line name="left" /></button>
              <button type="button" className="nsp-arrow next" onClick={() => step(1)} aria-label="Next photo"><Line name="right" /></button>
            </>}
            <span className="nsp-count" aria-live="polite">{slide + 1} / {n}</span>
          </div>
          )}
          <div className="nsp-intro">
            <h2 id="pk-drawer-title" className="nsp-title">{copy.title}</h2>
            <p className="nsp-cat">{theme}</p>
            <p className="nsp-summary">{copy.intro}</p>
            {spareNotes(copy.notes).length > 0 && (
              <ul className="pk-spare-notes">
                {spareNotes(copy.notes).map((note) => <li key={note}>{note}</li>)}
              </ul>
            )}
            <dl className="nsp-facts">
              {facts.map((row) => (
                <div key={row.label}>
                  <dt>{row.icon === "euro" ? <span className="pk-euro">€</span> : <Line name={row.icon} />} {row.label}</dt>
                  <dd>{row.value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
        <div className="nsp-tabs" role="tablist" aria-label={copy.title}>
          <button type="button" role="tab" className="nsp-tab" aria-selected={tab === "itinerary"} onClick={() => setTab("itinerary")}>{t.tabItinerary}</button>
          {copy.included.length > 0 && (
            <button type="button" role="tab" className="nsp-tab" aria-selected={tab === "included"} onClick={() => setTab("included")}>{t.tabIncluded}</button>
          )}
        </div>
        <div className="nsp-mid">
          <div className="nsp-tabbody" key={tab}>
            {tab === "itinerary" ? (
              <ol className="nsp-timeline">
                {packageDays(pkg, lang).map((day, i) => {
                  const bits = day.title.split(" – ");
                  const when = shortDate(bits[0], lang);
                  const mark = when ? `${t.day(i + 1)} – ${when}` : t.day(i + 1);
                  const heading = when ? bits.slice(1).join(" – ") : day.title;
                  return (
                    <li key={day.title}>
                      <span className="t">{mark}</span>
                      <span className="dot" aria-hidden="true" />
                      <div className="c">{heading ? <strong>{heading}</strong> : null}<p>{day.text}</p></div>
                    </li>
                  );
                })}
              </ol>
            ) : (
              <ul className="nsp-list">
                {copy.included.map((item) => <li key={item}><Line name="check" /> {item}</li>)}
              </ul>
            )}
          </div>
          {know.length > 0 && (
            <div className="nsp-notes">
              <h4>{t.goodTitle}</h4>
              <dl>
                {know.map((row) => (
                  <div key={row.label}>
                    <dt><Line name="pin" /> {row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
        <div className="nsp-foot">
          <a className="button-02" href={`/contact?${new URLSearchParams({ experience: pkg.slug, title: copy.title })}`}><span className="inner">{t.request}</span><span className="circle" aria-hidden="true"><span><UiArrow /></span></span></a>
          <a className="button-02 button-02--teal" href="/contact"><span className="inner">View availability</span><span className="circle" aria-hidden="true"><span><UiArrow /></span></span></a>
          <ul className="nsp-checks">
            <li><Line name="check" /> Free cancellation up to 24 hours before</li>
            <li><Line name="check" /> Confirmation within 24 hours</li>
          </ul>
        </div>
        {lightbox !== null && typeof document !== "undefined" && <Lightbox images={images} index={lightbox} onClose={() => setLightbox(null)} onNav={nav} />}
      </aside>
    </div>
    </>,
    document.body,
  );
}
