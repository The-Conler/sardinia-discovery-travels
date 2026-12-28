"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { lockMenuScroll, unlockMenuScroll } from "./menuScrollLock";
import "./hero-search-mobile.css";

export type HeroSearchOption = { value: string; label: string };

export type HeroSearchField = {
  id: string;
  label: string;
  valueLabel: string;
  icon: "pin" | "binoculars" | "calendar" | "people";
  locked?: boolean;
  options?: HeroSearchOption[];
  value?: string;
  onChange?: (value: string) => void;
  stepper?: { value: number; min: number; max: number; onChange: (value: number) => void; display: string };
  date?: { value: string; min?: string; onChange: (value: string) => void };
  extra?: ReactNode;
};

function Icon({ name }: { name: HeroSearchField["icon"] | "search" | "sliders" }) {
  if (name === "search") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="11" cy="11" r="6.2" />
        <path d="m16 16 4.2 4.2" />
      </svg>
    );
  }
  if (name === "sliders") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 7h9M17 7h3M4 17h3M11 17h9" />
        <circle cx="15" cy="7" r="2" />
        <circle cx="9" cy="17" r="2" />
      </svg>
    );
  }
  if (name === "pin") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
        <circle cx="12" cy="11" r="2.2" />
      </svg>
    );
  }
  if (name === "binoculars") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <circle cx="7" cy="14.2" r="3.6" />
        <circle cx="17" cy="14.2" r="3.6" />
        <path d="M10.6 14.2h2.8" />
        <path d="M4.2 11.2 6.1 5.6h3.1L10.4 11" />
        <path d="M19.8 11.2 17.9 5.6h-3.1L13.6 11" />
      </svg>
    );
  }
  if (name === "calendar") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 3.5v3M16 3.5v3M4 10h16" />
      </svg>
    );
  }
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="9" cy="8" r="2.4" />
      <circle cx="16" cy="9" r="2" />
      <path d="M4.8 18.5c.6-2.6 2.5-4 4.2-4s3.6 1.4 4.2 4" />
      <path d="M13.2 14.6c1.5-.3 3.2.5 4 2.9" />
    </svg>
  );
}

export function guestSummary(value: string, it: boolean) {
  if (value === "12+") return it ? "12+ ospiti" : "12+ guests";
  if (value === "1") return it ? "1 ospite" : "1 guest";
  return it ? `${value} ospiti` : `${value} guests`;
}

export function stepGuestValue(value: string, direction: number) {
  const current = value === "12+" ? 12 : Number(value) || 1;
  const next = Math.min(12, Math.max(1, current + direction));
  return next >= 12 ? "12+" : String(next);
}

