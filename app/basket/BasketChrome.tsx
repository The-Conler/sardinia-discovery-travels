"use client";

import { UiArrow, UiCross } from "../UiGlyph";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { useSiteLang } from "../siteLang";
import { experienceStock } from "../stock/slots";
import { EXPERIENCES_HREF, basketCopy } from "./copy";
import { experienceById } from "./lookup";
import { BASKET_CHANGE, BASKET_OPEN, clearBasket, openBasketDrawer, removeFromBasket, useBasket, type BasketChange, type BasketLine } from "./store";
import { openBasketReviewPopup, openPlanTripPopup } from "../availability/open";
import "./basket.css";

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function BasketIcon() {
  return (
    <svg className="xb-fab-icon" viewBox="0 0 24 24" width="27" height="27" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M8.2 9.6a3.8 3.8 0 0 1 7.6 0" />
      <path d="M4.5 9.6h15L18.2 19a1.6 1.6 0 0 1-1.6 1.4H7.4A1.6 1.6 0 0 1 5.8 19L4.5 9.6Z" />
      <path d="M5.6 13.2h12.8" />
      <path d="M6.4 16.5h11.2" />
      <path d="M9 9.6 8.3 20.2" />
      <path d="M12 9.6v10.6" />
      <path d="M15 9.6l.7 10.6" />
    </svg>
  );
}

function LayersIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m12 3 9 5-9 5-9-5 9-5Z" />
      <path d="m3 12 9 5 9-5" />
      <path d="m3 16 9 5 9-5" />
    </svg>
  );
}

function CalendarIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3.5" y="5" width="17" height="15" rx="2" />
      <path d="M8 3.5v3M16 3.5v3M3.5 10h17" />
    </svg>
  );
}

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s6.5-5.4 6.5-10.2A6.5 6.5 0 0 0 5.5 10.8C5.5 15.6 12 21 12 21Z" />
      <circle cx="12" cy="10.6" r="2.1" />
    </svg>
  );
}

function showDate(iso: string, lang: "en" | "it") {
  const [y, m, d] = iso.split("-").map(Number);
  if (!y || !m || !d) return iso;
  return new Date(Date.UTC(y, m - 1, d)).toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "short", timeZone: "UTC" });
}

function showPeriod(period: string, lang: "en" | "it") {
  return period.split(",").map((part) => part.trim()).filter(Boolean).map((key) => {
    const [y, m] = key.split("-").map(Number);
    if (!y || !m) return key;
    return new Date(Date.UTC(y, m - 1, 1)).toLocaleDateString(lang === "it" ? "it-IT" : "en-GB", { month: "short", year: "numeric", timeZone: "UTC" });
  }).join(", ");
}

export function tripSummary(lines: BasketLine[], lang: "en" | "it") {
  const dates = lines.map((line) => line.date).filter(Boolean).sort();
  const periods = [...new Set(lines.map((line) => line.period).filter(Boolean))];
  const areas = [...new Set(lines.map((line) => experienceById(line.id, lang)?.location).filter(Boolean))];
  const dateRange = dates.length
    ? (dates[0] === dates[dates.length - 1] ? showDate(dates[0], lang) : `${showDate(dates[0], lang)} – ${showDate(dates[dates.length - 1], lang)}`)
    : periods.map((period) => showPeriod(period, lang)).join(", ");
  return { count: lines.length, dateRange, areas };
}

