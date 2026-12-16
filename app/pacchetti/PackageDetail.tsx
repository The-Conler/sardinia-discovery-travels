"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { galleryArrow, modalGalleryOpen } from "../galleryKey";
import { PK } from "./copy";
import { HERO_FOCUS, spareNotes } from "./packages";
import type { SamplePackage } from "./packages";
import { useSiteLang } from "../siteLang";
import { HikeViz, parseDayHike, splitAtDistanceLine } from "./hikeViz";
import { StockLabel } from "../stock/StockLabel";
import { isStockPhoto, packageStock } from "../stock/slots";
import { LifeRow } from "../LifeRow";

const svg = { viewBox: "0 0 24 24", width: 18, height: 18, fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

function Icon({ name }: { name: "back" | "calendar" | "moon" | "clock" | "people" | "arrow" | "bookmark" | "chevron" }) {
  if (name === "back") return <svg {...svg}><path d="M19 12H5" /><path d="m12 19-7-7 7-7" /></svg>;
  if (name === "calendar") return <svg {...svg}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>;
  if (name === "moon") return <svg {...svg}><path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z" /></svg>;
  if (name === "clock") return <svg {...svg}><circle cx="12" cy="12" r="9" /><path d="M12 7v6l4 2" /></svg>;
  if (name === "people") return <svg {...svg}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
  if (name === "bookmark") return <svg {...svg}><path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>;
  if (name === "chevron") return <svg {...svg} width={16} height={16}><path d="m9 18 6-6-6-6" /></svg>;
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

function groupNote(notes: string[] | undefined) {
  return notes?.find((note) => /grupp|person|people|persone/i.test(note)) ?? "";
}

function splitItem(text: string) {
  const parts = text.split(/\s+[–—]\s+/);
  if (parts.length > 1) return { title: parts[0], line: parts.slice(1).join(" – ") };
  return { title: text, line: "" };
}

function RowIcon({ kind }: { kind: "check" | "info" }) {
  const common = { viewBox: "0 0 24 24", width: 22, height: 22, fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (kind === "info") return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 11v6" /><path d="M12 8h.01" /></svg>;
  return <svg {...common}><path d="M20 6 9 17l-5-5" /></svg>;
}

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function scrollToItinerary() {
  const el = document.getElementById("pkd-itinerary");
  if (!el) return;
  const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo: (target: Element, smooth: boolean, pos: string) => void } | undefined } }).ScrollSmoother?.get?.();
  if (smoother) smoother.scrollTo(el, true, "top 120px");
  else window.scrollTo({ top: window.scrollY + el.getBoundingClientRect().top - 120, behavior: "smooth" });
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
  const facts = [
    dates.length ? { icon: "calendar" as const, text: dates.join(" · ") } : null,
    { icon: "clock" as const, text: t.nights(pkg.days, pkg.nights) },
    group ? { icon: "people" as const, text: group } : null,
  ].filter((row): row is { icon: "calendar" | "clock" | "people"; text: string } => !!row);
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
  const people = group.match(/(\d+)\s*(persone|people|persons|person)/i);
  if (people) params.set("people", people[1]);
  const requestHref = `/plan-your-trip?${params.toString()}`;
  const [tab, setTab] = useState<"itinerary" | "included" | "info">("itinerary");
  const [openDays, setOpenDays] = useState<number[]>([]);
  const [profileDay, setProfileDay] = useState<number | null>(null);
  const [saved, setSaved] = useState(false);
  const [slide, setSlide] = useState(0);
  const [glance, setGlance] = useState(0);
  const hikes = copy.days.map((day) => parseDayHike(day.text));
  const activeHike = profileDay != null && openDays.includes(profileDay) ? hikes[profileDay] ?? null : null;
  const anyHike = hikes.some(Boolean);

  const toggleDay = (index: number) => {
    setOpenDays((curr) => {
      const closing = curr.includes(index);
      const next = closing ? curr.filter((item) => item !== index) : [...curr, index];
      setProfileDay((current) => {
        if (!closing) return index;
        if (current !== index) return current;
        for (let i = next.length - 1; i >= 0; i -= 1) {
          if (hikes[next[i]]) return next[i];
        }
        return next.length ? next[next.length - 1] : null;
      });
      return next;
    });
  };

  useEffect(() => {
    try { setSaved(window.localStorage.getItem(`sdt-pkg-${pkg.slug}`) === "1"); } catch { /* ignore */ }
    setSlide(0);
    setGlance(0);
  }, [pkg.slug]);

  const tabSlot = useRef<HTMLDivElement>(null);
  const [tabFixed, setTabFixed] = useState<{ top: number; left: number; width: number; height: number } | null>(null);
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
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

  const toggleSave = () => {
    const next = !saved;
    setSaved(next);
    try {
      if (next) window.localStorage.setItem(`sdt-pkg-${pkg.slug}`, "1");
      else window.localStorage.removeItem(`sdt-pkg-${pkg.slug}`);
    } catch { /* ignore */ }
  };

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
          <p className="pkd-crumb">
            <a href="/pacchetti">{t.nav}</a>
            <span aria-hidden="true">›</span>
            <span className="is-current">{copy.title}</span>
          </p>
          {slides.length > 0 ? (
            <button type="button" className="pkd-counter" onClick={() => setSlide((current) => (current + 1) % slides.length)} aria-label={t.nextPhoto}>
              <span>{pad((slide % slides.length) + 1)}</span>
              <span className="pkd-counter-sep" aria-hidden="true">—</span>
              <span>{pad(slides.length)}</span>
            </button>
          ) : null}
          <div className="pkd-open-copy">
            <h1>{copy.title}</h1>
            <p className="pkd-lead">{copy.intro}</p>
            {facts.length > 0 ? (
              <ul className="pkd-facts">
                {facts.map((fact) => (
                  <li key={fact.icon}><Icon name={fact.icon} /><span>{fact.text}</span></li>
                ))}
              </ul>
            ) : null}
            <div className="pkd-actions">
              <a className="button-02" href={requestHref}>
                <span className="inner">{t.request}</span>
                <span className="circle" aria-hidden="true"><span>→</span></span>
              </a>
              <button type="button" className={`btn-round${saved ? " is-on" : ""}`} aria-pressed={saved} aria-label={lang === "it" ? "Salva questo viaggio" : "Save this trip"} onClick={toggleSave}>
                <Icon name="bookmark" />
              </button>
            </div>
          </div>
          <div className="pkd-glance">
            <div className="pkd-glance-head">
              <h2>{t.glance}</h2>
              <button type="button" className="pkd-glance-jump" onClick={() => { setTab("itinerary"); requestAnimationFrame(scrollToItinerary); }}>
                {t.viewItinerary} <span aria-hidden="true">→</span>
              </button>
            </div>
            <div className="pkd-glance-days" role="list">
              {copy.days.map((day, index) => {
                const parts = splitDay(day.title);
                const thumb = DAY_PHOTOS[index % DAY_PHOTOS.length];
                return (
                  <button key={`${day.title}-${index}`} type="button" role="listitem" className={`pkd-glance-day${glance === index ? " is-on" : ""}`} aria-pressed={glance === index} onClick={() => setGlance(index)}>
                    <span className="pkd-glance-kicker">{t.day(index + 1)}</span>
                    {parts.date ? <span className="pkd-glance-date">{parts.date}</span> : null}
                    {thumb ? (
                      <span className="pkd-glance-shot">
                        <img src={thumb} alt="" />
                        {isStockPhoto(thumb) ? <StockLabel /> : null}
                      </span>
                    ) : null}
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {highlights.length > 0 && (
        <section className="pkd-highlights" aria-label={lang === "it" ? "In evidenza" : "Highlights"}>
          <h2>{lang === "it" ? "In evidenza" : "Highlights"}</h2>
          <ul>
            {highlights.map((item) => <li key={item}>{item}</li>)}
          </ul>
        </section>
      )}

      <div ref={tabSlot} className="pkd-tabslot" style={tabFixed ? { height: tabFixed.height } : undefined}>
        {tabFixed ? null : (
          <div className="pkd-tabbar" id="pkd-itinerary">
            <div className="pkd-tablist" role="tablist" aria-label={copy.title}>
              {([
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

      {tab === "itinerary" && (
        <div className={`pkd-split${anyHike ? "" : " is-full"}`}>
          <ol className="pkd-days">
            {copy.days.map((day, index) => {
              const parts = splitDay(day.title);
              const on = openDays.includes(index);
              const hike = hikes[index];
              const chunks = hike ? splitAtDistanceLine(day.text) : null;
              return (
                <li key={`${day.title}-${index}`} className={`acc${on ? " is-open" : ""}`}>
                  <div className="pkd-daymark">
                    <span>{t.day(index + 1)}</span>
                    {parts.date ? <small>{parts.date}</small> : null}
                  </div>
                  <span className="pkd-dot" aria-hidden="true" />
                  <div className="pkd-daycopy">
                    {parts.heading ? <strong>{parts.heading}</strong> : null}
                    <p className="pkd-daypreview acc-preview">{chunks ? chunks.lead : day.text}</p>
                  </div>
                  <button type="button" className="pkd-dayopen acc-hit" aria-expanded={on} aria-label={parts.heading || parts.date || t.day(index + 1)} onClick={() => toggleDay(index)}>
                    <span className="acc-icon is-chev"><Icon name="chevron" /></span>
                  </button>
                  <div className="acc-a pkd-dayanswer">
                    <div className="acc-in">
                      <div className="acc-body">
                        {chunks ? <p className="pkd-dayrest">{chunks.lead}</p> : null}
                        {hike ? (
                          <div className="pkd-elev pkd-elev--in">
                            <HikeViz profile={hike} lang={lang} uid={`day-${index}`} />
                          </div>
                        ) : null}
                        {(chunks ? chunks.rest : day.text) ? <p className="pkd-dayrest">{chunks ? chunks.rest : day.text}</p> : null}
                      </div>
                    </div>
                  </div>
                </li>
              );
            })}
          </ol>
          {anyHike ? (
            <aside className="pkd-elev-side" aria-label={lang === "it" ? "Profilo altimetrico" : "Elevation profile"}>
              {activeHike ? <HikeViz profile={activeHike} lang={lang} uid="side" /> : null}
            </aside>
          ) : null}
        </div>
      )}

      {tab === "included" && (
        <ul className="pkd-rows is-two">
          {copy.included.map((item) => {
            const row = splitItem(item);
            return (
              <li key={item} className="life-row">
                <LifeRow icon={<RowIcon kind="check" />} title={row.title} line={row.line} />
              </li>
            );
          })}
        </ul>
      )}

      {tab === "info" && (
        <ul className="pkd-rows">
          {info.map((item) => {
            const row = splitItem(item);
            return (
              <li key={item} className="life-row">
                <LifeRow icon={<RowIcon kind="info" />} title={row.title} line={row.line} />
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
