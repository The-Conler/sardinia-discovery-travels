"use client";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";
import { createPortal } from "react-dom";
import { PK } from "./copy";
import { DURATIONS, PACKAGES, THEMES, ZONES, durationBand } from "./packages";
import type { DurationId, ThemeId, ZoneId } from "./packages";
import { useSiteLang } from "../siteLang";
import { PackageHero } from "./PackageHero";
import { PackageExamples } from "./PackageStories";
import { sectionTransition01 } from "./sectionTransition01";

export function PackagesView() {
  const lang = useSiteLang();
  const t = PK[lang];
  const root = useRef<HTMLDivElement>(null);
  const [stuck, setStuck] = useState(false);
  const [overFooter, setOverFooter] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [duration, setDuration] = useState<DurationId | "all">("all");
  const [zone, setZone] = useState<ZoneId | "all">("all");
  const [theme, setTheme] = useState<ThemeId | "all">("all");

  const list = useMemo(() => PACKAGES.filter((p) => {
    if (duration !== "all" && durationBand(p.nights) !== duration) return false;
    if (zone !== "all" && p.zone !== zone) return false;
    if (theme !== "all" && p.theme !== theme) return false;
    return true;
  }), [duration, zone, theme]);

  useEffect(() => {
    const el = root.current?.querySelector(".pk-slidehero");
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      const next = !entry.isIntersecting;
      setStuck(next);
      if (!next) setFiltersOpen(false);
    }, { rootMargin: "-72px 0px 0px 0px", threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useLayoutEffect(() => {
    const main = root.current?.closest("main");
    if (!main) return;
    let ctx: gsap.Context | undefined;
    let cancelled = false;
    const start = () => {
      if (cancelled || ctx) return;
      const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTop: (v?: number) => number; wrapper: () => Element } | undefined } }).ScrollSmoother?.get?.();
      if (smoother) {
        const scroller = smoother.wrapper();
        ScrollTrigger.scrollerProxy(scroller, {
          scrollTop(value) {
            if (arguments.length) smoother.scrollTop(value);
            return smoother.scrollTop();
          },
          getBoundingClientRect() {
            return { top: 0, left: 0, width: window.innerWidth, height: window.innerHeight, bottom: window.innerHeight, right: window.innerWidth };
          },
        });
        ScrollTrigger.defaults({ scroller });
      }
      ctx = gsap.context(() => {
        sectionTransition01(main);
      }, main);
      ScrollTrigger.refresh();
    };
    let tries = 0;
    const boot = window.setInterval(() => {
      tries += 1;
      const ready = (window as unknown as { ScrollSmoother?: { get?: () => unknown } }).ScrollSmoother?.get?.()
        || !document.getElementById("smooth-wrapper")
        || tries > 40;
      if (!ready) return;
      window.clearInterval(boot);
      start();
    }, 40);
    return () => {
      cancelled = true;
      window.clearInterval(boot);
      ctx?.revert();
      ScrollTrigger.getAll().forEach((trigger) => {
        const target = trigger.trigger;
        if (target instanceof Element && main.contains(target)) trigger.kill();
      });
    };
  }, []);

  useEffect(() => {
    const footer = document.querySelector("footer");
    if (!footer) return;
    const io = new IntersectionObserver(([entry]) => setOverFooter(entry.isIntersecting), { threshold: 0 });
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  function explorePackages(event?: { preventDefault: () => void }) {
    event?.preventDefault();
    const el = document.getElementById("pk-packages");
    const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo: (target: Element, smooth: boolean, pos: string) => void } | undefined } }).ScrollSmoother?.get?.();
    if (smoother && el) smoother.scrollTo(el, true, "top 80px");
    else el?.scrollIntoView({ behavior: "smooth", block: "start" });
  }
  const stuckBar = (
    <div className={`pk-search is-stuck${filtersOpen ? " is-open" : ""}${overFooter ? " is-hidden" : ""}`}>
      <div className="pk-search-card">
        <button type="button" className="pk-filters-toggle trip-tab" aria-expanded={filtersOpen} onClick={() => setFiltersOpen((open) => !open)}>
          {t.filters}
        </button>
        {!filtersOpen ? (
          <p className="pk-filter-summary">
            {t.duration}: {duration === "all" ? t.summaryAll.duration : DURATIONS.find((d) => d.id === duration)?.[lang]}
            {" · "}
            {t.zone}: {zone === "all" ? t.summaryAll.zone : ZONES.find((z) => z.id === zone)?.[lang]}
            {" · "}
            {t.theme}: {theme === "all" ? t.summaryAll.theme : THEMES.find((th) => th.id === theme)?.[lang]}
          </p>
        ) : (
          <>
            <Filter label={t.duration} value={duration} onChange={setDuration} options={[{ id: "all" as const, label: t.all }, ...DURATIONS.map((d) => ({ id: d.id, label: d[lang] }))]} />
            <Filter label={t.zone} value={zone} onChange={setZone} options={[{ id: "all" as const, label: t.all }, ...ZONES.map((z) => ({ id: z.id, label: z[lang] }))]} />
            <Filter label={t.theme} value={theme} onChange={setTheme} options={[{ id: "all" as const, label: t.all }, ...THEMES.map((th) => ({ id: th.id, label: th[lang] }))]} />
          </>
        )}
      </div>
    </div>
  );
  const bar = stuck && typeof document !== "undefined" ? createPortal(stuckBar, document.body) : null;

  return (
    <div className="pk-page" ref={root}>
      <PackageHero lang={lang} onExplore={explorePackages} />

      {bar}

      <PackageExamples lang={lang} />

      <section className="pk-works" aria-labelledby="pk-works-title">
        <div className="pk-works-head">
          <p className="pk-works-label">{t.nav}</p>
          <h2 id="pk-works-title">{t.why}</h2>
        </div>
        <ol className="pk-works-row">
          {t.whyItems.map((item, index) => (
            <li className="pk-works-card" key={item.title}>
              <div className="pk-works-top">
                <span className="pk-works-n" aria-hidden="true">{index + 1}</span>
                <h3 className="pk-works-title">{item.title}</h3>
              </div>
              <p className="pk-works-text">{item.text}</p>
              <span className="pk-works-glow" aria-hidden="true" />
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
}

function Filter<T extends string>({ label, value, onChange, options }: { label: string; value: T; onChange: (v: T) => void; options: { id: T; label: string }[] }) {
  return (
    <div className="pk-filter">
      <span>{label}</span>
      <div className="pk-chips" role="radiogroup" aria-label={label}>
        {options.map((o) => (
          <button key={o.id} type="button" role="radio" aria-checked={value === o.id} className={`pk-chip trip-tab${value === o.id ? " is-on is-active" : ""}`} onClick={() => onChange(o.id)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}
