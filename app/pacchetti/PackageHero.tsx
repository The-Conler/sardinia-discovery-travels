"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import type { TouchEvent } from "react";
import { PK } from "./copy";
import { PACKAGES, ZONES } from "./packages";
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
  const thumbs = useRef<HTMLDivElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);
  const gen = useRef(0);
  const [index, setIndex] = useState(0);
  const [leaving, setLeaving] = useState<number | null>(null);
  const [reveal, setReveal] = useState(false);
  const [prog, setProg] = useState({ key: 0, delay: "0s" });
  const [mark, setMark] = useState({ left: 0, width: 0 });
  const [motionOk, setMotionOk] = useState(true);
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
        { sel: ".pk-slidehero-loc", kind: "words", outY: -120, inY: 120, stagger: 0.08 },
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

  useLayoutEffect(() => {
    const row = thumbs.current;
    const btn = row?.querySelectorAll<HTMLButtonElement>("button")[index];
    if (!btn) return;
    setMark({ left: btn.offsetLeft, width: btn.offsetWidth });
  }, [index, lang, slides.length]);

  useEffect(() => {
    const row = thumbs.current;
    if (!row) return;
    const measure = () => {
      const btn = row.querySelectorAll<HTMLButtonElement>("button")[index];
      if (!btn) return;
      setMark({ left: btn.offsetLeft, width: btn.offsetWidth });
    };
    const ro = new ResizeObserver(measure);
    ro.observe(row);
    return () => ro.disconnect();
  }, [index]);

  const onTouchStart = (event: TouchEvent<HTMLElement>) => {
    const point = event.changedTouches[0];
    touch.current = { x: point.clientX, y: point.clientY };
  };
  const onTouchEnd = (event: TouchEvent<HTMLElement>) => {
    const start = touch.current;
    touch.current = null;
    if (!start) return;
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
  const placeOf = (pkg: SamplePackage) => (pkg.zone ? ZONES.find((z) => z.id === pkg.zone)?.[lang] ?? "" : "");

  return (
    <section
      ref={root}
      className="pk-slidehero"
      aria-roledescription="carousel"
      aria-label={t.nav}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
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
          {previous ? (
            <p className="pk-slidehero-title is-out" aria-hidden="true">{copyOf(previous).title}</p>
          ) : null}
          <h1 className="pk-slidehero-title is-in" key={`${current.slug}-${lang}`}>{copyOf(current).title}</h1>
        </div>
        <div className="pk-slidehero-bar">
          <a className="pk-slidehero-explore" href="#pk-packages" onClick={onExplore}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M4 7h16M4 12h16M4 17h12" />
            </svg>
            {t.heroCta}
          </a>
          <div className="pk-slidehero-meta">
            {placeOf(current) || (previous && placeOf(previous)) ? (
              <p className="pk-slidehero-locwrap">
                {previous && placeOf(previous) ? (
                  <span className="pk-slidehero-loc is-out" aria-hidden="true">{placeOf(previous)}</span>
                ) : null}
                {placeOf(current) ? <span className="pk-slidehero-loc is-in" key={`loc-${current.slug}-${lang}`}>{placeOf(current)}</span> : null}
              </p>
            ) : null}
            {placeOf(current) ? <span className="pk-slidehero-dash" aria-hidden="true" /> : null}
            <p className="pk-slidehero-count" aria-hidden="true">
              <span>{pad(index + 1)}</span>
              <span className="pk-slidehero-count-muted"> — {total}</span>
            </p>
          </div>
        </div>
        <div className="pk-slidehero-bottom">
          <div className="pk-slidehero-descwrap">
            <p className="pk-slidehero-desc" key={`desc-${current.slug}-${lang}`}>{copyOf(current).intro}</p>
          </div>
          <div className="pk-slidehero-switcher">
            <div className="pk-slidehero-thumbs" ref={thumbs} role="tablist" aria-label={t.nav}>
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
            <div className="pk-slidehero-progress" aria-hidden="true">
              <span className="pk-slidehero-seg" style={{ width: mark.width, transform: `translateX(${mark.left}px)` }}>
                {motionOk ? (
                  <i
                    key={prog.key}
                    style={{ animationDelay: prog.delay }}
                    onAnimationEnd={(event) => {
                      if (event.target !== event.currentTarget) return;
                      if (!String(event.animationName).includes("pk-hero-fill")) return;
                      if (gen.current !== slideToken) return;
                      go((index + 1) % slides.length, false);
                    }}
                  />
                ) : <i className="is-full" />}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
