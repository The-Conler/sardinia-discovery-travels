"use client";

import { UiArrow } from "../UiGlyph";

import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { PK } from "./copy";
import { DURATIONS, PACKAGES, THEMES, ZONES, durationBand, packageNights } from "./packages";
import type { DurationId, ThemeId, ZoneId } from "./packages";
import { useSiteLang } from "../siteLang";
import { PackageHero } from "./PackageHero";
import { PackageHow } from "./PackageHow";
import { PackageExamples } from "./PackageStories";
import { sectionTransition01 } from "./sectionTransition01";
import { PackageMobileList } from "./PackageMobileList";
import { MobileOpening, openingMatches } from "../MobileOpening";
import "./packages-mobile.css";

export function PackagesView() {
  const lang = useSiteLang();
  const t = PK[lang];
  const root = useRef<HTMLDivElement>(null);
  const [inCollection, setInCollection] = useState(false);
  const [overFooter, setOverFooter] = useState(false);
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [duration, setDuration] = useState<DurationId | "all">("all");
  const [zone, setZone] = useState<ZoneId | "all">("all");
  const [theme, setTheme] = useState<ThemeId | "all">("all");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [query, setQuery] = useState("");

  const list = useMemo(() => PACKAGES.filter((p) => {
    if (duration !== "all" && !packageNights(p).some((nights) => durationBand(nights) === duration)) return false;
    if (zone !== "all" && p.zone !== zone) return false;
    if (theme !== "all" && p.theme !== theme) return false;
    return true;
  }), [duration, zone, theme]);

  useEffect(() => {
    const el = root.current?.querySelector(".pk-slidehero");
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) setFiltersOpen(false);
    }, { rootMargin: "-72px 0px 0px 0px", threshold: 0 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useLayoutEffect(() => {
    const main = root.current?.closest("main");
    if (!main) return;
    let ctx: { revert: () => void } | undefined;
    let cancelled = false;
    const start = () => {
      if (cancelled || ctx) return false;
      // Only the CDN GSAP that owns ScrollSmoother. The bundled copy's
      // ScrollTrigger is a different plugin, so a tween on the wrong one
      // warns "Missing plugin: scrollTrigger" and runs immediately.
      const hosted = window as unknown as {
        gsap?: { registerPlugin: (...p: unknown[]) => void; context: (fn: () => void, scope?: Element) => { revert: () => void } };
        ScrollTrigger?: { refresh: () => void };
      };
      if (!hosted.gsap || !hosted.ScrollTrigger) return false;
      hosted.gsap.registerPlugin(hosted.ScrollTrigger);
      ctx = hosted.gsap.context(() => {
        sectionTransition01(main);
      }, main);
      hosted.ScrollTrigger.refresh();
      return true;
    };
    let tries = 0;
    const boot = window.setInterval(() => {
      tries += 1;
      const pluginsReady = Boolean((window as unknown as { gsap?: unknown; ScrollTrigger?: unknown }).gsap)
        && Boolean((window as unknown as { ScrollTrigger?: unknown }).ScrollTrigger);
      const scrollerReady = (window as unknown as { ScrollSmoother?: { get?: () => unknown } }).ScrollSmoother?.get?.()
        || !document.getElementById("smooth-wrapper");
      if ((!pluginsReady || !scrollerReady) && tries <= 40) return;
      window.clearInterval(boot);
      start();
    }, 40);
    return () => {
      cancelled = true;
      window.clearInterval(boot);
      ctx?.revert();
    };
  }, []);

  useEffect(() => {
    const section = document.getElementById("pk-packages");
    if (!section) return;
    // The hero stays pinned over the start of the collection, so the bar
    // follows the collection itself: on once the collection reaches the top,
    // off once its bottom rises to the bar and How it works is underneath.
    let frame = 0;
    const update = () => {
      const r = section.getBoundingClientRect();
      const edge = 96;
      setInCollection(r.top < edge && r.bottom > edge + 72);
    };
    const onScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true, capture: true });
    const scroller = document.getElementById("smooth-wrapper");
    scroller?.addEventListener("scroll", onScroll, { passive: true });
    type ST = { addEventListener: (t: string, fn: () => void) => void; removeEventListener: (t: string, fn: () => void) => void };
    let scrollTrigger: ST | undefined;
    const attach = () => {
      const next = (window as unknown as { ScrollTrigger?: ST }).ScrollTrigger;
      if (!next || scrollTrigger) return;
      scrollTrigger = next;
      next.addEventListener("scroll", onScroll);
    };
    attach();
    const boot = window.setInterval(() => {
      attach();
      if (scrollTrigger) window.clearInterval(boot);
    }, 40);
    const io = new IntersectionObserver(onScroll);
    io.observe(section);
    return () => {
      cancelAnimationFrame(frame);
      window.clearInterval(boot);
      window.removeEventListener("scroll", onScroll, true);
      scroller?.removeEventListener("scroll", onScroll);
      scrollTrigger?.removeEventListener("scroll", onScroll);
      io.disconnect();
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
  const bar = inCollection && !overFooter && typeof document !== "undefined" ? createPortal(stuckBar, document.body) : null;

  return (
    <div className="pk-page" ref={root}>
      <MobileOpening
        photo="/pacchetti/carnevale-barbaricino.webp"
        photoAlt={lang === "it" ? "Pacchetti in Sardegna" : "Sardinia packages"}
        kicker={lang === "it" ? "Esplora" : "Explore"}
        title={lang === "it" ? "Pacchetti" : "Packages"}
        prompt={lang === "it" ? "Quale viaggio cerchi?" : "Which trip are you looking for?"}
        searchLabel={lang === "it" ? "Cerca pacchetti" : "Search packages"}
        open={sheetOpen}
        onOpen={() => setSheetOpen(true)}
        onClose={() => setSheetOpen(false)}
        sheetLabel={lang === "it" ? "Cerca" : "Search"}
        closeLabel={lang === "it" ? "Chiudi" : "Close"}
        results={PACKAGES.map((pkg) => ({
          id: pkg.slug,
          title: pkg[lang === "it" ? "it" : "en"].title,
          detail: pkg[lang === "it" ? "it" : "en"].intro,
          href: `${lang === "it" ? "/pacchetti" : "/packages"}/${pkg.slug}`,
          haystack: `${pkg.en.title} ${pkg.it.title} ${pkg.en.intro} ${pkg.it.intro}`,
        }))}
        resultsTarget="pk-packages"
        query={query}
        onQuery={setQuery}
        it={lang === "it"}
        status={{
          count: PACKAGES.filter((pkg) => openingMatches(`${pkg.en.title} ${pkg.it.title} ${pkg.en.intro} ${pkg.it.intro}`, query)).length,
          active: Boolean(query.trim()),
          onReset: () => setQuery(""),
        }}
      />
      <PackageHero lang={lang} onExplore={explorePackages} />

      {bar}

      <PackageExamples lang={lang} />

      <PackageMobileList lang={lang === "it" ? "it" : "en"} query={query} />

      <PackageHow lang={lang} />
      <a className="pk-mobile-custom" href="/plan-your-trip">{lang === "it" ? "Pianifica un viaggio su misura" : "Plan a custom trip"} <UiArrow /></a>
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