export function HeroSearchMobile({
  it,
  summary,
  fields,
  onSearch,
  searchLabel,
  title,
  sheetTitle,
}: {
  it: boolean;
  summary: string;
  fields: HeroSearchField[];
  onSearch: () => void;
  searchLabel?: string;
  title?: string;
  sheetTitle?: string;
}) {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [drag, setDrag] = useState(0);
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const startY = useRef<number | null>(null);
  const dragRef = useRef(0);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    lockMenuScroll();
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockMenuScroll();
      previous?.focus?.();
    };
  }, [open]);

  const close = () => {
    setOpen(false);
    setActive(null);
    setDrag(0);
    dragRef.current = 0;
  };

  const onTouchStart = (event: React.TouchEvent) => {
    startY.current = event.touches[0]?.clientY ?? null;
  };
  const onTouchMove = (event: React.TouchEvent) => {
    if (startY.current == null) return;
    const next = Math.max(0, (event.touches[0]?.clientY ?? startY.current) - startY.current);
    dragRef.current = next;
    setDrag(next);
  };
  const onTouchEnd = () => {
    if (dragRef.current > 80) close();
    else {
      dragRef.current = 0;
      setDrag(0);
    }
    startY.current = null;
  };

  const sheet = open && typeof document !== "undefined" ? createPortal(
    <div className="hs-sheet" role="presentation">
      <button type="button" className="hs-sheet-dim" aria-label={it ? "Chiudi" : "Close"} onClick={close} />
      <div
        className="hs-sheet-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={sheetRef}
        style={{ transform: drag ? `translateY(${drag}px)` : undefined, transition: drag ? "none" : undefined }}
      >
        <div
          className="hs-sheet-handle"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          <span />
        </div>
        <div className="hs-sheet-head">
          <h2 id={titleId}>{sheetTitle || (it ? "Trova la tua esperienza" : "Find your experience")}</h2>
          <button ref={closeRef} type="button" className="hs-sheet-close" onClick={close} aria-label={it ? "Chiudi" : "Close"}>×</button>
        </div>
        <div className="hs-sheet-fields">
          {fields.map((field) => {
            const expanded = active === field.id;
            return (
              <div className={`hs-row${field.locked ? " is-locked" : ""}`} key={field.id}>
                {field.stepper ? (
                  <div className="hs-row-main">
                    <span className="hs-row-icon"><Icon name={field.icon} /></span>
                    <span className="hs-row-copy">
                      <small>{field.label}</small>
                      <strong>{field.stepper.display}</strong>
                    </span>
                    <span className="hs-stepper">
                      <button type="button" aria-label={it ? "Meno ospiti" : "Fewer guests"} disabled={field.stepper.value <= field.stepper.min} onClick={() => field.stepper?.onChange(field.stepper.value - 1)}>−</button>
                      <button type="button" aria-label={it ? "Più ospiti" : "More guests"} disabled={field.stepper.value >= field.stepper.max} onClick={() => field.stepper?.onChange(field.stepper.value + 1)}>+</button>
                    </span>
                  </div>
                ) : field.locked ? (
                  <div className="hs-row-main">
                    <span className="hs-row-icon"><Icon name={field.icon} /></span>
                    <span className="hs-row-copy">
                      <small>{field.label}</small>
                      <strong>{field.valueLabel}</strong>
                    </span>
                  </div>
                ) : (
                  <button type="button" className="hs-row-main" aria-expanded={expanded} onClick={() => setActive(expanded ? null : field.id)}>
                    <span className="hs-row-icon"><Icon name={field.icon} /></span>
                    <span className="hs-row-copy">
                      <small>{field.label}</small>
                      <strong>{field.valueLabel}</strong>
                    </span>
                    <span className="hs-row-chevron" aria-hidden="true">›</span>
                  </button>
                )}
                {expanded && field.options ? (
                  <div className="hs-options" role="listbox" aria-label={field.label}>
                    {field.options.map((option) => (
                      <button
                        type="button"
                        role="option"
                        aria-selected={option.value === field.value}
                        className={option.value === field.value ? "is-on" : ""}
                        key={option.value || option.label}
                        onClick={() => {
                          field.onChange?.(option.value);
                          setActive(null);
                        }}
                      >
                        {option.label}
                      </button>
                    ))}
                  </div>
                ) : null}
                {expanded && field.date ? (
                  <label className="hs-date">
                    <span>{field.label}</span>
                    <input type="date" value={field.date.value} min={field.date.min} onChange={(event) => field.date?.onChange(event.target.value)} />
                  </label>
                ) : null}
                {expanded && field.extra ? <div className="hs-extra">{field.extra}</div> : null}
              </div>
            );
          })}
        </div>
        <button
          type="button"
          className="hs-sheet-search"
          onClick={() => {
            onSearch();
            close();
          }}
        >
          <Icon name="search" />
          {searchLabel || (it ? "Cerca esperienze" : "Search experiences")}
        </button>
      </div>
    </div>,
    document.body,
  ) : null;

  return (
    <div className="hs-mobile">
      <button
        type="button"
        className="hs-bar"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => setOpen(true)}
      >
        <span className="hs-bar-icon"><Icon name="search" /></span>
        <span className="hs-bar-copy">
          <strong>{title || (it ? "Trova esperienze" : "Find experiences")}</strong>
          <small>{summary}</small>
        </span>
        <span className="hs-bar-filter" aria-hidden="true"><Icon name="sliders" /></span>
      </button>
      {sheet}
    </div>
  );
}
