"use client";

import { UiCheck, UiChevronLeft, UiChevronRight } from "../UiGlyph";

import { useState, type ReactNode } from "react";
import type { Lng } from "./options";
import { StockLabel } from "../stock/StockLabel";

export function Split({ main, side }: { main: ReactNode; side: ReactNode }) {
  return (
    <div className="py-split">
      <div className="py-main">{main}</div>
      <aside className="py-side">{side}</aside>
    </div>
  );
}

export function Summary({ kicker, title, rows, note, hero, heroLabel, className }: {
  kicker: string;
  title: string;
  rows: { label: string; value: string; icon?: ReactNode }[];
  note?: string;
  hero?: string;
  heroLabel?: string;
  className?: string;
}) {
  return (
    <div className={`py-sum${className ? ` ${className}` : ""}`}>
      <p className="py-sum-kicker">{kicker}</p>
      <h2 className="py-sum-title">{title}</h2>
      {hero ? <p className="py-sum-hero">{hero}{heroLabel ? <span>{heroLabel}</span> : null}</p> : null}
      <ul>
        {rows.map((row) => (
          <li key={row.label}>
            {row.icon ? <span className="py-sum-ico" aria-hidden="true">{row.icon}</span> : null}
            <span>{row.label}</span>
            <strong>{row.value}</strong>
          </li>
        ))}
      </ul>
      {note ? <p className="py-sum-note"><i aria-hidden="true">i</i><span>{note}</span></p> : null}
    </div>
  );
}

export function GroupLabel({ children }: { children: ReactNode }) {
  return <p className="py-group">{children}</p>;
}

export function ChoiceCard({ title, text, code, selected, disabled, onClick, multi = false, icon }: {
  title: string;
  text?: string;
  code?: string;
  selected: boolean;
  disabled?: boolean;
  onClick: () => void;
  multi?: boolean;
  icon?: ReactNode;
}) {
  return (
    <button
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      disabled={disabled}
      className={`py-card${selected ? " is-on" : ""}${text ? "" : " is-compact"}${icon ? " has-icon" : ""}`}
      onClick={onClick}
    >
      {icon ? <span className="py-card-icon" aria-hidden="true">{icon}</span> : null}
      <span className="py-mark" aria-hidden="true">{selected ? <UiCheck /> : null}</span>
      <span className="py-card-title">{title}</span>
      {code ? <span className="py-card-code">{code}</span> : null}
      {text ? <span className="py-card-text">{text}</span> : null}
    </button>
  );
}

/** Touch scrolls move the page under the finger, so the synthetic click lands on the parent. Select on pointerup for touch, and ignore the follow-up click. */
let chipTouchAt = 0;

export function Chip({ selected, multi = false, onClick, children }: {
  selected: boolean;
  multi?: boolean;
  onClick: () => void;
  children: ReactNode;
}) {
  return (
    <button
      type="button"
      role={multi ? "checkbox" : "radio"}
      aria-checked={selected}
      className={`py-chip${selected ? " is-on" : ""}`}
      onPointerUp={(event) => {
        if (event.pointerType === "mouse") return;
        chipTouchAt = performance.now();
        onClick();
      }}
      onClick={() => {
        if (performance.now() - chipTouchAt < 700) return;
        onClick();
      }}
    >
      {children}
    </button>
  );
}

export function PhotoCard({ title, text, image, stock, selected, active = false, onClick, icon, className }: {
  title: string;
  text?: string;
  image?: string;
  stock?: boolean;
  selected: boolean;
  active?: boolean;
  onClick: () => void;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <button type="button" role="checkbox" aria-checked={selected} className={`py-photo${selected ? " is-on" : ""}${active ? " is-active" : ""}${className ? ` ${className}` : ""}`} onClick={onClick}>
      {image ? <img src={image} alt="Selected Sardinia experience" /> : <span className="py-photo-empty" />}
      {stock && image ? <StockLabel /> : null}
      <span className="py-photo-shade" aria-hidden="true" />
      <span className="py-photo-title">{icon ? <span className="py-photo-ico" aria-hidden="true">{icon}</span> : null}{title}{text ? <small>{text}</small> : null}</span>
      <span className="py-mark" aria-hidden="true">{selected ? <UiCheck /> : null}</span>
    </button>
  );
}

export function Counter({ label, hint, value, min, max, onChange, icon }: {
  label: string;
  hint?: string;
  value: number;
  min: number;
  max: number;
  onChange: (n: number) => void;
  icon?: ReactNode;
}) {
  return (
    <div className="py-count-row">
      {icon ? <span className="py-count-icon" aria-hidden="true">{icon}</span> : null}
      <span className="py-count-copy">
        <span>{label}</span>
        {hint ? <small>{hint}</small> : null}
      </span>
      <span className="py-count-ctrl">
        <button type="button" aria-label={`${label} −`} disabled={value <= min} onClick={() => onChange(value - 1)}>−</button>
        <span>{value}</span>
        <button type="button" aria-label={`${label} +`} disabled={value >= max} onClick={() => onChange(value + 1)}>+</button>
      </span>
    </div>
  );
}

function iso(date: Date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, "0");
  const d = String(date.getDate()).padStart(2, "0");
  return `${y}-${m}-${d}`;
}

function parseIso(value: string) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return null;
  const [y, m, d] = value.split("-").map(Number);
  return new Date(y, m - 1, d);
}

export function formatDay(value: string, lang: Lng) {
  const date = parseIso(value);
  if (!date) return "";
  return new Intl.DateTimeFormat(lang === "it" ? "it-IT" : "en-GB", { day: "numeric", month: "long", year: "numeric" }).format(date);
}

