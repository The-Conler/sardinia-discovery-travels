"use client";

import { useEffect, type ReactNode } from "react";

export type OpeningChip = {
  id: string;
  label: string;
  icon?: ReactNode;
};

export type OpeningDestination = {
  id: string;
  name: string;
  img: string;
};

function SlidersIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M4 7h10M18 7h2M4 17h2M10 17h10" />
      <circle cx="16" cy="7" r="2" />
      <circle cx="8" cy="17" r="2" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6.2" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

export function MobileOpening({
  photo,
  photoAlt,
  kicker,
  title,
  prompt,
  searchLabel,
  chipsHeading,
  chips,
  activeChip,
  onChip,
  destinationsHeading,
  destinations,
  onDestination,
  open,
  onOpen,
  onClose,
  sheetLabel,
  closeLabel,
  children,
}: {
  photo: string;
  photoAlt: string;
  kicker: string;
  title: string;
  prompt: string;
  searchLabel: string;
  chipsHeading?: string;
  chips?: OpeningChip[];
  activeChip?: string;
  onChip?: (id: string) => void;
  destinationsHeading?: string;
  destinations?: OpeningDestination[];
  onDestination?: (id: string) => void;
  open: boolean;
  onOpen: () => void;
  onClose: () => void;
  sheetLabel: string;
  closeLabel: string;
  children: ReactNode;
}) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <div className="mo-open">
      <div className="mo-hero">
        <img src={photo} alt={photoAlt} decoding="async" fetchPriority="high" />
        <div className="mo-hero-shade" />
        <div className="mo-copy">
          <p>{kicker}</p>
          <h1>{title}</h1>
        </div>
      </div>

      <button className="mo-search" type="button" onClick={onOpen} aria-haspopup="dialog" aria-expanded={open}>
        <span className="mo-search-sliders" aria-hidden="true"><SlidersIcon /></span>
        <span className="mo-search-prompt">{prompt}</span>
        <span className="mo-search-go" aria-hidden="true"><SearchIcon /></span>
        <span className="sr-only">{searchLabel}</span>
      </button>

      {chips && chips.length > 0 ? (
        <div className="mo-block">
          {chipsHeading ? <h2>{chipsHeading}</h2> : null}
          <div className="mo-chips" role="list">
            {chips.map((chip) => (
              <button
                key={chip.id}
                type="button"
                className={`mo-chip${activeChip === chip.id ? " is-on" : ""}`}
                aria-pressed={activeChip === chip.id}
                onClick={() => onChip?.(chip.id)}
              >
                <span className="mo-chip-badge" aria-hidden="true">{chip.icon ?? <span className="mo-chip-dot" />}</span>
                {chip.label}
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {destinations && destinations.length > 0 ? (
        <div className="mo-block">
          {destinationsHeading ? <h2>{destinationsHeading}</h2> : null}
          <div className="mo-dests">
            {destinations.map((item) => (
              <button key={item.id} type="button" className="mo-dest" onClick={() => onDestination?.(item.id)}>
                <img src={item.img} alt="Sardinia travel photo" />
                <span className="mo-dest-scrim" aria-hidden="true" />
                <span className="mo-dest-name">{item.name}</span>
                <span className="mo-dest-go" aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {open ? (
        <div className="mo-sheet" role="dialog" aria-modal="true" aria-label={sheetLabel}>
          <button className="mo-sheet-dim" type="button" aria-label={closeLabel} onClick={onClose} />
          <div className="mo-sheet-panel">
            <div className="mo-sheet-head">
              <p>{sheetLabel}</p>
              <button type="button" onClick={onClose}>{closeLabel}</button>
            </div>
            {children}
          </div>
        </div>
      ) : null}
    </div>
  );
}
