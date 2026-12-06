"use client";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, TouchEvent } from "react";
import { PK } from "./copy";
import { PackageDrawer } from "./PackageDrawer";
import { PACKAGES } from "./packages";
import type { SamplePackage } from "./packages";

const FOCUS: Record<string, string> = {
  "esempio-costa-smeralda": "center 46%",
  "esempio-supramonte": "center 40%",
  "esempio-tavola-gallura": "center 72%",
  "esempio-nuraghi": "center 30%",
  "pacchetto-carnevale": "center 42%",
};

function realPhoto(pkg: SamplePackage) {
  return pkg.images.find((src) => src && !/placeholder/i.test(src)) ?? null;
}

/** Packages whose only picture is a placeholder stay out of the slideshow. Carnival leads: it is the next departure. */
const withPhoto = PACKAGES.filter((pkg) => realPhoto(pkg));
export const HERO_SLIDES = [
  ...withPhoto.filter((pkg) => pkg.slug === "pacchetto-carnevale"),
  ...withPhoto.filter((pkg) => pkg.slug !== "pacchetto-carnevale"),
];

function pad(n: number) {
  return String(n).padStart(2, "0");
}

type Split = { chars: Element[]; words: Element[]; lines: Element[]; revert: () => void };
type Gsap = {
  timeline: (opts?: object) => {
    to: (target: unknown, vars: object, pos?: number) => void;
    fromTo: (target: unknown, from: object, to: object, pos?: number) => void;
    kill: () => void;
  };
};

function libs() {
  return window as unknown as {
    gsap?: Gsap;
    SplitText?: { create: (el: Element, opts: object) => Split };
  };
}

