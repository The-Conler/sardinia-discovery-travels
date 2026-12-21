"use client";

import { useEffect, useRef, useState } from "react";
import { siteZoom } from "../siteZoom";
import { SPECIALTIES } from "./specialties";

const COUNT = SPECIALTIES.length;

function clamp(n: number, min: number, max: number) {
  return Math.min(max, Math.max(min, n));
}

type Trigger = {
  start: number;
  end: number;
  kill: () => void;
};

function smoother() {
  return (window as unknown as {
    ScrollSmoother?: { get?: () => { scrollTo: (value: number, smooth?: boolean) => void } | undefined };
  }).ScrollSmoother?.get?.();
}

function layoutTrack(stage: HTMLDivElement | null, track: HTMLDivElement | null, progress: number) {
  if (!stage || !track) return;
  const tiles = [...track.querySelectorAll<HTMLElement>(".fw-spec-tile")];
  if (!tiles.length) return;
  const zoom = siteZoom();
  const center = progress * (COUNT - 1);
  const leftIndex = Math.floor(center);
  const rightIndex = Math.min(COUNT - 1, leftIndex + 1);
  const mix = center - leftIndex;
  const stageRect = stage.getBoundingClientRect();
  const leftRect = tiles[leftIndex].getBoundingClientRect();
  const rightRect = tiles[rightIndex].getBoundingClientRect();
  const tileCenter = (leftRect.left + leftRect.width / 2) * (1 - mix) + (rightRect.left + rightRect.width / 2) * mix;
  const stageCenter = stageRect.left + stageRect.width / 2;
  const current = new DOMMatrixReadOnly(getComputedStyle(track).transform).m41;
  const next = current + (stageCenter - tileCenter) / zoom;
  track.style.transform = `translate3d(${next}px, 0, 0)`;
  if (Math.abs(stageCenter - tileCenter) > 1.5) {
    const stageRect2 = stage.getBoundingClientRect();
    const leftRect2 = tiles[leftIndex].getBoundingClientRect();
    const rightRect2 = tiles[rightIndex].getBoundingClientRect();
    const tileCenter2 = (leftRect2.left + leftRect2.width / 2) * (1 - mix) + (rightRect2.left + rightRect2.width / 2) * mix;
    const stageCenter2 = stageRect2.left + stageRect2.width / 2;
    const current2 = new DOMMatrixReadOnly(getComputedStyle(track).transform).m41;
    track.style.transform = `translate3d(${current2 + (stageCenter2 - tileCenter2) / zoom}px, 0, 0)`;
  }
  tiles.forEach((node, index) => {
    const img = node.querySelector("img");
    if (!img) return;
    const shift = (index - center) * 18;
    img.style.transform = `translate3d(${shift}px, 0, 0) scale(1.25)`;
  });
}

