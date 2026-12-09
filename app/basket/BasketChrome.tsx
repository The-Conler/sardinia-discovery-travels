"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { usePathname } from "next/navigation";
import { useSiteLang } from "../siteLang";
import { experienceStock } from "../stock/slots";
import { EXPERIENCES_HREF, basketCopy } from "./copy";
import { experienceById } from "./lookup";
import { removeFromBasket, useBasket } from "./store";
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

export function BasketChrome() {
  const path = usePathname() || "";
  const hidden = path.includes("plan-your-trip") || path.includes("experience-basket");
  const lang = useSiteLang();
  const t = basketCopy(lang);
  const lines = useBasket();
  const [open, setOpen] = useState(false);
  const [ready, setReady] = useState(false);
  const panelRef = useRef<HTMLElement>(null);
  const fabRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setReady(true), []);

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

  if (!ready || hidden || (!open && lines.length === 0)) return null;

  const close = () => setOpen(false);

  return createPortal(
    <>
      {(lines.length > 0 || open) && (
        <button ref={fabRef} type="button" className="xb-fab" aria-label={t.open} onClick={() => setOpen(true)}>
          <BasketIcon />
          {lines.length > 0 && <span className="xb-fab-count">{lines.length}</span>}
        </button>
      )}
      {open && (
        <>
          <button type="button" className="xb-dim" aria-label={t.close} onClick={close} />
          <aside ref={panelRef} className="xb-drawer" role="dialog" aria-modal="true" aria-label={t.title}>
            <header className="xb-drawer-head">
              <span className="xb-drawer-mark" aria-hidden="true"><BagIcon /></span>
              <div>
                <h2>{t.title}</h2>
                {lines.length > 0 && <p>{t.count(lines.length)}</p>}
              </div>
              <button type="button" className="xb-close" data-xb-close aria-label={t.close} onClick={close}>×</button>
            </header>
            <div className="xb-drawer-list">
              {lines.length === 0 && (
                <div className="xb-empty">
                  <p>{t.emptyTitle}</p>
                  <p>{t.emptyText}</p>
                  <a className="xb-primary" href={EXPERIENCES_HREF} onClick={close}>{t.explore}</a>
                </div>
              )}
              {lines.map((line) => {
                const item = experienceById(line.id, lang);
                const src = item ? (item.image || experienceStock(item.title)) : "";
                return (
                  <article key={line.id} className="xb-row">
                    {src ? <img src={src} alt="" /> : <span className="xb-row-ph" />}
                    <div>
                      <strong>{item?.title || t.unavailable}</strong>
                      {item && <span>{[item.category, item.location].filter(Boolean).join(" · ")}</span>}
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
                <p>{t.note}</p>
                <div>
                  <button type="button" className="xb-text" onClick={close}>{t.browse}</button>
                  <a className="xb-primary" href="/experience-basket">{t.checkout} →</a>
                </div>
              </footer>
            )}
          </aside>
        </>
      )}
    </>,
    document.body,
  );
}
