"use client";

import { UiChevronRight, UiCross } from "./UiGlyph";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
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
  desktopBar = false,
  compactPrompt,
}: {
  it: boolean;
  summary: string;
  fields: HeroSearchField[];
  onSearch: () => void | boolean;
  searchLabel?: string;
  title?: string;
  sheetTitle?: string;
  desktopBar?: boolean;
  compactPrompt?: string;
}) {
  const [open, setOpen] = useState(false);
  const [present, setPresent] = useState(false);
  const [shown, setShown] = useState(false);
  const [active, setActive] = useState<string | null>(null);
  const [drag, setDrag] = useState(0);
  const [dragging, setDragging] = useState(false);
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const sheetRef = useRef<HTMLDivElement>(null);
  const startY = useRef<number | null>(null);
  const dragRef = useRef(0);
  const closeTimer = useRef(0);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);

  const close = () => {
    setShown(false);
    setOpen(false);
    setActive(null);
    setDragging(false);
    setDrag(0);
    dragRef.current = 0;
    window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setPresent(false), 300);
  };

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    lockMenuScroll();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        close();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockMenuScroll();
      previous?.focus?.();
    };
  }, [open]);

  useEffect(() => () => window.clearTimeout(closeTimer.current), []);

  useEffect(() => {
    if (!present || !window.matchMedia("(max-width: 767px)").matches) return;
    const root = document.documentElement;
    const body = document.body;
    const meta = document.querySelector('meta[name="theme-color"]');
    const previousTheme = meta?.getAttribute("content") || "#121313";
    const previousHtml = root.style.backgroundColor;
    const previousBody = body.style.backgroundColor;
    root.classList.add("hs-sheet-open");
    root.style.backgroundColor = "#1f2121";
    body.style.backgroundColor = "#1f2121";
    meta?.setAttribute("content", "#1f2121");
    return () => {
      root.classList.remove("hs-sheet-open");
      root.style.backgroundColor = previousHtml;
      body.style.backgroundColor = previousBody;
      meta?.setAttribute("content", previousTheme || "#121313");
    };
  }, [present]);

  const openSheet = () => {
    window.clearTimeout(closeTimer.current);
    setPresent(true);
    setOpen(true);
    setShown(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setShown(true);
        closeRef.current?.focus();
      });
    });
  };

  const onTouchStart = (event: React.TouchEvent) => {
    startY.current = event.touches[0]?.clientY ?? null;
    setDragging(true);
  };
  const onTouchMove = (event: React.TouchEvent) => {
    if (startY.current == null) return;
    const next = Math.max(0, (event.touches[0]?.clientY ?? startY.current) - startY.current);
    dragRef.current = next;
    setDrag(next);
  };
  const onTouchEnd = () => {
    setDragging(false);
    if (dragRef.current > 80) close();
    else {
      dragRef.current = 0;
      setDrag(0);
    }
    startY.current = null;
  };

  const [deskOpen, setDeskOpen] = useState(false);
  const [deskPresent, setDeskPresent] = useState(false);
  const [deskShown, setDeskShown] = useState(false);
  const [deskActive, setDeskActive] = useState<string | null>(null);
  const deskCloseRef = useRef<HTMLButtonElement>(null);
  const deskPanelRef = useRef<HTMLDivElement>(null);
  const deskBarRef = useRef<HTMLButtonElement>(null);
  const deskTimer = useRef(0);
  const deskTitleId = useId();

  const closeDesk = () => {
    setDeskShown(false);
    setDeskOpen(false);
    setDeskActive(null);
    window.clearTimeout(deskTimer.current);
    deskTimer.current = window.setTimeout(() => setDeskPresent(false), 220);
  };

  const openDesk = () => {
    window.clearTimeout(deskTimer.current);
    setDeskPresent(true);
    setDeskOpen(true);
    setDeskShown(false);
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        setDeskShown(true);
        deskCloseRef.current?.focus();
      });
    });
  };

  useEffect(() => {
    if (!deskOpen) return;
    const previous = document.activeElement as HTMLElement | null;
    const barNode = deskBarRef.current;
    lockMenuScroll();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        closeDesk();
        return;
      }
      if (event.key !== "Tab" || !deskPanelRef.current) return;
      const nodes = [...deskPanelRef.current.querySelectorAll<HTMLElement>("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])")]
        .filter((node) => !node.hasAttribute("disabled") && node.tabIndex !== -1 && node.offsetParent !== null);
      if (!nodes.length) return;
      const first = nodes[0];
      const last = nodes[nodes.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      unlockMenuScroll();
      (previous && document.contains(previous) ? previous : barNode)?.focus?.();
    };
  }, [deskOpen]);

  useEffect(() => () => window.clearTimeout(deskTimer.current), []);

  const renderFields = (activeId: string | null, setActiveId: (id: string | null) => void) => fields.map((field) => {
    const expanded = activeId === field.id;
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
        ) : field.date ? (
          <label className="hs-row-main hs-date-row">
            <span className="hs-row-icon"><Icon name={field.icon} /></span>
            <span className="hs-row-copy">
              <small>{field.label}</small>
              <strong>{field.valueLabel}</strong>
            </span>
            <span className="hs-row-chevron" aria-hidden="true"><UiChevronRight /></span>
            <input
              className="hs-date-native"
              type="date"
              value={field.date.value}
              min={field.date.min}
              aria-label={field.label}
              onChange={(event) => field.date?.onChange(event.target.value)}
            />
          </label>
        ) : field.locked ? (
          <div className="hs-row-main">
            <span className="hs-row-icon"><Icon name={field.icon} /></span>
            <span className="hs-row-copy">
              <small>{field.label}</small>
              <strong>{field.valueLabel}</strong>
            </span>
          </div>
        ) : (
          <button type="button" className="hs-row-main" aria-expanded={expanded} onClick={() => setActiveId(expanded ? null : field.id)}>
            <span className="hs-row-icon"><Icon name={field.icon} /></span>
            <span className="hs-row-copy">
              <small>{field.label}</small>
              <strong>{field.valueLabel}</strong>
            </span>
            <span className="hs-row-chevron" aria-hidden="true"><UiChevronRight /></span>
          </button>
        )}
        {field.options ? (
          <div className={`hs-fold${expanded ? " is-open" : ""}`}>
            <div className="hs-fold-inner">
              <div className="hs-options" role="listbox" aria-label={field.label}>
                {field.options.map((option) => (
                  <button
                    type="button"
                    role="option"
                    aria-selected={option.value === field.value}
                    className={option.value === field.value ? "is-on" : ""}
                    key={option.value || option.label}
                    tabIndex={expanded ? 0 : -1}
                    onClick={() => {
                      field.onChange?.(option.value);
                      setActiveId(null);
                    }}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        ) : null}
        {field.extra ? (
          <div className={`hs-fold${expanded ? " is-open" : ""}`}>
            <div className="hs-fold-inner"><div className="hs-extra">{field.extra}</div></div>
          </div>
        ) : null}
      </div>
    );
  });

  const deskModal = mounted && desktopBar ? createPortal(
    <div className={`hs-modal${deskPresent ? " is-present" : ""}${deskShown ? " is-open" : ""}`} role="presentation" aria-hidden={!deskPresent}>
      <button type="button" className="hs-modal-dim" aria-label={it ? "Chiudi" : "Close"} onClick={closeDesk} tabIndex={deskPresent ? 0 : -1} />
      <div className="hs-modal-panel" role="dialog" aria-modal="true" aria-labelledby={deskTitleId} ref={deskPanelRef}>
        <div className="hs-modal-head">
          <h2 id={deskTitleId}>{sheetTitle || (it ? "Trova la tua esperienza" : "Find your experience")}</h2>
          <button ref={deskCloseRef} type="button" className="hs-modal-close" onClick={closeDesk} aria-label={it ? "Chiudi" : "Close"}><UiCross /></button>
        </div>
        <div className="hs-modal-fields">{renderFields(deskActive, setDeskActive)}</div>
        <button
          type="button"
          className="hs-modal-search"
          onClick={() => {
            if (onSearch() === false) return;
            closeDesk();
          }}
        >
          <Icon name="search" />
          {searchLabel || (it ? "Cerca esperienze" : "Search experiences")}
        </button>
      </div>
    </div>,
    document.body,
  ) : null;

  const sheet = mounted ? createPortal(
    <div className={`hs-sheet${present ? " is-present" : ""}${shown ? " is-open" : ""}${dragging ? " is-dragging" : ""}`} role="presentation" aria-hidden={!present}>
      <button type="button" className="hs-sheet-dim" aria-label={it ? "Chiudi" : "Close"} onClick={close} tabIndex={present ? 0 : -1} />
      <div
        className="hs-sheet-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={sheetRef}
        style={drag ? { transform: `translate3d(0, ${drag}px, 0)` } : undefined}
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
          <button ref={closeRef} type="button" className="hs-sheet-close" onClick={close} aria-label={it ? "Chiudi" : "Close"}><UiCross /></button>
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
                ) : field.date ? (
                  <label className="hs-row-main hs-date-row">
                    <span className="hs-row-icon"><Icon name={field.icon} /></span>
                    <span className="hs-row-copy">
                      <small>{field.label}</small>
                      <strong>{field.valueLabel}</strong>
                    </span>
                    <span className="hs-row-chevron" aria-hidden="true"><UiChevronRight /></span>
                    <input
                      className="hs-date-native"
                      type="date"
                      value={field.date.value}
                      min={field.date.min}
                      aria-label={field.label}
                      onChange={(event) => field.date?.onChange(event.target.value)}
                    />
                  </label>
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
                    <span className="hs-row-chevron" aria-hidden="true"><UiChevronRight /></span>
                  </button>
                )}
                {field.options ? (
                  <div className={`hs-fold${expanded ? " is-open" : ""}`}>
                    <div className="hs-fold-inner">
                      <div className="hs-options" role="listbox" aria-label={field.label}>
                        {field.options.map((option) => (
                          <button
                            type="button"
                            role="option"
                            aria-selected={option.value === field.value}
                            className={option.value === field.value ? "is-on" : ""}
                            key={option.value || option.label}
                            tabIndex={expanded ? 0 : -1}
                            onClick={() => {
                              field.onChange?.(option.value);
                              setActive(null);
                            }}
                          >
                            {option.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                ) : null}
                {field.extra ? (
                  <div className={`hs-fold${expanded ? " is-open" : ""}`}>
                    <div className="hs-fold-inner"><div className="hs-extra">{field.extra}</div></div>
                  </div>
                ) : null}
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

  const barInner = (
    <>
      <span className="hs-bar-icon"><Icon name="search" /></span>
      <span className="hs-bar-copy">
        <strong>{title || (it ? "Trova esperienze" : "Find experiences")}</strong>
        <small>{summary}</small>
      </span>
      <span className="hs-bar-filter" aria-hidden="true"><Icon name="sliders" /></span>
    </>
  );

  const compactBar = compactPrompt ? (
    <>
      <span className="hs-bar-sliders" aria-hidden="true"><Icon name="sliders" /></span>
      <span className="hs-bar-prompt">{compactPrompt}</span>
      <span className="hs-bar-go" aria-hidden="true"><Icon name="search" /></span>
    </>
  ) : barInner;

  return (
    <>
      <div className="hs-mobile">
        <button
          type="button"
          className={`hs-bar${compactPrompt ? " is-compact" : ""}`}
          aria-label={compactPrompt || undefined}
          aria-haspopup="dialog"
          aria-expanded={open}
          onClick={openSheet}
        >
          {compactBar}
        </button>
        {sheet}
      </div>
      {desktopBar ? (
        <div className="hs-desk">
          <button ref={deskBarRef} type="button" className="hs-bar" aria-haspopup="dialog" aria-expanded={deskOpen} onClick={openDesk}>
            {barInner}
          </button>
          {deskModal}
        </div>
      ) : null}
    </>
  );
}
