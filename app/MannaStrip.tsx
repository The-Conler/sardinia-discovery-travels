"use client";

import { useEffect, useRef, useState } from "react";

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
}: {
  cards: MannaCard[];
  paused: boolean;
  label: string;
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
  const [loopCards, setLoopCards] = useState(() => [...cards, ...cards, ...cards]);

  useEffect(() => { pausedRef.current = paused; }, [paused]);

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
    const loop = loopRef.current || 1;
    let next = (drag.start - dx) % loop;
    if (next < 0) next += loop;
    offsetRef.current = next;
  };

  const endDrag = () => {
    const drag = dragRef.current;
    dragRef.current = null;
    if (!drag) return;
    flingRef.current = Math.max(-1800, Math.min(1800, drag.vx));
  };

  return (
    <div
      className="manna-strip"
      ref={viewportRef}
      aria-label={label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={endDrag}
      onPointerCancel={endDrag}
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
        {loopCards.map((card, index) => (
          <article className="manna-card" key={`${card.title}-${index}`}>
            <img
              src={card.image}
              alt={index < cards.length ? (card.alt || card.title) : ""}
              width={card.width}
              height={card.height}
              draggable={false}
            />
            <span className="manna-card-pill">{card.pill}</span>
            <span className="manna-card-tint" aria-hidden="true" />
            <span className="manna-card-shade" aria-hidden="true" />
            <div className="manna-card-copy">
              <h3>{card.title}</h3>
              <p>{card.place}</p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
