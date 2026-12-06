"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PK } from "./copy";
import { THEMES, ZONES, packagePrice } from "./packages";
import type { SamplePackage } from "./packages";

const svg = { viewBox: "0 0 24 24", width: 16, height: 16, fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };

function Icon({ name }: { name: "timer" | "calendar" | "users" | "pin" | "check" | "euro" }) {
  if (name === "euro") return <span className="pk-euro">€</span>;
  return (
    <svg {...svg}>
      {name === "timer" && <><path d="M10 2h4" /><path d="m12 14 3-3" /><circle cx="12" cy="14" r="8" /></>}
      {name === "calendar" && <><rect width="18" height="18" x="3" y="4" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></>}
      {name === "users" && <><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /></>}
      {name === "pin" && <><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></>}
      {name === "check" && <path d="M20 6 9 17l-5-5" />}
    </svg>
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
  const root = useRef<HTMLDivElement>(null);
  const days = useRef<HTMLOListElement>(null);
  const [overflows, setOverflows] = useState(false);
  const [tab, setTab] = useState<"itinerary" | "included">("itinerary");
  const theme = THEMES.find((th) => th.id === pkg.theme)?.[lang] ?? "";
  const zone = pkg.zone ? (ZONES.find((z) => z.id === pkg.zone)?.[lang] ?? "") : "";
  const price = packagePrice(pkg.priceFrom);
  const group = copy.notes?.find((note) => /grupp|person|people|persone/i.test(note)) ?? "";
  const stay = copy.notes?.find((note) => /camera|room|colazione|breakfast/i.test(note)) ?? "";
  const facts = [
    { icon: "timer" as const, label: t.duration, value: t.nights(pkg.days, pkg.nights) },
    pkg.dates.length ? { icon: "calendar" as const, label: t.factDates, value: pkg.dates.map((d) => d[lang]).join(" · ") } : null,
    group ? { icon: "users" as const, label: t.factGroup, value: group } : null,
    { icon: "euro" as const, label: t.factPrice, value: pkg.priceFrom == null ? `${price} · ${t.per}` : `${t.from} ${price} ${t.per}${pkg.example ? ` · ${t.priceNote}` : ""}` },
  ].filter((row): row is { icon: "timer" | "calendar" | "users" | "euro"; label: string; value: string } => !!row);
  const know = [
    stay ? { icon: "pin" as const, label: t.factStay, value: stay } : null,
    copy.excluded.length ? { icon: "check" as const, label: t.excluded, value: copy.excluded.join("; ") } : null,
  ].filter((row): row is { icon: "pin" | "check"; label: string; value: string } => !!row);
  const photo = pkg.images.find((src) => src && !/placeholder/i.test(src)) ?? pkg.images[0];

  useEffect(() => {
    const el = days.current;
    if (!el) return;
    const measure = () => setOverflows(el.scrollHeight > el.clientHeight + 4);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(el);
    return () => ro.disconnect();
  }, [pkg.slug, tab]);

  useEffect(() => {
    const panel = root.current;
    if (!panel) return;
    const items = () =>
      [...panel.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")].filter((el) => el.offsetParent !== null);
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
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
    panel.querySelector<HTMLElement>(".pk-drawer-close")?.focus({ preventScroll: true });
    return () => document.removeEventListener("keydown", onKey);
  }, [onClose]);

  const heading = zone ? `${zone} | ${copy.title}` : copy.title;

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
      <header className="pk-drawer-top">
        <span>{t.nav}</span>
        <p id="pk-drawer-title">{heading}</p>
        <button type="button" className="pk-drawer-close" onClick={onClose}>
          {t.close} <span aria-hidden="true">×</span>
        </button>
      </header>
      <div className="pk-drawer-body">
        <div className="pk-drawer-lead">
          <img src={photo} alt="" />
          <div>
            <h2>{copy.title}</h2>
            <p className="pk-drawer-cat">{theme}{pkg.example ? ` · ${t.example}` : ""}</p>
            <p className="pk-drawer-intro">{copy.intro}</p>
          </div>
        </div>
        <dl className="pk-drawer-facts">
          {facts.map((row) => (
            <div key={row.label}>
              <dt><Icon name={row.icon} /> {row.label}</dt>
              <dd>{row.value}</dd>
            </div>
          ))}
        </dl>
        <div className="nsp-tabs" role="tablist">
          <button type="button" role="tab" className="nsp-tab" aria-selected={tab === "itinerary"} onClick={() => setTab("itinerary")}>{t.tabItinerary}</button>
          {copy.included.length > 0 && (
            <button type="button" role="tab" className="nsp-tab" aria-selected={tab === "included"} onClick={() => setTab("included")}>{t.tabIncluded}</button>
          )}
        </div>
        <div className="pk-drawer-mid">
          <div>
            {tab === "itinerary" ? (
              <ol className="nsp-timeline pk-drawer-days" ref={days}>
                {copy.days.map((day, i) => {
                  const bits = day.title.split(" – ");
                  const dated = /^\d/.test(bits[0]);
                  const mark = dated ? `${t.day(i + 1)} · ${bits[0]}` : t.day(i + 1);
                  const title = dated && bits.length > 1 ? bits.slice(1).join(" – ") : day.title;
                  return (
                    <li key={day.title}>
                      <span className="t">{mark}</span>
                      <span className="dot" aria-hidden="true" />
                      <div className="c"><strong>{title}</strong><p>{day.text}</p></div>
                    </li>
                  );
                })}
              </ol>
            ) : (
              <ul className="nsp-list">
                {copy.included.map((item) => <li key={item}><Icon name="check" /> {item}</li>)}
              </ul>
            )}
            {tab === "itinerary" && overflows ? <p className="pk-drawer-scroll">{t.scroll}</p> : null}
          </div>
          {know.length > 0 && (
            <aside className="nsp-notes">
              <h4>{t.goodTitle}</h4>
              <dl>
                {know.map((row) => (
                  <div key={row.label}>
                    <dt><Icon name={row.icon} /> {row.label}</dt>
                    <dd>{row.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>
          )}
        </div>
      </div>
      <footer className="pk-drawer-foot">
        <a className="nsp-reserve" href={`/contact?package=${pkg.slug}&lang=${lang}`}>{t.request}</a>
        <a className="pk-drawer-full" href={`/pacchetti/${pkg.slug}`}>{t.fullPage}</a>
      </footer>
    </div>
    </>,
    document.body,
  );
}
