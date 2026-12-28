"use client";

import { useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { HeroSearchMobile, type HeroSearchField } from "./HeroSearchMobile";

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

export type OpeningResult = {
  id: string;
  title: string;
  detail?: string;
  href?: string;
  haystack?: string;
};

export type OpeningStatus = {
  count: number;
  active: boolean;
  onReset: () => void;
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

function fold(value: string) {
  return value.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
}

export function openingMatches(haystack: string, query: string) {
  const needle = fold(query.trim());
  if (!needle) return true;
  return fold(haystack).includes(needle);
}

function scrollToId(id?: string) {
  if (!id) return;
  const el = document.getElementById(id);
  if (!el) return;
  const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo: (target: Element, smooth: boolean, position: string) => void } | undefined } }).ScrollSmoother?.get?.();
  if (smoother) smoother.scrollTo(el, true, "top 120px");
  else el.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function OpeningStatusBar({
  it,
  count,
  active,
  onReset,
}: {
  it: boolean;
  count: number;
  active: boolean;
  onReset: () => void;
}) {
  if (!active) return null;
  return (
    <div className="mo-status">
      <p>{it ? `${count} risultat${count === 1 ? "o" : "i"}` : `${count} result${count === 1 ? "" : "s"}`}</p>
      <button type="button" onClick={onReset}>{it ? "Azzera" : "Reset"}</button>
    </div>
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
  results = [],
  resultsTarget,
  query = "",
  onQuery,
  status,
  it = false,
  heroSearch,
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
  results?: OpeningResult[];
  resultsTarget?: string;
  query?: string;
  onQuery?: (query: string) => void;
  status?: OpeningStatus;
  it?: boolean;
  heroSearch?: {
    summary: string;
    fields: HeroSearchField[];
    onSearch: () => void;
    searchLabel?: string;
  };
  children: ReactNode;
}) {
  const [draft, setDraft] = useState(query);
  const [seenQuery, setSeenQuery] = useState(query);
  const [searchOpen, setSearchOpen] = useState(false);
  const sheetVisible = open || searchOpen;

  if (query !== seenQuery) {
    setSeenQuery(query);
    setDraft(query);
  }

  useEffect(() => {
    if (!sheetVisible) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setSearchOpen(false);
      onClose();
    };
    if (!open) {
      window.addEventListener("keydown", onKey);
      return () => window.removeEventListener("keydown", onKey);
    }
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [sheetVisible, open, onClose]);

  const matches = useMemo(() => {
    const needle = draft.trim();
    const list = needle
      ? results.filter((item) => openingMatches(`${item.title} ${item.detail ?? ""} ${item.haystack ?? ""}`, needle))
      : results;
    return list.slice(0, 8);
  }, [draft, results]);

  const closeAll = () => {
    setSearchOpen(false);
    onClose();
  };

  const runSearch = (value = draft) => {
    const next = value.trim();
    setDraft(next);
    onQuery?.(next);
    setSearchOpen(false);
    onClose();
    requestAnimationFrame(() => scrollToId(resultsTarget));
  };

  const pickResult = (item: OpeningResult) => {
    if (item.href) {
      window.location.assign(item.href);
      return;
    }
    runSearch(item.title);
  };

  const filterSheet = open ? (
    <div className="mo-sheet" role="dialog" aria-modal="true" aria-label={sheetLabel}>
      <button className="mo-sheet-dim" type="button" aria-label={closeLabel} onClick={closeAll} />
      <div className="mo-sheet-panel">
        <div className="mo-sheet-head">
          <p>{sheetLabel}</p>
          <button type="button" onClick={closeAll}>{closeLabel}</button>
        </div>
        {children}
      </div>
    </div>
  ) : null;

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

      {heroSearch ? <HeroSearchMobile it={it} {...heroSearch} /> : null}

      <form
        className="mo-search"
        role="search"
        onSubmit={(event: FormEvent) => {
          event.preventDefault();
          runSearch();
        }}
      >
        <button
          className="mo-search-sliders"
          type="button"
          aria-label={it ? "Apri i filtri" : "Open filters"}
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={() => { setSearchOpen(false); onOpen(); }}
        >
          <SlidersIcon />
        </button>
        <input
          className="mo-search-input"
          value={draft}
          placeholder={prompt}
          aria-label={searchLabel}
          enterKeyHint="search"
          onChange={(event) => {
            const next = event.target.value;
            setDraft(next);
            onQuery?.(next);
            setSearchOpen(true);
            onClose();
          }}
          onFocus={() => { setSearchOpen(true); onClose(); }}
        />
        <button className="mo-search-go" type="submit" aria-label={searchLabel}>
          <SearchIcon />
        </button>
      </form>

      {searchOpen && !open ? (
        <div className="mo-results" role="listbox" aria-label={it ? "Risultati" : "Results"}>
          {matches.length ? (
            <ul>
              {matches.map((item) => (
                <li key={item.id}>
                  <button type="button" onClick={() => pickResult(item)}>
                    <strong>{item.title}</strong>
                    {item.detail ? <span>{item.detail}</span> : null}
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <p className="mo-results-empty">{it ? "Nessun risultato." : "No matches."}</p>
          )}
        </div>
      ) : null}

      {status ? <OpeningStatusBar it={it} count={status.count} active={status.active} onReset={status.onReset} /> : null}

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
                <img src={item.img} alt={item.name} />
                <span className="mo-dest-scrim" aria-hidden="true" />
                <span className="mo-dest-name">{item.name}</span>
                <span className="mo-dest-go" aria-hidden="true">→</span>
              </button>
            ))}
          </div>
        </div>
      ) : null}

      {!heroSearch && filterSheet && typeof document !== "undefined" ? createPortal(filterSheet, document.body) : null}
    </div>
  );
}
