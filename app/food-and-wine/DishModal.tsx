"use client";

import { UiCross } from "../UiGlyph";

import { useEffect, useId, useRef } from "react";
import { createPortal } from "react-dom";
import { StockMark } from "../stock/StockLabel";
import type { Specialty } from "./specialties";
import "./dish-modal.css";

export function DishModal({
  dishes,
  index,
  it,
  onClose,
  onIndex,
}: {
  dishes: Specialty[];
  index: number;
  it: boolean;
  onClose: () => void;
  onIndex: (index: number) => void;
}) {
  const dish = dishes[index];
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const previous = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        onIndex((index + 1) % dishes.length);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        onIndex((index - 1 + dishes.length) % dishes.length);
      } else if (event.key === "Tab" && dialogRef.current) {
        const nodes = [...dialogRef.current.querySelectorAll<HTMLElement>("button, [href], input, select, textarea, [tabindex]:not([tabindex='-1'])")];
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
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
      previous?.focus?.();
    };
  }, [dishes.length, index, onClose, onIndex]);

  if (!dish || typeof document === "undefined") return null;

  return createPortal(
    <div className="fw-dish" role="presentation">
      <button type="button" className="fw-dish-backdrop" aria-label={it ? "Chiudi" : "Close"} onClick={onClose} />
      <div
        className="fw-dish-dialog"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        ref={dialogRef}
      >
        <button ref={closeRef} type="button" className="fw-dish-close" onClick={onClose} aria-label={it ? "Chiudi" : "Close"}><UiCross /></button>
        <div className="fw-dish-photo">
          <img src={dish.image} alt={dish.title} />
          <StockMark src={dish.image} corner="right" />
          <span className="fw-dish-badge">{it ? dish.type.it : dish.type.en}</span>
        </div>
        <div className="fw-dish-body">
          <div className="fw-dish-copy">
            <p className="fw-dish-kicker">{it ? dish.origin.it : dish.origin.en}</p>
            <h2 id={titleId}>{dish.title}</h2>
            <p className="fw-dish-story">{it ? dish.story.it : dish.story.en}</p>
            <h3>{it ? "Varianti in Sardegna" : "Across Sardinia"}</h3>
            <ul>
              {dish.variants.map((variant) => (
                <li key={variant.name.en}>
                  <strong>{it ? variant.name.it : variant.name.en}</strong>
                  <p>{it ? variant.text.it : variant.text.en}</p>
                </li>
              ))}
            </ul>
          </div>
          <div className="fw-dish-nav">
            <button type="button" onClick={() => onIndex((index - 1 + dishes.length) % dishes.length)}>
              {it ? "Precedente" : "Previous"}
            </button>
            <span>{index + 1} / {dishes.length}</span>
            <button type="button" onClick={() => onIndex((index + 1) % dishes.length)}>
              {it ? "Successivo" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
