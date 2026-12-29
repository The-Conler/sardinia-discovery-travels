"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { UiCross } from "../UiGlyph";
import { lockMenuScroll, unlockMenuScroll } from "../menuScrollLock";
import { HotelRequestForm } from "./HotelRequestForm";
import type { SearchSnapshot } from "./HotelRequestForm";

export function StayRequestOverlay({
  open,
  it,
  snapshot,
  today,
  onClose,
}: {
  open: boolean;
  it: boolean;
  snapshot: SearchSnapshot | null;
  today: string;
  onClose: () => void;
}) {
  const titleId = useId();
  const panelRef = useRef<HTMLDivElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [present, setPresent] = useState(false);
  const [shown, setShown] = useState(false);

  if (open && !present) setPresent(true);
  if (!open && shown) setShown(false);

  useEffect(() => {
    if (open) {
      const frame = requestAnimationFrame(() => setShown(true));
      return () => cancelAnimationFrame(frame);
    }
    if (!present) return;
    const timer = window.setTimeout(() => setPresent(false), 220);
    return () => window.clearTimeout(timer);
  }, [open, present]);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    lockMenuScroll();
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }
      if (event.key !== "Tab" || !panelRef.current) return;
      const nodes = [...panelRef.current.querySelectorAll<HTMLElement>("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])")]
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
      if (previous && document.contains(previous)) previous.focus();
    };
  }, [open, onClose]);

  if (!mounted || !present) return null;

  return createPortal(
    <div className={`ht-page ht-request-layer${shown ? " is-open" : ""}`} role="presentation">
      <button type="button" className="ht-request-dim" aria-label={it ? "Chiudi" : "Close"} onClick={onClose} />
      <div className="ht-request-panel" role="dialog" aria-modal="true" aria-labelledby={titleId} ref={panelRef}>
        <div className="ht-request-handle" aria-hidden="true"><span /></div>
        <div className="ht-request-head">
          <div>
            <h2 id={titleId}>{it ? "Richiedi un soggiorno" : "Request a stay"}</h2>
            <p>{it ? "Inviare una richiesta non conferma la prenotazione. Il team la esamina e ti manda le opzioni." : "Sending a request is not a confirmed booking. Our team reviews it and sends options."}</p>
          </div>
          <button ref={closeRef} type="button" className="ht-request-close" onClick={onClose} aria-label={it ? "Chiudi" : "Close"}>
            <UiCross />
          </button>
        </div>
        <div className="ht-request-body">
          <HotelRequestForm snapshot={snapshot} today={today} embedded onClose={onClose} />
        </div>
      </div>
    </div>,
    document.body,
  );
}