export function SpecialtyShowcase({ it }: { it: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<Trigger | null>(null);
  const [progress, setProgress] = useState(0);
  const [desktop, setDesktop] = useState(false);
  const active = clamp(Math.round(progress * (COUNT - 1)), 0, COUNT - 1);
  const item = SPECIALTIES[active];

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 769px)");
    const sync = () => setDesktop(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!desktop) {
      setProgress(0);
      return;
    }
    const pin = pinRef.current;
    if (!pin) return;
    let cancel = () => {};
    let frame = 0;
    const build = () => {
      cancel();
      const ScrollTrigger = (window as unknown as {
        ScrollTrigger?: {
          create: (vars: Record<string, unknown>) => Trigger;
          refresh: () => void;
        };
      }).ScrollTrigger;
      const gsap = (window as unknown as { gsap?: unknown }).gsap;
      if (!gsap || !ScrollTrigger) {
        frame = window.requestAnimationFrame(build);
        return;
      }
      const trigger = ScrollTrigger.create({
        trigger: pin,
        start: "top top",
        end: () => "+=" + window.innerHeight * 7,
        pin: true,
        pinSpacing: true,
        anticipatePin: 1,
        invalidateOnRefresh: true,
        onUpdate: (self: { progress: number }) => {
          setProgress(self.progress);
          layoutTrack(stageRef.current, trackRef.current, self.progress);
        },
      });
      triggerRef.current = trigger;
      ScrollTrigger.refresh();
      layoutTrack(stageRef.current, trackRef.current, 0);
      cancel = () => {
        trigger.kill();
        triggerRef.current = null;
      };
    };
    const boot = () => {
      const w = window as unknown as { gsap?: unknown; ScrollTrigger?: unknown; ScrollSmoother?: { get?: () => unknown } };
      const smootherReady = !document.getElementById("smooth-wrapper") || w.ScrollSmoother?.get?.();
      if (w.gsap && w.ScrollTrigger && smootherReady) build();
      else frame = window.requestAnimationFrame(boot);
    };
    boot();
    const onResize = () => {
      layoutTrack(stageRef.current, trackRef.current, triggerRef.current ? progress : 0);
    };
    window.addEventListener("resize", onResize);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", onResize);
      cancel();
    };
  }, [desktop]);

  const focusItem = (index: number) => {
    const next = clamp(index, 0, COUNT - 1);
    if (!desktop) {
      document.getElementById(`fw-spec-${next}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
      return;
    }
    const trigger = triggerRef.current;
    if (!trigger) return;
    const target = trigger.start + (next / (COUNT - 1)) * (trigger.end - trigger.start);
    const smooth = smoother();
    if (smooth) smooth.scrollTo(target, true);
    else window.scrollTo({ top: target, behavior: "smooth" });
  };

  useEffect(() => {
    if (!desktop) return;
    const onKey = (event: KeyboardEvent) => {
      const pin = pinRef.current;
      if (!pin) return;
      const rect = pin.getBoundingClientRect();
      if (rect.bottom < 80 || rect.top > window.innerHeight - 80) return;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        focusItem(active + 1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        focusItem(active - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [desktop, active]);

  useEffect(() => {
    if (!desktop) return;
    layoutTrack(stageRef.current, trackRef.current, progress);
  }, [desktop, progress]);

  return (
    <section
      ref={sectionRef}
      className={`fw-show${desktop ? " is-desktop" : " is-mobile"}`}
      aria-label={it ? "Specialità sarde" : "Sardinian specialties"}
    >
      <div className="fw-show-pin" ref={pinRef}>
        <div className="fw-show-stage" ref={stageRef}>
          <div className="fw-show-track" ref={trackRef}>
            {SPECIALTIES.map((spec, index) => (
              <button
                key={spec.title}
                type="button"
                className={`fw-spec-tile${index === active ? " is-active" : ""}`}
                onClick={() => focusItem(index)}
                aria-label={`${index + 1} — ${COUNT}: ${spec.title}`}
                aria-current={index === active ? "true" : undefined}
              >
                <img src={spec.image} alt={spec.title} decoding="async" />
              </button>
            ))}
          </div>
          <span className="fw-show-cross" aria-hidden="true">+</span>
          <p className="fw-show-count" aria-live="polite">
            <span className="fw-show-roll">
              <span key={active} className="fw-show-num">{active + 1}</span>
            </span>
            <span className="fw-show-total">— {COUNT}</span>
          </p>
        </div>
        <div className="fw-show-copy">
          <p className="fw-show-type">{it ? item.type.it : item.type.en}</p>
          <h2>{item.title}</h2>
          <p>{it ? item.text.it : item.text.en}</p>
        </div>
      </div>

      <div className="fw-show-list">
        {SPECIALTIES.map((spec, index) => (
          <article className="fw-spec-card" id={`fw-spec-${index}`} key={spec.title}>
            <div className="fw-spec-photo">
              <img src={spec.image} alt={spec.title} decoding="async" />
              <span className="fw-show-cross" aria-hidden="true">+</span>
            </div>
            <p className="fw-show-count">{index + 1} — {COUNT}</p>
            <p className="fw-show-type">{it ? spec.type.it : spec.type.en}</p>
            <h2>{spec.title}</h2>
            <p>{it ? spec.text.it : spec.text.en}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
