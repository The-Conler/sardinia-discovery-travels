"use client";

import { UiArrow } from "../UiGlyph";

import { useEffect, useRef, useState } from "react";
import type { MouseEvent as ReactMouseEvent, TouchEvent } from "react";
import { PK } from "./copy";
import { StockMark } from "../stock/StockLabel";
import { HERO_FOCUS, PACKAGES, packageFare, packagePrice, packageStay } from "./packages";
import { packagePhotoAlt, packagePhotoSrcSet } from "./packagePhoto";
import type { SamplePackage } from "./packages";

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

type FactIcon = "calendar" | "moon" | "people" | "euro";

/** Dates and duration, and only when that package already has the value. */
function heroFacts(pkg: SamplePackage, lang: "it" | "en") {
  const dates = pkg.dates.map((item) => item[lang]).filter(Boolean);
  const rows: { icon: FactIcon; text: string }[] = [];
  if (dates.length) rows.push({ icon: "calendar", text: dates.join(" · ") });
  if (pkg.days > 0 || pkg.nights > 0) rows.push({ icon: "moon", text: pkg.stay ? packageStay(pkg, lang) : PK[lang].nights(pkg.days, pkg.nights) });
  if (packageFare(pkg, lang)) rows.push({ icon: "euro", text: packageFare(pkg, lang)! });
  else if (pkg.priceFrom != null) rows.push({ icon: "euro", text: pkg.slug === "pacchetto-carnevale" ? `${packagePrice(pkg.priceFrom)} ${PK[lang].per}` : `${PK[lang].from} ${packagePrice(pkg.priceFrom)} ${PK[lang].per}` });
  return rows;
}

function FactIcon({ name }: { name: FactIcon }) {
  const svg = { viewBox: "0 0 24 24", width: 16, height: 16, fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "calendar") return <svg {...svg}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>;
  if (name === "moon") return <svg {...svg}><path d="M21 14.5A8.5 8.5 0 1 1 9.5 3 7 7 0 0 0 21 14.5z" /></svg>;
  if (name === "euro") return <svg {...svg}><path d="M18 7.5A6.5 6.5 0 1 0 18 16.5" /><path d="M5 10.5h9M5 13.5h9" /></svg>;
  return <svg {...svg}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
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
  const touch = useRef<{ x: number; y: number } | null>(null);
  const openRef = useRef(false);
  const gen = useRef(0);
  const [index, setIndex] = useState(() => {
    const opening = HERO_SLIDES.findIndex((pkg) => pkg.slug === "esempio-supramonte");
    return opening >= 0 ? opening : 0;
  });
  const [leaving, setLeaving] = useState<number | null>(null);
  const [reveal, setReveal] = useState(false);
  const [prog, setProg] = useState({ key: 0, delay: "0s" });
  const [motionOk, setMotionOk] = useState(true);
  openRef.current = false;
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
  const packageHref = `/pacchetti/${current.slug}`;
  const previous = leaving == null ? null : slides[leaving];
  const total = pad(slides.length);
  const copyOf = (pkg: SamplePackage) => pkg[lang];
  const advance = (event: { target: EventTarget; currentTarget: EventTarget; animationName: string }) => {
    if (event.target !== event.currentTarget) return;
    if (!String(event.animationName).includes("pk-hero-fill")) return;
    if (gen.current !== slideToken || openRef.current) return;
    go((index + 1) % slides.length, false);
  };

  const onHeroClick = (event: ReactMouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement;
    if (target.closest("a, button")) return;
    window.location.assign(packageHref);
  };

  return (
    <section
      ref={root}
      className="pk-slidehero"
      aria-roledescription="carousel"
      aria-label={t.nav}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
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
                <img src={src} srcSet={packagePhotoSrcSet(src)} sizes={packagePhotoSrcSet(src) ? "100vw" : undefined} alt={packagePhotoAlt(src, lang) || "Sardinia travel photo"} style={{ objectPosition: HERO_FOCUS[pkg.slug] ?? "center" }} />
                {on ? <StockMark src={src} corner="right" /> : null}
              </div>
            </div>
          );
        })}
      </div>
      <div className="pk-slidehero-shade" aria-hidden="true" />
      <div className="pk-slidehero-ui">
        <div className="pk-slidehero-meter">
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
        <div className="pk-slidehero-copy">
          <p className="pk-slidehero-kicker">{t.heroEyebrow}</p>
          <div className="pk-slidehero-titles">
            {previous ? (
              <p className="pk-slidehero-title is-out" aria-hidden="true">{copyOf(previous).title}</p>
            ) : null}
            <h1 className="pk-slidehero-title is-in" key={`${current.slug}-${lang}`}>{copyOf(current).title}</h1>
          </div>
          <p className="pk-slidehero-desc" key={`desc-${current.slug}-${lang}`}>{copyOf(current).intro}</p>
          {heroFacts(current, lang).length > 0 ? (
            <ul className="pk-slidehero-meta">
              {heroFacts(current, lang).map((fact) => (
                <li key={fact.icon}><FactIcon name={fact.icon} /><span>{fact.text}</span></li>
              ))}
            </ul>
          ) : null}
          <p className="pk-slidehero-note">{t.sampleLine}</p>
          <div className="pk-slidehero-actions">
            <a className="pk-slidehero-btn is-fill" href={packageHref}>{t.viewTrip} <UiArrow /></a>
            <a className="pk-slidehero-btn is-line" href="#pk-packages" onClick={onExplore}>{t.allPackages}</a>
          </div>
        </div>
        <div className="pk-slidehero-rail">
          <p className="pk-slidehero-count">
            <span>{pad(index + 1)}</span>
            <span className="pk-slidehero-count-muted"> / {total}</span>
          </p>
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
                <span className="pk-slidehero-num" aria-hidden="true">{pad(i + 1)}</span>
                <img src={realPhoto(pkg) ?? ""} alt="Sardinia travel photo" style={{ objectPosition: HERO_FOCUS[pkg.slug] ?? "center" }} />
              </button>
            ))}
          </div>
          <div className="pk-slidehero-arrows">
            <button type="button" className="pk-slidehero-arrow" aria-label={t.prevSlide} onClick={() => go((index - 1 + slides.length) % slides.length, true)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6l-6 6 6 6" /></svg>
            </button>
            <button type="button" className="pk-slidehero-arrow" aria-label={t.nextSlide} onClick={() => go((index + 1) % slides.length, true)}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" /></svg>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
