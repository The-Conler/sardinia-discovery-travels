"use client";

import { useEffect, useRef, useState } from "react";
import { StockMark } from "./stock/StockLabel";

export type MannaCard = {
  image: string;
  pill: string;
  title: string;
  place: string;
  alt?: string;
  width?: number;
  height?: number;
};

const SPEED = 24;
const EDGE = 0.24;
const EDGE_BOOST = 3.2;
const CLICK_SLOP = 8;

function edgeTarget(ratio: number, ambient: number) {
  if (ratio <= EDGE) {
    const t = (EDGE - ratio) / EDGE;
    return -ambient * (1 + t * (EDGE_BOOST - 1));
  }
  if (ratio >= 1 - EDGE) {
    const t = (ratio - (1 - EDGE)) / EDGE;
    return ambient * (1 + t * (EDGE_BOOST - 1));
  }
  return ambient;
}

export function MannaStrip({
  cards,
  paused,
  label,
  onCardActivate,
  openLabel,
}: {
  cards: MannaCard[];
  paused: boolean;
  label: string;
  onCardActivate?: (index: number) => void;
  openLabel?: (title: string) => string;
}) {
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const offsetRef = useRef(0);
  const loopRef = useRef(0);
  const pausedRef = useRef(paused);
  const hoverRef = useRef(false);
  const steerRef = useRef({ active: false, ratio: 0.5 });
  const velocityRef = useRef(0);
  const fineRef = useRef(false);
  const dragRef = useRef<{ x: number; start: number; lastX: number; lastT: number; vx: number } | null>(null);
  const flingRef = useRef(0);
  const pressRef = useRef<{ x: number; y: number; index: number; dragged: boolean } | null>(null);
  const activateRef = useRef(onCardActivate);
  const [loopCards, setLoopCards] = useState(() => [...cards, ...cards, ...cards]);
  const interactive = Boolean(onCardActivate);

  useEffect(() => { pausedRef.current = paused; }, [paused]);
  useEffect(() => { activateRef.current = onCardActivate; }, [onCardActivate]);

  useEffect(() => {
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!viewport || !track) return;

    const measure = () => {
      const first = track.querySelector<HTMLElement>(".manna-card");
      if (!first) return;
      const setWidth = first.offsetWidth * cards.length;
      loopRef.current = setWidth;
      const copies = Math.max(3, Math.ceil((viewport.clientWidth * 2) / Math.max(setWidth, 1)) + 1);
      setLoopCards(Array.from({ length: copies }, () => cards).flat());
    };

    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(viewport);
    observer.observe(track);
    return () => observer.disconnect();
  }, [cards]);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)");
    const fine = window.matchMedia("(pointer: fine) and (hover: hover)");
    const syncFine = () => { fineRef.current = fine.matches; };
    syncFine();
    fine.addEventListener("change", syncFine);
    let frame = 0;
    let last = performance.now();

    const wrap = (value: number) => {
      const loop = loopRef.current;
      if (loop <= 0) return value;
      let next = value % loop;
      if (next < 0) next += loop;
      return next;
    };

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      const dragging = dragRef.current;
      if (!dragging) {
        if (Math.abs(flingRef.current) > 8) {
          offsetRef.current = wrap(offsetRef.current + flingRef.current * dt);
          flingRef.current *= Math.pow(0.92, dt * 60);
          velocityRef.current = flingRef.current;
        } else {
          flingRef.current = 0;
          const zoom = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--site-zoom")) || 1;
          const ambient = SPEED / zoom;
          let target = 0;
          if (!pausedRef.current && !reduce.matches) {
            if (fineRef.current && steerRef.current.active) target = edgeTarget(steerRef.current.ratio, ambient);
            else if (!hoverRef.current || fineRef.current) target = ambient;
          }
          const blend = 1 - Math.exp(-dt / 0.16);
          velocityRef.current += (target - velocityRef.current) * blend;
          if (Math.abs(velocityRef.current) < 0.02 && target === 0) velocityRef.current = 0;
          offsetRef.current = wrap(offsetRef.current + velocityRef.current * dt);
        }
      }
      track.style.transform = `translate3d(${-offsetRef.current}px, 0, 0)`;
      frame = requestAnimationFrame(tick);
    };

    frame = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(frame);
      fine.removeEventListener("change", syncFine);
    };
  }, []);

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.button !== 0) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    flingRef.current = 0;
    dragRef.current = {
      x: event.clientX,
      start: offsetRef.current,
      lastX: event.clientX,
      lastT: performance.now(),
      vx: 0,
    };
    const card = (event.target as HTMLElement).closest<HTMLElement>(".manna-card");
    const index = card ? Number(card.dataset.cardIndex) : NaN;
    pressRef.current = Number.isFinite(index)
      ? { x: event.clientX, y: event.clientY, index, dragged: false }
      : null;
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    const drag = dragRef.current;
    if (!drag) return;
    const zoom = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--site-zoom")) || 1;
    const dx = (event.clientX - drag.x) / zoom;
    const now = performance.now();
    const dt = Math.max(1, now - drag.lastT) / 1000;
    drag.vx = -((event.clientX - drag.lastX) / zoom) / dt;
    drag.lastX = event.clientX;
    drag.lastT = now;
    const press = pressRef.current;
    if (press && Math.hypot(event.clientX - press.x, event.clientY - press.y) > CLICK_SLOP) press.dragged = true;
    const loop = loopRef.current || 1;
    let next = (drag.start - dx) % loop;
    if (next < 0) next += loop;
    offsetRef.current = next;
  };

  const endDrag = () => {
    const drag = dragRef.current;
    const press = pressRef.current;
    dragRef.current = null;
    pressRef.current = null;
    if (drag) flingRef.current = Math.max(-1800, Math.min(1800, drag.vx));
    if (press && !press.dragged && activateRef.current) activateRef.current(press.index);
  };

  return (
    <div
      className={`manna-strip${interactive ? " is-interactive" : ""}`}
      ref={viewportRef}
      aria-label={label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={() => {
        const drag = dragRef.current;
        dragRef.current = null;
        pressRef.current = null;
        if (drag) flingRef.current = Math.max(-1800, Math.min(1800, drag.vx));
      }}
      onMouseEnter={() => { hoverRef.current = true; }}
      onMouseMove={(event) => {
        if (!fineRef.current || dragRef.current) return;
        const rect = event.currentTarget.getBoundingClientRect();
        if (rect.width <= 0) return;
        const ratio = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
        steerRef.current = { active: true, ratio };
      }}
      onMouseLeave={() => {
        hoverRef.current = false;
        steerRef.current = { active: false, ratio: 0.5 };
      }}
    >
      <div className="manna-track" ref={trackRef}>
        {loopCards.map((card, index) => {
          const cardIndex = index % cards.length;
          const primary = index < cards.length;
          const body = (
            <>
              <img
                src={card.image}
                alt={primary ? (card.alt || card.title) : ""}
                width={card.width}
                height={card.height}
                draggable={false}
              />
              <span className="manna-card-pill">{card.pill}</span>
              <StockMark src={card.image} corner="right" />
              <span className="manna-card-tint" aria-hidden="true" />
              <span className="manna-card-shade" aria-hidden="true" />
              <div className="manna-card-copy">
                <h3>{card.title}</h3>
                <p>{card.place}</p>
              </div>
            </>
          );
          if (!interactive) {
            return (
              <article className="manna-card" data-card-index={cardIndex} key={`${card.title}-${index}`}>
                {body}
              </article>
            );
          }
          return (
            <button
              type="button"
              className="manna-card is-openable"
              data-card-index={cardIndex}
              key={`${card.title}-${index}`}
              tabIndex={primary ? 0 : -1}
              aria-hidden={primary ? undefined : true}
              aria-label={openLabel ? openLabel(card.title) : card.title}
              onClick={(event) => {
                if (event.detail !== 0) return;
                activateRef.current?.(cardIndex);
              }}
            >
              {body}
            </button>
          );
        })}
      </div>
    </div>
  );
}
