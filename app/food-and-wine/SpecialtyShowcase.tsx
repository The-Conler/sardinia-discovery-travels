"use client";

import { useEffect, useRef, useState } from "react";
import { siteZoom } from "../siteZoom";
import { SPECIALTIES } from "./specialties";
import { lockMobileScrollTrigger, stablePinSpan } from "../scrollTriggerMobile";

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

function CardReveal({
  it,
  index,
  onClose,
}: {
  it: boolean;
  index: number;
  onClose: () => void;
}) {
  const spec = SPECIALTIES[index];
  return (
    <div
      className="fw-spec-reveal"
      role="button"
      tabIndex={0}
      onClick={(event) => {
        event.stopPropagation();
        onClose();
      }}
      onKeyDown={(event) => {
        if (event.key === "Enter" || event.key === " " || event.key === "Escape") {
          event.preventDefault();
          onClose();
        }
      }}
    >
      <span className="fw-spec-grain" aria-hidden="true" />
      <button
        type="button"
        className="fw-spec-close"
        aria-label={it ? "Chiudi" : "Close"}
        onClick={(event) => {
          event.stopPropagation();
          onClose();
        }}
      >
        ×
      </button>
      <div className="fw-spec-reveal-copy">
        <p className="fw-show-type">{it ? spec.type.it : spec.type.en}</p>
        <h2>{spec.title}</h2>
        <p>{it ? spec.text.it : spec.text.en}</p>
      </div>
    </div>
  );
}

export function SpecialtyShowcase({ it }: { it: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<Trigger | null>(null);
  const [progress, setProgress] = useState(0);
  const [desktop, setDesktop] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const active = clamp(Math.round(progress * (COUNT - 1)), 0, COUNT - 1);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 769px)");
    const sync = () => {
      setDesktop(mq.matches);
      setOpen(null);
    };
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
    const pinSpan = stablePinSpan(() => window.innerHeight);
    const build = () => {
      cancel();
      lockMobileScrollTrigger();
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
        end: () => "+=" + pinSpan() * 7,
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
    const trigger = triggerRef.current;
    if (!trigger) return;
    const target = trigger.start + (next / (COUNT - 1)) * (trigger.end - trigger.start);
    const smooth = smoother();
    if (smooth) smooth.scrollTo(target, true);
    else window.scrollTo({ top: target, behavior: "smooth" });
  };

  const toggle = (index: number) => {
    setOpen((current) => {
      if (current === index) return null;
      if (desktop) focusItem(index);
      return index;
    });
  };

  useEffect(() => {
    if (!desktop) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape" && open !== null) {
        event.preventDefault();
        setOpen(null);
        return;
      }
      const pin = pinRef.current;
      if (!pin) return;
      const rect = pin.getBoundingClientRect();
      if (rect.bottom < 80 || rect.top > window.innerHeight - 80) return;
      if (event.key === "ArrowRight" || event.key === "ArrowDown") {
        event.preventDefault();
        setOpen(null);
        focusItem(active + 1);
      } else if (event.key === "ArrowLeft" || event.key === "ArrowUp") {
        event.preventDefault();
        setOpen(null);
        focusItem(active - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [desktop, active, open]);

  useEffect(() => {
    if (!desktop) return;
    layoutTrack(stageRef.current, trackRef.current, progress);
  }, [desktop, progress]);

  return (
    <section
      ref={sectionRef}
      className={`fw-show${desktop ? " is-desktop" : " is-mobile"}${open !== null ? " is-open" : ""}`}
      aria-label={it ? "Specialità sarde" : "Sardinian specialties"}
    >
      <div className="fw-show-pin" ref={pinRef}>
        <div className="fw-show-stage" ref={stageRef}>
          <div className="fw-show-track" ref={trackRef}>
            {SPECIALTIES.map((spec, index) => (
              <div
                key={spec.title}
                className={`fw-spec-tile${index === active ? " is-active" : ""}${open === index ? " is-open" : ""}`}
              >
                <button
                  type="button"
                  className="fw-spec-hit"
                  onClick={() => toggle(index)}
                  aria-expanded={open === index}
                  aria-label={`${index + 1} — ${COUNT}: ${spec.title}`}
                  aria-current={index === active ? "true" : undefined}
                >
                  <img src={spec.image} alt="" decoding="async" />
                </button>
                {desktop && open === index ? <CardReveal it={it} index={index} onClose={() => setOpen(null)} /> : null}
              </div>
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
      </div>

      <div className="fw-show-list">
        {SPECIALTIES.map((spec, index) => (
          <article className={`fw-spec-card${open === index ? " is-open" : ""}`} id={`fw-spec-${index}`} key={spec.title}>
            <div className="fw-spec-photo">
              <button
                type="button"
                className="fw-spec-hit"
                onClick={() => toggle(index)}
                aria-expanded={open === index}
                aria-label={`${index + 1} — ${COUNT}: ${spec.title}`}
              >
                <img src={spec.image} alt="" decoding="async" />
              </button>
              {!desktop && open === index ? <CardReveal it={it} index={index} onClose={() => setOpen(null)} /> : <span className="fw-show-cross" aria-hidden="true">+</span>}
            </div>
            <p className="fw-show-count">{index + 1} — {COUNT}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