export function BasketChrome() {
  const path = usePathname() || "";
  const hidden = path.includes("experience-basket");
  const lang = useSiteLang();
  const t = basketCopy(lang);
  const lines = useBasket();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const [toast, setToast] = useState<{ text: string; view: boolean } | null>(null);
  const [toastLeaving, setToastLeaving] = useState(false);
  const [pop, setPop] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);
  const prevCount = useRef(0);
  const toastTimer = useRef<number | undefined>(undefined);

  useEffect(() => setReady(true), []);

  useEffect(() => {
    const onOpen = () => setOpen(true);
    const onChange = (event: Event) => {
      const detail = (event as CustomEvent<BasketChange>).detail;
      if (!detail || detail.cleared) return;
      setToastLeaving(false);
      setToast({ text: detail.added ? t.addedToast : t.removedToast, view: detail.added });
      window.clearTimeout(toastTimer.current);
      toastTimer.current = window.setTimeout(() => {
        setToastLeaving(true);
        toastTimer.current = window.setTimeout(() => {
          setToast(null);
          setToastLeaving(false);
        }, 280);
      }, 3700);
    };
    window.addEventListener(BASKET_OPEN, onOpen);
    window.addEventListener(BASKET_CHANGE, onChange);
    return () => {
      window.removeEventListener(BASKET_OPEN, onOpen);
      window.removeEventListener(BASKET_CHANGE, onChange);
      window.clearTimeout(toastTimer.current);
    };
  }, [t.addedToast, t.removedToast]);

  useEffect(() => {
    if (!ready) return;
    if (prevCount.current !== lines.length) {
      setPop(true);
      const timer = window.setTimeout(() => setPop(false), 420);
      prevCount.current = lines.length;
      return () => window.clearTimeout(timer);
    }
  }, [lines.length, ready]);

  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const prev = root.style.overflow;
    root.style.overflow = "hidden";
    const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { paused: (v: boolean) => void } | undefined } }).ScrollSmoother?.get?.();
    smoother?.paused(true);
    const node = panelRef.current;
    node?.querySelector<HTMLElement>("[data-xb-close]")?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") { setOpen(false); return; }
      if (e.key !== "Tab" || !node) return;
      const items = [...node.querySelectorAll<HTMLElement>("a,button,input,select,textarea")].filter((el) => !el.hasAttribute("disabled"));
      if (!items.length) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
      else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      root.style.overflow = prev;
      smoother?.paused(false);
      window.removeEventListener("keydown", onKey);
      fabRef.current?.focus();
    };
  }, [open]);

  if (!ready || hidden) return null;

  const close = () => setOpen(false);
  const summary = tripSummary(lines, lang === "it" ? "it" : "en");
  const showFab = lines.length > 0 && !open;

  return createPortal(
    <>
      {!open && (showFab || toast) && (
        <div className="xb-dock">
          {toast && (
            <div className={`xb-toast${toastLeaving ? " is-leaving" : ""}`} role="status" aria-live="polite">
              {toast.view ? (
                <svg className="xb-toast-check" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d="M20 6 9 17l-5-5" />
                </svg>
              ) : null}
              <span>{toast.text}</span>
              {toast.view ? <button type="button" onClick={() => { setToast(null); setToastLeaving(false); openBasketDrawer(); }}>{t.viewTrip}</button> : null}
            </div>
          )}
          {showFab && (
            <button ref={fabRef} type="button" className={`xb-fab${pop ? " is-pop" : ""}`} aria-label={t.open} onClick={() => setOpen(true)}>
              <BasketIcon />
              {lines.length > 0 && <span className="xb-fab-count">{lines.length}</span>}
            </button>
          )}
        </div>
      )}
      {open && (
        <>
          <button type="button" className="xb-dim" aria-label={t.close} onClick={close} />
          <aside ref={panelRef} className="xb-drawer" role="dialog" aria-modal="true" aria-label={t.title}>
            <span className="xb-sheet-handle" aria-hidden="true" />
            <header className="xb-drawer-head">
              <span className="xb-drawer-mark" aria-hidden="true"><BagIcon /></span>
              <div className="xb-head-desk">
                <h2>{t.drawerTitle}</h2>
                {lines.length > 0 ? <span className="xb-count-pill">{t.count(lines.length)}</span> : null}
              </div>
              <div className="xb-head-phone">
                <h2>{t.title}</h2>
                {lines.length > 0 ? <p>{t.selectedCount(lines.length)}</p> : null}
              </div>
              <button type="button" className="xb-close" data-xb-close aria-label={t.close} onClick={close}><UiCross /></button>
            </header>
            {lines.length > 0 && (
              <div className="xb-summary xb-desk-only" aria-label={t.summary}>
                <span><LayersIcon />{t.count(summary.count)}</span>
                <span><CalendarIcon />{(summary.dateRange || t.flexible).replace(" – ", " - ")}</span>
                <span><PinIcon />{t.locations(summary.areas.length)}</span>
              </div>
            )}
            {lines.length > 0 && (
              <p className="xb-areas-phone"><PinIcon />{t.areaCount(summary.areas.length)}</p>
            )}
            <div className="xb-drawer-list">
              {lines.length === 0 && (
                <div className="xb-empty">
                  <p>{t.emptyTitle}</p>
                  <p>{t.emptyText}</p>
                  <a className="xb-primary" href={EXPERIENCES_HREF} onClick={close}>{t.explore}</a>
                </div>
              )}
              {lines.length > 0 && (
                <div className="xb-list-head xb-desk-only">
                  <h3>{t.selectedList}</h3>
                  <button type="button" className="xb-text" onClick={() => clearBasket()}>{t.clearAll}</button>
                </div>
              )}
              {lines.map((line) => {
                const item = experienceById(line.id, lang);
                const src = item ? (item.image || experienceStock(item.title)) : "";
                return (
                  <article key={line.id} className="xb-row">
                    {src ? <img src={src} alt="" /> : <span className="xb-row-ph" />}
                    <div className="xb-row-desk">
                      {item?.category ? <span className="xb-row-cat">{item.category}</span> : null}
                      <strong>{item?.title || t.unavailable}</strong>
                      {item?.location ? (
                        <span className="xb-row-loc">
                          <svg viewBox="0 0 24 24" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 21s6.5-5.4 6.5-10.2A6.5 6.5 0 0 0 5.5 10.8C5.5 15.6 12 21 12 21Z" /><circle cx="12" cy="10.6" r="2.1" /></svg>
                          {item.location}
                        </span>
                      ) : null}
                    </div>
                    <div className="xb-row-phone">
                      <strong>{item?.title || t.unavailable}</strong>
                      {item ? <span>{[item.category, item.location].filter(Boolean).join(" · ")}</span> : null}
                    </div>
                    <button type="button" aria-label={`${t.remove} ${item?.title || ""}`} onClick={() => removeFromBasket(line.id)}>
                      <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true"><path d="M3 6h18" /><path d="M8 6V4h8v2" /><path d="M19 6l-1 14H6L5 6" /></svg>
                    </button>
                  </article>
                );
              })}
            </div>
            {lines.length > 0 && (
              <footer className="xb-drawer-foot">
                <div className="xb-foot-phone">
                  <strong>{t.freeLead}</strong>
                  <span>{t.freeSub}</span>
                </div>
                <button type="button" className="xb-primary xb-desk-only" onClick={() => { close(); openBasketReviewPopup(); }}>{t.review} <UiArrow /></button>
                <button type="button" className="xb-primary xb-phone-only" onClick={() => { close(); openBasketReviewPopup(); }}>{t.checkout} <UiArrow /></button>
                <button type="button" className="xb-secondary" onClick={() => { close(); openPlanTripPopup(true); }}>{t.continuePlan}</button>
                <p className="xb-desk-only">{t.note}</p>
              </footer>
            )}
          </aside>
        </>
      )}
    </>,
    document.body,
  );
}