export function formatMonths(value: string, lang: Lng) {
  const parts = value.split(",").map((part) => part.trim()).filter((part) => /^\d{4}-\d{2}$/.test(part));
  if (!parts.length) return value.trim();
  return parts.map((part) => {
    const [year, month] = part.split("-").map(Number);
    return new Intl.DateTimeFormat(lang === "it" ? "it-IT" : "en-GB", { month: "long", year: "numeric" }).format(new Date(year, month - 1, 1));
  }).join(", ");
}

export function nightsBetween(start: string, end: string) {
  const a = parseIso(start);
  const b = parseIso(end);
  if (!a || !b) return "";
  const diff = Math.round((b.getTime() - a.getTime()) / 86400000);
  return diff >= 0 ? String(diff) : "";
}

export function Calendar({ lang, mode, start, end, onChange }: {
  lang: Lng;
  mode: "single" | "range";
  start: string;
  end: string;
  onChange: (start: string, end: string) => void;
}) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const seed = parseIso(start) || today;
  const [cursor, setCursor] = useState(() => ({ y: seed.getFullYear(), m: seed.getMonth() }));
  const [hover, setHover] = useState("");
  const label = new Intl.DateTimeFormat(lang === "it" ? "it-IT" : "en-GB", { month: "long", year: "numeric" }).format(new Date(cursor.y, cursor.m, 1));
  const week = lang === "it" ? ["Lun", "Mar", "Mer", "Gio", "Ven", "Sab", "Dom"] : ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const first = new Date(cursor.y, cursor.m, 1);
  const lead = (first.getDay() + 6) % 7;
  const count = new Date(cursor.y, cursor.m + 1, 0).getDate();
  const cells: (Date | null)[] = Array.from({ length: lead }, () => null);
  for (let day = 1; day <= count; day += 1) cells.push(new Date(cursor.y, cursor.m, day));
  while (cells.length % 7) cells.push(null);
  const min = today.getFullYear() * 12 + today.getMonth();
  const atMin = cursor.y * 12 + cursor.m <= min;
  const rangeEnd = mode === "range" && start && !end && hover > start ? hover : end;

  const pick = (value: string) => {
    if (mode === "single") { onChange(value, ""); return; }
    if (!start || end) { onChange(value, ""); return; }
    if (value < start) onChange(value, start);
    else onChange(start, value);
  };

  return (
    <div className="py-cal">
      <div className="py-cal-bar">
        <button type="button" aria-label={lang === "it" ? "Mese precedente" : "Previous month"} disabled={atMin} onClick={() => setCursor((c) => c.m === 0 ? { y: c.y - 1, m: 11 } : { y: c.y, m: c.m - 1 })}><UiChevronLeft /></button>
        <strong>{label}</strong>
        <button type="button" aria-label={lang === "it" ? "Mese successivo" : "Next month"} onClick={() => setCursor((c) => c.m === 11 ? { y: c.y + 1, m: 0 } : { y: c.y, m: c.m + 1 })}><UiChevronRight /></button>
      </div>
      <div className="py-cal-week">{week.map((day) => <span key={day}>{day}</span>)}</div>
      <div className="py-cal-grid">
        {cells.map((date, index) => {
          if (!date) return <span key={`e${index}`} />;
          const value = iso(date);
          const past = date < today;
          const startOn = value === start;
          const endOn = mode === "range" && !!end && value === end;
          const selected = startOn || endOn;
          const inside = mode === "range" && !!start && !!rangeEnd && value > start && value < rangeEnd;
          const ranged = mode === "range" && !!start && !!end;
          return (
            <button
              key={value}
              type="button"
              disabled={past}
              className={`${selected ? "is-on" : ""}${inside ? " is-in" : ""}${ranged && startOn ? " is-start" : ""}${ranged && endOn ? " is-end" : ""}`}
              onMouseEnter={() => setHover(value)}
              onMouseLeave={() => setHover("")}
              onClick={() => pick(value)}
            >{date.getDate()}</button>
          );
        })}
      </div>
    </div>
  );
}

export function MonthPicker({ lang, value, onChange }: { lang: Lng; value: string; onChange: (value: string) => void }) {
  const now = new Date();
  const min = now.getFullYear() * 12 + now.getMonth();
  const max = min + 17;
  const selected = new Set(value.split(",").map((part) => part.trim()).filter((part) => /^\d{4}-\d{2}$/.test(part)));
  const [year, setYear] = useState(now.getFullYear());
  const names = lang === "it"
    ? ["Gen", "Feb", "Mar", "Apr", "Mag", "Giu", "Lug", "Ago", "Set", "Ott", "Nov", "Dic"]
    : ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
  const toggle = (key: string) => {
    const next = new Set(selected);
    if (next.has(key)) next.delete(key);
    else next.add(key);
    onChange([...next].sort().join(", "));
  };
  return (
    <div className="py-cal py-months">
      <div className="py-cal-bar">
        <button type="button" aria-label={lang === "it" ? "Anno precedente" : "Previous year"} disabled={year <= Math.floor(min / 12)} onClick={() => setYear((y) => y - 1)}><UiChevronLeft /></button>
        <strong>{year}</strong>
        <button type="button" aria-label={lang === "it" ? "Anno successivo" : "Next year"} disabled={year >= Math.floor(max / 12)} onClick={() => setYear((y) => y + 1)}><UiChevronRight /></button>
      </div>
      <div className="py-month-grid">
        {names.map((name, index) => {
          const key = `${year}-${String(index + 1).padStart(2, "0")}`;
          const at = year * 12 + index;
          const on = selected.has(key);
          return (
            <button key={key} type="button" role="checkbox" aria-checked={on} disabled={at < min || at > max} className={`py-month${on ? " is-on" : ""}`} onClick={() => toggle(key)}>{name}</button>
          );
        })}
      </div>
    </div>
  );
}