export function PackageHero({
  lang,
  onExplore,
}: {
  lang: "it" | "en";
  onExplore: (event?: { preventDefault: () => void }) => void;
}) {
  const t = PK[lang];
  const slides = HERO_SLIDES;
  const root = useRef<HTMLElement>(null);
  const opener = useRef<HTMLElement | null>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const openRef = useRef(false);
  const gen = useRef(0);
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [reveal, setReveal] = useState(false);
  const [prog, setProg] = useState({ key: 0, delay: "0s" });
  const [motionOk, setMotionOk] = useState(true);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const cursorRef = useRef<HTMLDivElement>(null);
  const aim = useRef({ x: 0, y: 0, on: false });
  const spot = useRef({ x: 0, y: 0 });
  const [cursorOn, setCursorOn] = useState(false);
  openRef.current = drawerOpen;

  useEffect(() => {
    let frame = 0;
    const loop = () => {
      const el = cursorRef.current;
      if (el) {
        spot.current.x += (aim.current.x - spot.current.x) * 0.22;
        spot.current.y += (aim.current.y - spot.current.y) * 0.22;
        el.style.left = `${spot.current.x}px`;
        el.style.top = `${spot.current.y}px`;
      }
      frame = requestAnimationFrame(loop);
    };
    frame = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frame);
  }, []);
  const reduced = useRef(false);
  const slideToken = gen.current;

  const go = (next: number, manual: boolean) => {
    if (next === index || slides.length < 2) return;
    gen.current += 1;
    setLeaving(index);
    setReveal(true);
    setIndex(next);
    setProg((prev) => ({ key: prev.key + 1, delay: manual ? "1s" : "0s" }));
  };

  useEffect(() => {
    const ok = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    reduced.current = !ok;
    setMotionOk(ok);
  }, []);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)");
    const el = root.current;
    if (!el || !mq.matches || reduced.current) return;
    const onMove = (event: MouseEvent) => {
      const zoom = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--site-zoom")) || 1;
      const x = (event.clientX - window.innerWidth / 2) * 0.0075 / zoom;
      el.style.setProperty("--pk-px", `${x.toFixed(2)}px`);
    };
    window.addEventListener("mousemove", onMove);
    return () => window.removeEventListener("mousemove", onMove);
  }, []);

  useEffect(() => {
    let alive = true;
    let timer = 0;
    let timeline: { kill: () => void } | null = null;
    const splits: Split[] = [];
    const boot = () => {
      const { gsap, SplitText } = libs();
      if (!gsap || !SplitText) {
        timer = window.setTimeout(boot, 40);
        return;
      }
      if (!alive || reduced.current || !root.current) return;
      const host = root.current;
      let hasOut = false;
      const jobs: { sel: string; kind: "chars" | "lines" | "words"; outY: number; inY: number; stagger: number }[] = [
        { sel: ".pk-slidehero-title", kind: "chars", outY: -120, inY: 120, stagger: 0.02 },
      ];
      for (const job of jobs) {
        if (host.querySelector(`${job.sel}.is-out`)) hasOut = true;
      }
      const tl = gsap.timeline(hasOut ? { onComplete: () => { if (alive) setLeaving(null); } } : undefined);
      timeline = tl;
      for (const job of jobs) {
        const out = host.querySelector(`${job.sel}.is-out`);
        const inn = host.querySelector(`${job.sel}.is-in`);
        if (out) {
          try {
            const split = SplitText.create(out, { type: job.kind === "chars" ? "words,chars" : job.kind, mask: job.kind, wordsClass: "pk-slide-word" });
            splits.push(split);
            tl.to(split[job.kind], { yPercent: job.outY, duration: 1.2, ease: "expo.out", stagger: job.stagger }, 0);
          } catch { /* leave the outgoing text in place */ }
        }
        if (inn) {
          try {
            const split = SplitText.create(inn, { type: job.kind === "chars" ? "words,chars" : job.kind, mask: job.kind, wordsClass: "pk-slide-word" });
            splits.push(split);
            tl.fromTo(
              split[job.kind],
              { yPercent: job.inY },
              { yPercent: 0, duration: 1.2, ease: "expo.out", stagger: job.stagger },
              0.08,
            );
          } catch { /* the new text stays readable */ }
        }
      }
    };
    boot();
    return () => {
      alive = false;
      window.clearTimeout(timer);
      timeline?.kill();
      for (const split of splits) {
        try { split.revert(); } catch { /* node already gone */ }
      }
    };
  }, [index, lang]);

  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    const point = event.changedTouches[0];
    touch.current = { x: point.clientX, y: point.clientY };
  };
  const openDrawer = (from: HTMLElement) => {
    opener.current = from;
    aim.current.on = false;
    setCursorOn(false);
    setDrawerOpen(true);
  };
  const closeDrawer = () => {
    setDrawerOpen(false);
    const back = opener.current;
    opener.current = null;
    window.requestAnimationFrame(() => back?.focus());
  };

  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const start = touch.current;
    touch.current = null;
    if (!start || openRef.current) return;
    if ((event.target as HTMLElement).closest("a, button")) return;
    const point = event.changedTouches[0];
    const dx = point.clientX - start.x;
    const dy = point.clientY - start.y;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.25) return;
    const next = dx < 0 ? (index + 1) % slides.length : (index - 1 + slides.length) % slides.length;
    go(next, true);
  };

  const current = slides[index];
  const previous = leaving == null ? null : slides[leaving];
  const total = pad(slides.length);
  const copyOf = (pkg: SamplePackage) => pkg[lang];
  const advance = (event: { target: EventTarget; currentTarget: EventTarget; animationName: string }) => {
    if (event.target !== event.currentTarget) return;
    if (!String(event.animationName).includes("pk-hero-fill")) return;
    if (gen.current !== slideToken || openRef.current) return;
    go((index + 1) % slides.length, false);
  };

  const hideCursor = () => {
    aim.current.on = false;
    setCursorOn(false);
  };
  const onMouseMove = (event: ReactMouseEvent<HTMLElement>) => {
    const fine = window.matchMedia("(min-width: 1024px) and (hover: hover) and (pointer: fine)").matches;
    const target = event.target as HTMLElement;
    if (!fine || openRef.current || target.closest("a, button, .pk-slidehero-switcher, .pk-slidehero-meter, .pk-slidehero-explore")) {
      hideCursor();
      return;
    }
    const zoom = Number.parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--site-zoom")) || 1;
    const rect = event.currentTarget.getBoundingClientRect();
    const x = (event.clientX - rect.left) / zoom;
    const y = (event.clientY - rect.top) / zoom;
    if (!aim.current.on) {
      spot.current.x = x;
      spot.current.y = y;
    }
    aim.current.x = x;
    aim.current.y = y;
    aim.current.on = true;
    setCursorOn(true);
  };

  const onHeroClick = (event: ReactMouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("a, button")) return;
    if (openRef.current) {
      closeDrawer();
      return;
    }
    openDrawer(event.currentTarget);
  };

  return (
    <section
      ref={root}
      className={`pk-slidehero${drawerOpen ? " is-open" : ""}${cursorOn ? " is-cursor" : ""}`}
      data-st-01="parallax"
      data-st-y="300"
      data-st-opacity="0.5"
      aria-roledescription="carousel"
      aria-label={t.nav}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
      onMouseMove={onMouseMove}
      onMouseLeave={hideCursor}
      onClick={onHeroClick}
    >
      <div className="pk-slidehero-media" aria-hidden="true">
        {slides.map((pkg, i) => {
          const on = i === index;
          const leave = i === leaving;
          if (!on && !leave) return null;
          const src = realPhoto(pkg);
          if (!src) return null;
          return (
            <div key={pkg.slug} className={`pk-slidehero-bg${on ? " is-on" : ""}${on && reveal ? " is-reveal" : ""}${leave ? " is-leaving" : ""}`}>
              <div className="pk-slidehero-photo">
                <img src={src} alt="" style={{ objectPosition: FOCUS[pkg.slug] ?? "center" }} />
              </div>
            </div>
          );
        })}
      </div>
      <div className="pk-slidehero-shade" aria-hidden="true" />
      <div className="pk-slidehero-ui">
        <div className="pk-slidehero-titlewrap">
          <div className="pk-slidehero-titles">
            {previous ? (
              <p className="pk-slidehero-title is-out" aria-hidden="true">{copyOf(previous).title}</p>
            ) : null}
            <h1 className="pk-slidehero-title is-in" key={`${current.slug}-${lang}`}>{copyOf(current).title}</h1>
          </div>
          <div className="pk-slidehero-meter">
            <p className="pk-slidehero-count" aria-hidden="true">
              <span>{pad(index + 1)}</span>
              <span className="pk-slidehero-count-muted"> — {total}</span>
            </p>
            <div className="pk-slidehero-segs" aria-hidden="true">
              {slides.map((pkg, i) => (
                <span key={pkg.slug} className={i === index ? "is-on" : ""}>
                  {i === index ? (
                    motionOk ? (
                      <i key={prog.key} style={{ animationDelay: prog.delay }} onAnimationEnd={advance} />
                    ) : <i className="is-full" />
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        </div>
        <div className="pk-slidehero-bottom">
          <div className="pk-slidehero-copy">
            <div className="pk-slidehero-explore">
              <a href="#pk-packages" onClick={onExplore}>
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M4 7h16M4 12h16M4 17h12" />
                </svg>
                <span>{t.heroCta}</span>
              </a>
              <button
                type="button"
                className="pk-slidehero-go"
                aria-expanded={drawerOpen}
                aria-label={`${t.peek} ${copyOf(current).title}`}
                onClick={(event) => { event.stopPropagation(); openDrawer(event.currentTarget); }}
              >
                <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14" /><path d="m13 6 6 6-6 6" /></svg>
              </button>
            </div>
            <p className="pk-slidehero-desc" key={`desc-${current.slug}-${lang}`}>{copyOf(current).intro}</p>
          </div>
          <div className="pk-slidehero-switcher">
            <div className="pk-slidehero-thumbs" role="tablist" aria-label={t.nav}>
              {slides.map((pkg, i) => (
                <button
                  key={pkg.slug}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={copyOf(pkg).title}
                  className={i === index ? "is-on" : ""}
                  onClick={() => go(i, true)}
                >
                  <span className="pk-slidehero-num">{pad(i + 1)}.</span>
                  <img src={realPhoto(pkg) ?? ""} alt="" style={{ objectPosition: FOCUS[pkg.slug] ?? "center" }} />
                </button>
              ))}
            </div>
            <div className="pk-slidehero-thumbline" aria-hidden="true" />
          </div>
        </div>
      </div>
      <div ref={cursorRef} className={`pk-slidehero-cursor${cursorOn ? " is-on" : ""}`} aria-hidden="true">{t.peek}</div>
      {drawerOpen ? <PackageDrawer pkg={current} lang={lang} onClose={closeDrawer} /> : null}
    </section>
  );
}
