"use client";

import { UiCross } from "../UiGlyph";

import { useEffect, useId, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { CARS, GROUPS, type Car, type CarGroup } from "./cars";

export type RentFilters = {
  size: CarGroup | "all";
  seats: number | null;
  brands: string[];
};

export const EMPTY_FILTERS: RentFilters = { size: "all", seats: null, brands: [] };

export function carBrand(name: string) {
  const parts = name.trim().split(/\s+/);
  if (/^nuova$/i.test(parts[0] || "") && parts[1]) return parts[1];
  if (/^vw$/i.test(parts[0] || "")) return "Volkswagen";
  return parts[0] || name;
}

export function carSeats(car: Car) {
  const nums = [...car.passengers.matchAll(/\d+/g)].map((match) => Number(match[0]));
  return nums.length ? Math.max(...nums) : 0;
}

export function carBrands() {
  return [...new Set(CARS.map((car) => carBrand(car.name)))].sort((a, b) => a.localeCompare(b));
}

export function carMatches(car: Car, filters: RentFilters) {
  if (filters.size !== "all" && car.group !== filters.size) return false;
  if (filters.seats != null && carSeats(car) < filters.seats) return false;
  if (filters.brands.length && !filters.brands.includes(carBrand(car.name))) return false;
  return true;
}

export function filtersActive(filters: RentFilters) {
  return filters.size !== "all" || filters.seats != null || filters.brands.length > 0;
}

function sizeLabel(size: RentFilters["size"], it: boolean) {
  if (size === "all") return it ? "Tutte le misure" : "All sizes";
  const group = GROUPS.find((item) => item.id === size);
  return it ? group?.it ?? size : group?.en ?? size;
}

export function filterSummary(filters: RentFilters, it: boolean) {
  if (!filtersActive(filters)) return it ? "Tutte le misure · Scegli un’auto" : "All sizes · Choose a car";
  const bits = [sizeLabel(filters.size, it)];
  if (filters.seats != null) bits.push(it ? `${filters.seats} passeggeri` : `${filters.seats} passengers`);
  if (filters.brands.length) bits.push(filters.brands.join(", "));
  return bits.join(" · ");
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.2" />
      <path d="m16 16 4.2 4.2" />
    </svg>
  );
}

function SlidersIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
      <circle cx="15" cy="7" r="2" />
      <circle cx="9" cy="17" r="2" />
    </svg>
  );
}

export function RentFind({
  it,
  applied,
  onApply,
}: {
  it: boolean;
  applied: RentFilters;
  onApply: (next: RentFilters) => void;
}) {
  const titleId = useId();
  const brands = useMemo(() => carBrands(), []);
  const maxSeats = useMemo(() => Math.max(...CARS.map(carSeats), 1), []);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState(applied);
  const [phone, setPhone] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const count = CARS.filter((car) => carMatches(car, draft)).length;
  const showLabel = !filtersActive(draft)
    ? (it ? "Mostra tutte le auto" : "Show all cars")
    : (it ? `Mostra ${count} auto` : `Show ${count} ${count === 1 ? "car" : "cars"}`);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!open) return;
    setDraft(applied);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, applied]);

  const confirm = () => {
    onApply(draft);
    setOpen(false);
  };

  const resetDraft = () => setDraft(EMPTY_FILTERS);

  const toggleBrand = (brand: string) => {
    setDraft((current) => ({
      ...current,
      brands: current.brands.includes(brand) ? current.brands.filter((item) => item !== brand) : [...current.brands, brand],
    }));
  };

  const panel = open ? (
    <div className={`rc-find-layer${phone ? " is-sheet" : " is-pop"}`} role="presentation">
      <button type="button" className="rc-find-dim" aria-label={it ? "Chiudi" : "Close"} onClick={() => setOpen(false)} />
      <div className="rc-find-panel" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={panelRef}>
        {phone ? <div className="rc-find-handle" aria-hidden="true"><span /></div> : null}
        <div className="rc-find-head">
          <h2 id={titleId}>{it ? "Trova la tua auto" : "Find your car"}</h2>
          <button type="button" className="rc-find-close" aria-label={it ? "Chiudi" : "Close"} onClick={() => setOpen(false)}><UiCross /></button>
        </div>
        <div className="rc-find-body">
          <section className="rc-find-sec" aria-labelledby={`${titleId}-size`}>
            <h3 id={`${titleId}-size`}>{it ? "Misura" : "Car size"}</h3>
            <div className="rc-find-radios" role="radiogroup" aria-label={it ? "Misura" : "Car size"}>
              {(["all", ...GROUPS.map((group) => group.id)] as const).map((id) => {
                const on = draft.size === id;
                const label = id === "all" ? (it ? "Tutte le misure" : "All sizes") : (it ? GROUPS.find((group) => group.id === id)?.it : GROUPS.find((group) => group.id === id)?.en);
                return (
                  <button key={id} type="button" role="radio" aria-checked={on} className={on ? "is-on" : ""} onClick={() => setDraft((current) => ({ ...current, size: id }))}>
                    <i aria-hidden="true" />
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="rc-find-sec" aria-labelledby={`${titleId}-seats`}>
            <h3 id={`${titleId}-seats`}>{it ? "Passeggeri" : "Passengers"}</h3>
            <div className="rc-find-step">
              <span>{draft.seats == null ? (it ? "Qualsiasi" : "Any") : draft.seats}</span>
              <div>
                <button type="button" aria-label={it ? "Meno passeggeri" : "Fewer passengers"} disabled={draft.seats == null} onClick={() => setDraft((current) => ({ ...current, seats: current.seats == null || current.seats <= 1 ? null : current.seats - 1 }))}>−</button>
                <button type="button" aria-label={it ? "Più passeggeri" : "More passengers"} disabled={draft.seats != null && draft.seats >= maxSeats} onClick={() => setDraft((current) => ({ ...current, seats: current.seats == null ? 1 : Math.min(maxSeats, current.seats + 1) }))}>+</button>
              </div>
            </div>
          </section>

          <section className="rc-find-sec" aria-labelledby={`${titleId}-brand`}>
            <h3 id={`${titleId}-brand`}>{it ? "Marca" : "Car brand"}</h3>
            <div className="rc-find-checks">
              <label>
                <input type="checkbox" checked={draft.brands.length === 0} onChange={() => setDraft((current) => ({ ...current, brands: [] }))} />
                <span>{it ? "Tutte le marche" : "All brands"}</span>
              </label>
              {brands.map((brand) => (
                <label key={brand}>
                  <input type="checkbox" checked={draft.brands.includes(brand)} onChange={() => toggleBrand(brand)} />
                  <span>{brand}</span>
                </label>
              ))}
            </div>
          </section>
        </div>
        <div className="rc-find-foot">
          <button type="button" className="rc-find-show" onClick={confirm}>{showLabel}</button>
          <button type="button" className="rc-find-reset" onClick={resetDraft}>{it ? "Azzera i filtri" : "Reset filters"}</button>
        </div>
      </div>
    </div>
  ) : null;

  return (
    <div className="rc-find">
      <button type="button" className="rc-find-bar" aria-haspopup="dialog" aria-expanded={open} onClick={() => setOpen(true)}>
        <span className="rc-find-icon"><SearchIcon /></span>
        <span className="rc-find-copy">
          <strong>{it ? "Trova la tua auto" : "Find your car"}</strong>
          <small>{filterSummary(applied, it)}</small>
        </span>
        <span className="rc-find-go" aria-hidden="true"><SlidersIcon /></span>
      </button>
      {typeof document !== "undefined" && panel ? createPortal(panel, document.body) : null}
    </div>
  );
}
