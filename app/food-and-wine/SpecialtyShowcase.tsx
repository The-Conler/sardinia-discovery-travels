"use client";

import { useEffect, useRef, useState } from "react";
import { SPECIALTIES } from "./specialties";

const COUNT = SPECIALTIES.length;
const VISIBLE = 3;

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

export function SpecialtyShowcase({ it }: { it: boolean }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);
  const start = clamp(active - (VISIBLE - 1), 0, Math.max(0, COUNT - VISIBLE));

  const go = (next: number) => setActive(clamp(next, 0, COUNT - 1));

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const mobile = window.matchMedia("(max-width: 767px)");
    const sync = () => {
      const card = track.querySelector<HTMLElement>(".fw-icon-card");
      if (!card) return;
      const gap = parseFloat(getComputedStyle(track).columnGap) || 0;
      const index = mobile.matches ? active : start;
      track.style.transform = `translate3d(${-index * (card.offsetWidth + gap)}px, 0, 0)`;
    };
    sync();
    window.addEventListener("resize", sync);
    mobile.addEventListener("change", sync);
    return () => {
      window.removeEventListener("resize", sync);
      mobile.removeEventListener("change", sync);
    };
  }, [active]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const section = trackRef.current?.closest(".fw-icons");
      if (!section) return;
      const rect = section.getBoundingClientRect();
      if (rect.bottom < 80 || rect.top > window.innerHeight - 80) return;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        go(active + 1);
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        go(active - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active]);

  const touch = useRef<{ x: number; y: number } | null>(null);

  return (
    <section className="fw-icons" aria-labelledby="fw-icons-title">
      <div className="fw-icons-copy">
        <p className="fw-icons-pill">{it ? "Cibo e vino" : "Food & Wine"}</p>
        <h2 id="fw-icons-title">{it ? "Icone della tavola sarda" : "Icons of the Sardinian table"}</h2>
        <p className="fw-icons-lead">
          {it
            ? "Otto piatti e calici che raccontano l’isola, dal bianco di Gallura alle seadas al miele."
            : "Eight plates and glasses that tell the island, from Gallura whites to honeyed seadas."}
        </p>
        <div className="fw-icons-nav">
          <button type="button" className="fw-icons-btn" aria-label={it ? "Precedente" : "Previous"} disabled={active === 0} onClick={() => go(active - 1)}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18 9 12l6-6" /></svg>
          </button>
          <button type="button" className="fw-icons-btn" aria-label={it ? "Successivo" : "Next"} disabled={active === COUNT - 1} onClick={() => go(active + 1)}>
            <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m9 18 6-6-6-6" /></svg>
          </button>
          <p className="fw-icons-count" aria-live="polite">{active + 1} / {COUNT}</p>
        </div>
      </div>

      <div
        className="fw-icons-stage"
        onTouchStart={(event) => {
          const point = event.changedTouches[0];
          touch.current = { x: point.clientX, y: point.clientY };
        }}
        onTouchEnd={(event) => {
          const startTouch = touch.current;
          touch.current = null;
          if (!startTouch) return;
          const point = event.changedTouches[0];
          const dx = point.clientX - startTouch.x;
          const dy = point.clientY - startTouch.y;
          if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy)) return;
          go(active + (dx < 0 ? 1 : -1));
        }}
      >
        <div
          className="fw-icons-track"
          ref={trackRef}
          style={{ ["--fw-start" as string]: String(start) }}
        >
          {SPECIALTIES.map((spec) => (
            <article className="dest-card xp-card fw-icon-card" key={spec.title}>
              <div className="dest-card-photo xp-card-photo">
                <img src={spec.image} alt={spec.title} decoding="async" />
              </div>
              <div className="xp-card-blur" aria-hidden="true" />
              <div className="xp-card-shade" aria-hidden="true" />
              <div className="dest-card-top xp-card-top">
                <span className="dest-card-badge xp-card-badge">{it ? spec.type.it : spec.type.en}</span>
              </div>
              <div className="dest-card-body xp-card-body">
                <h3>{spec.title}</h3>
                <p className="dest-card-desc xp-card-desc">{it ? spec.origin.it : spec.origin.en}</p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
