"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { PK } from "./copy";
import { THEMES, ZONES, packagePrice, spareNotes } from "./packages";
import type { SamplePackage } from "./packages";
import { useSiteLang } from "../siteLang";

const lineProps = { viewBox: "0 0 24 24", width: 16, height: 16, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
type LineName = "arrow" | "left" | "right" | "clock" | "timer" | "users" | "pin" | "calendar" | "check";
function Line({ name }: { name: LineName }) {
  const p = lineProps;
  switch (name) {
    case "arrow": return <svg {...p}><path d="M5 12h14" /><path d="m12 5 7 7-7 7" /></svg>;
    case "left": return <svg {...p}><path d="m15 18-6-6 6-6" /></svg>;
    case "right": return <svg {...p}><path d="m9 18 6-6-6-6" /></svg>;
    case "clock": return <svg {...p}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>;
    case "timer": return <svg {...p}><path d="M10 2h4" /><path d="m12 14 3-3" /><circle cx="12" cy="14" r="8" /></svg>;
    case "users": return <svg {...p}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
    case "pin": return <svg {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>;
    case "calendar": return <svg {...p}><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M16 2v4" /><path d="M8 2v4" /><path d="M3 10h18" /></svg>;
    default: return <svg {...p}><path d="M20 6 9 17l-5-5" /></svg>;
  }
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
      <button type="button" className="north-lightbox-close" onClick={onClose} aria-label="Close">×</button>
      <button type="button" className="north-lightbox-nav prev" onClick={e => { e.stopPropagation(); onNav(-1); }} aria-label="Previous image">‹</button>
      <img className="north-lightbox-img" src={images[index]} alt="" onClick={e => e.stopPropagation()} />
      <button type="button" className="north-lightbox-nav next" onClick={e => { e.stopPropagation(); onNav(1); }} aria-label="Next image">›</button>
      <div className="north-lightbox-count">{index + 1} / {images.length}</div>
    </div>,
    document.body,
  );
}

type TabId = "itinerary" | "included" | "gallery";

export function PackageDetail({ pkg }: { pkg: SamplePackage }) {
  const lang = useSiteLang();
  const t = PK[lang];
  const copy = pkg[lang];
  const images = pkg.images;
  const n = images.length;
  const [slide, setSlide] = useState(0);
  const [lightbox, setLightbox] = useState<number | null>(null);
  const theme = THEMES.find((th) => th.id === pkg.theme)?.[lang] ?? "";
  const zone = pkg.zone ? (ZONES.find((z) => z.id === pkg.zone)?.[lang] ?? "") : "";
  const contact = `/contact?package=${pkg.slug}&lang=${lang}`;
  const price = packagePrice(pkg.priceFrom);
  const group = copy.notes?.find((note) => /grupp|person|people|persone/i.test(note)) ?? "";
  const stay = copy.notes?.find((note) => /camera|room|colazione|breakfast/i.test(note)) ?? "";
  const know = [
    stay ? { icon: "pin" as const, label: t.factStay, value: stay } : null,
    copy.excluded.length ? { icon: "check" as const, label: t.excluded, value: copy.excluded.join("; ") } : null,
  ].filter((row): row is { icon: "pin" | "check"; label: string; value: string } => !!row);
  const facts = [
    { icon: "timer" as const, label: t.duration, value: t.nights(pkg.days, pkg.nights) },
    pkg.dates.length ? { icon: "calendar" as const, label: t.factDates, value: pkg.dates.map((d) => d[lang]).join(" · ") } : null,
    zone ? { icon: "pin" as const, label: t.zone, value: zone } : null,
    group ? { icon: "users" as const, label: t.factGroup, value: group } : null,
    pkg.priceFrom == null ? null : { icon: "euro" as const, label: t.factPrice, value: `${t.from} ${price} ${t.per}${pkg.example ? ` · ${t.priceNote}` : ""}` },
  ].filter((row): row is { icon: "timer" | "calendar" | "pin" | "users" | "euro"; label: string; value: string } => !!row);
  const tabs: [TabId, string][] = [
    ["itinerary", t.tabItinerary],
    copy.included.length ? ["included", t.tabIncluded] as [TabId, string] : null,
    n > 1 ? ["gallery", t.tabGallery] as [TabId, string] : null,
  ].filter((tab): tab is [TabId, string] => !!tab);
  const [tab, setTab] = useState<TabId>("itinerary");
  const step = (dir: number) => { if (n > 0) setSlide((i) => (i + dir + n) % n); };
  const nav = (dir: number) => { if (n > 0) setLightbox((i) => (i === null ? i : (i + dir + n) % n)); };

  return (
    <div className="pk-detail pk-nsp-page">
      <p className="pk-nsp-back"><a href="/pacchetti">{t.nav}</a></p>
      <aside className="nsp" aria-label={copy.title}>
        <div className={`nsp-top${n === 0 ? " is-text" : ""}`}>
          {n > 0 && (
          <div className="nsp-carousel">
            <button type="button" className="nsp-slide" onClick={() => setLightbox(slide)} aria-label={`${slide + 1} / ${n}`}>
              {images.map((src, i) => <img key={src + i} src={src} alt="" className={i === slide ? "is-on" : ""} loading={i === 0 ? "eager" : "lazy"} decoding="async" />)}
            </button>
            {n > 1 && <>
              <button type="button" className="nsp-arrow prev" onClick={() => step(-1)} aria-label="Previous photo"><Line name="left" /></button>
              <button type="button" className="nsp-arrow next" onClick={() => step(1)} aria-label="Next photo"><Line name="right" /></button>
            </>}
            <span className="nsp-count" aria-live="polite">{slide + 1} / {n}</span>
          </div>
          )}
          <div className="nsp-intro">
            <h1 className="nsp-title">{copy.title}</h1>
            <p className="nsp-cat">{theme}{pkg.example ? ` · ${t.example}` : ""}</p>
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
          {tabs.map(([id, label]) => <button key={id} type="button" role="tab" aria-selected={tab === id} className="nsp-tab" onClick={() => setTab(id)}>{label}</button>)}
        </div>
        <div className="nsp-mid">
          <div className="nsp-tabbody" key={tab}>
            {tab === "itinerary" && (
              <ol className="nsp-timeline">
                {copy.days.map((day, i) => {
                  const bits = day.title.split(" – ");
                  const dated = /^\d/.test(bits[0]);
                  const mark = dated ? `${t.day(i + 1)} · ${bits[0]}` : t.day(i + 1);
                  const heading = dated && bits.length > 1 ? bits.slice(1).join(" – ") : day.title;
                  return (
                    <li key={day.title}>
                      <span className="t">{mark}</span>
                      <span className="dot" aria-hidden="true" />
                      <div className="c"><strong>{heading}</strong><p>{day.text}</p></div>
                    </li>
                  );
                })}
              </ol>
            )}
            {tab === "included" && (
              <ul className="nsp-list">
                {copy.included.map((item) => <li key={item}><Line name="check" /> {item}</li>)}
              </ul>
            )}
            {tab === "gallery" && (
              <div className="nsp-gallery">
                {images.map((src, i) => <button type="button" key={src + i} onClick={() => setLightbox(i)} aria-label={`${i + 1} / ${n}`}><img src={src} alt="" loading="lazy" /></button>)}
              </div>
            )}
          </div>
          {know.length > 0 && (
            <div className="nsp-notes">
              <h4>{t.goodTitle}</h4>
              <dl>
                {know.map((row) => (
                  <div key={row.label}>
                    <dt><Line name={row.icon === "check" ? "check" : "pin"} /> {row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          )}
        </div>
        <div className="nsp-foot">
          <a className="nsp-reserve" href={contact}>{t.request} <Line name="arrow" /></a>
        </div>
        {lightbox !== null && typeof document !== "undefined" && <Lightbox images={images} index={lightbox} onClose={() => setLightbox(null)} onNav={nav} />}
      </aside>
    </div>
  );
}
