"use client";

import { UiArrow } from "../UiGlyph";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { galleryArrow, modalGalleryOpen } from "../galleryKey";
import { PK } from "./copy";
import { PACKAGES, THEMES, ZONES, packageFare, packagePrice, packageStay } from "./packages";
import type { SamplePackage } from "./packages";
import { HIcon } from "../hotels/icons";
import { StockLabel } from "../stock/StockLabel";
import { isStockPhoto, packageStock } from "../stock/slots";
import { packagePhotoAlt, packagePhotoSrcSet } from "./packagePhoto";
import { toggleBasket, useBasket } from "../basket/store";
import { basketCopy } from "../basket/copy";

const THEME_ICON = {
  mare: "waves",
  natura: "mountain",
  enogastronomia: "wine",
  cultura: "landmark",
} as const;

const FOCUS: Record<string, string> = {
  "esempio-costa-smeralda": "center 46%",
  "esempio-supramonte": "center 40%",
  "esempio-tavola-gallura": "center 72%",
  "esempio-nuraghi": "center 30%",
  "pacchetto-carnevale": "center 30%",
  "hike-and-history": "68% 52%",
  "coastal-explorer-west-coast-cycling": "38% 82%",
};

/** Sample trips that were shown as placeholder cards. They stay out of the collection carousel. */
const PLACEHOLDER_SLUGS = new Set([
  "esempio-costa-smeralda",
  "esempio-supramonte",
  "esempio-tavola-gallura",
  "esempio-nuraghi",
]);

type Gsap = {
  to: (target: object, vars: object) => { kill: () => void };
  set: (target: object, vars: object) => void;
  killTweensOf: (target: object) => void;
  ticker: { add: (fn: (time: number, delta: number) => void) => void; remove: (fn: (time: number, delta: number) => void) => void };
  utils: { clamp: (min: number, max: number, v: number) => number };
};

function gsapOf() {
  return (typeof window === "undefined" ? undefined : (window as unknown as { gsap?: Gsap }).gsap);
}

function rowsOf(pkg: SamplePackage, lang: "it" | "en") {
  const t = PK[lang];
  const copy = pkg[lang];
  const zone = pkg.place?.[lang] || (pkg.zone ? (ZONES.find((z) => z.id === pkg.zone)?.[lang] ?? "") : "");
  const theme = THEMES.find((th) => th.id === pkg.theme)?.[lang] ?? "";
  const group = copy.notes?.find((note) => /grupp|person|people|persone/i.test(note)) ?? "";
  const fare = packageFare(pkg, lang);
  const price = fare
    ? { icon: "wallet", label: t.factPrice, value: fare }
    : pkg.priceFrom == null
    ? { icon: "wallet", label: t.factPrice, value: t.quote }
    : { icon: "wallet", label: t.factPrice, value: pkg.slug === "pacchetto-carnevale" ? `${packagePrice(pkg.priceFrom)} ${t.per}` : `${t.from} ${packagePrice(pkg.priceFrom)} ${t.per}` };
  return [
    { icon: "calendar", label: t.duration, value: pkg.stay ? packageStay(pkg, lang) : t.nights(pkg.days, pkg.nights) },
    { icon: zone ? "pin" : "compass", label: zone ? t.zone : t.theme, value: zone || theme },
    price ?? (group ? { icon: "users", label: t.factGroup, value: group } : null),
  ].filter((row): row is { icon: string; label: string; value: string } => !!row);
}

function PackageStoryBasket({ slug }: { slug: string }) {
  const basket = useBasket();
  const id = `pkg:${slug}`;
  const on = basket.some((line) => line.id === id);
  return (
    <button type="button" className={`xp-card-basket${on ? " is-on" : ""}`} aria-pressed={on} aria-label={on ? "Remove from your trip" : "Add to your trip"} onClick={(event) => { event.stopPropagation(); toggleBasket(id); }}>
      {on ? (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
      ) : (
        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
      )}
    </button>
  );
}

export function PackageExamples({ lang }: { lang: "it" | "en" }) {
  const t = PK[lang];
  const root = useRef<HTMLElement>(null);
  const [engine, setEngine] = useState(false);
  const published = PACKAGES.filter((p) => !PLACEHOLDER_SLUGS.has(p.slug));
  const packages = [...published.filter((p) => p.slug === "pacchetto-carnevale"), ...published.filter((p) => p.slug !== "pacchetto-carnevale")];

  useEffect(() => {
    if (gsapOf()) {
      setEngine(true);
      return;
    }
    const id = window.setInterval(() => {
      if (!gsapOf()) return;
      setEngine(true);
      window.clearInterval(id);
    }, 40);
    return () => window.clearInterval(id);
  }, []);

  useLayoutEffect(() => {
    const host = root.current;
    const gsap = gsapOf();
    if (!engine || !host || !gsap) return;
    const view = host.querySelector<HTMLElement>(".pk-stories-view");
    const track = host.querySelector<HTMLElement>(".pk-stories-track");
    if (!view || !track) return;
    const cards = [...track.querySelectorAll<HTMLElement>(".pk-story")];
    const dots = [...host.querySelectorAll<HTMLElement>(".pk-story-dot")];
    const count = cards.length;
    if (!count || !view) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mod = (n: number, m: number) => ((n % m) + m) % m;
    type Entry = {
      card: HTMLElement;
      story: number;
      p: number;
      x: number;
      scale: number;
      k: number;
      introX: number;
    };
    const entries: Entry[] = cards.map((card, story) => ({ card, story, p: 0, x: Number.NaN, scale: Number.NaN, k: story, introX: 0 }));
    const mirrors = entries.flatMap((entry) => {
      const make = () => {
        const node = entry.card.cloneNode(true) as HTMLElement;
        node.classList.add("is-mirror");
        node.setAttribute("aria-hidden", "true");
        node.dataset.mirrorOf = String(entry.story);
        node.querySelectorAll<HTMLElement>("*").forEach((el) => {
          el.style.opacity = "";
          el.style.visibility = "";
          el.style.transform = "";
        });
        node.querySelectorAll("a, button").forEach((el) => el.setAttribute("tabindex", "-1"));
        track.appendChild(node);
        return node;
      };
      return [make(), make()];
    });
    let y = Math.floor(count / 2);
    const pos = { x: 0 };
    const metrics = { view: 0, open: 0, closed: 0, gap: 0, step: 0, delta: 0, center: 0 };
    const order: Entry[] = [];
    const lefts: number[] = [];
    const widths: number[] = [];
    const scales: number[] = [];
    const shifts: number[] = [];
    const storyP = cards.map(() => 0);
    const dotP = dots.map(() => Number.NaN);
    let ready = false;
    let introduced = reduce;
    const tweens: { kill: () => void }[] = [];
    const kill = () => {
      tweens.forEach((tween) => tween.kill());
      tweens.length = 0;
      gsap.killTweensOf(pos);
      entries.forEach((entry) => gsap.killTweensOf(entry));
    };
    const cssPerPx = () => {
      const box = view.getBoundingClientRect().width;
      return box > 0 ? view.clientWidth / box : 1;
    };

    function measure() {
      const active = entries[mod(y, count)].card;
      const other = entries[mod(y + 1, count)].card;
      metrics.view = view!.clientWidth;
      metrics.gap = parseFloat(getComputedStyle(track!).columnGap) || parseFloat(getComputedStyle(track!).gap) || 0;
      metrics.open = parseFloat(getComputedStyle(active).width) || active.offsetWidth;
      metrics.closed = parseFloat(getComputedStyle(other).width) || other.offsetWidth;
      metrics.step = metrics.closed + metrics.gap;
      metrics.delta = metrics.open - metrics.closed;
      metrics.center = (metrics.view - metrics.open) / 2;
    }
    function place() {
      if (metrics.step <= 0) return;
      entries.forEach((entry) => {
        if (entry.p !== Number(entry.card.style.getPropertyValue("--p"))) {
          entry.card.style.setProperty("--p", String(entry.p));
        }
      });
      const start = Math.round((metrics.center - pos.x) / metrics.step) - Math.floor(count / 2);
      entries.forEach((entry, index) => {
        const slot = mod(index - start, count);
        entry.k = start + slot;
        order[slot] = entry;
      });
      let extra = 0;
      const mid = metrics.view / 2;
      const far = window.innerWidth >= 992 ? 0.9 : 1;
      order.forEach((entry, index) => {
        const raw = pos.x + entry.k * metrics.step + extra + entry.introX;
        const width = metrics.closed + metrics.delta * entry.p;
        lefts[index] = raw;
        widths[index] = width;
        extra += metrics.delta * entry.p;
        storyP[entry.story] = Math.max(index === 0 ? 0 : storyP[entry.story], entry.p);
      });
      storyP.fill(0);
      order.forEach((entry) => {
        storyP[entry.story] = Math.max(storyP[entry.story], entry.p);
      });
      const reach = metrics.open / 2 + metrics.gap + metrics.closed / 2;
      for (let index = 0; index < count; index += 1) {
        const away = (Math.abs(lefts[index] + widths[index] / 2 - mid) - reach) / metrics.step;
        scales[index] = 1 - (1 - far) * gsap.utils.clamp(0, 1, away);
      }
      let lost = 0;
      for (let index = 0; index < count; index += 1) {
        if (lefts[index] + widths[index] / 2 <= mid) continue;
        const shrink = (1 - scales[index]) * widths[index];
        shifts[index] = -(lost + shrink / 2);
        lost += shrink;
      }
      lost = 0;
      for (let index = count - 1; index >= 0; index -= 1) {
        if (lefts[index] + widths[index] / 2 > mid) continue;
        const shrink = (1 - scales[index]) * widths[index];
        shifts[index] = lost + shrink / 2;
        lost += shrink;
      }
      order.forEach((entry, index) => {
        const x = lefts[index] + shifts[index];
        const scale = Math.round(scales[index] * 10000) / 10000;
        if (x !== entry.x || scale !== entry.scale) {
          entry.x = x;
          entry.scale = scale;
          gsap.set(entry.card, { x, scaleX: scale, scaleY: scale });
        }
      });
      let minLeft = Infinity;
      let maxRight = -Infinity;
      order.forEach((_entry, index) => {
        const x = lefts[index] + shifts[index];
        const scale = scales[index];
        const width = widths[index];
        const visualLeft = x + (width * (1 - scale)) / 2;
        const visualRight = visualLeft + width * scale;
        if (visualLeft < minLeft) minLeft = visualLeft;
        if (visualRight > maxRight) maxRight = visualRight;
      });
      const period = maxRight + metrics.gap - minLeft;
      mirrors.forEach((node, index) => {
        const entry = entries[Number(node.dataset.mirrorOf)];
        const side = index % 2 === 0 ? -1 : 1;
        node.style.setProperty("--p", entry.card.style.getPropertyValue("--p") || "0");
        node.classList.toggle("is-active", entry.card.classList.contains("is-active"));
        gsap.set(node, { x: entry.x + side * period, scaleX: entry.scale || 1, scaleY: entry.scale || 1 });
      });
      dots.forEach((dot, index) => {
        const value = Math.round((storyP[index] || 0) * 1000) / 1000;
        if (value === dotP[index]) return;
        dotP[index] = value;
        dot.style.setProperty("--d", String(value));
      });
    }
    function texts(entry: Entry, open: boolean, animate: boolean) {
      entry.card.querySelectorAll(".pk-story-text, .pk-story-row, .pk-story-cta").forEach((node) => gsap.killTweensOf(node));
      const caption = [...entry.card.querySelectorAll<HTMLElement>(".pk-story-caption .pk-story-text")];
      const heading = [...entry.card.querySelectorAll<HTMLElement>(".pk-story-open-title .pk-story-text")];
      const details = [...entry.card.querySelectorAll<HTMLElement>(".pk-story-row, .pk-story-cta")];
      const hide = open ? caption : heading;
      const show = open ? heading : caption;
      if (!animate || reduce) {
        gsap.set(hide, { yPercent: open ? -110 : 110 });
        gsap.set(show, { yPercent: 0 });
        gsap.set(details, { y: 0, autoAlpha: open ? 1 : 0 });
        return;
      }
      gsap.to(hide, { yPercent: open ? -110 : 110, duration: 0.4, ease: "power2.in" });
      const nameDelay = 0.9 * 0.5;
      gsap.to(show, { yPercent: 0, duration: 0.7, ease: "power3.out", delay: open ? nameDelay : 0 });
      if (open) {
        gsap.fromTo(details, { y: 14, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.7, ease: "power3.out", stagger: 0.06, delay: nameDelay + 0.12 });
      } else {
        gsap.set(details, { autoAlpha: 0 });
      }
    }
    function go(next: number) {
      if (next === y || count < 2) return;
      const from = entries[mod(y, count)];
      const steps = Math.abs(next - y);
      y = next;
      const to = entries[mod(y, count)];
      entries.forEach((entry) => entry.card.classList.toggle("is-active", entry === to));
      const dur = reduce ? 0 : Math.min(1.14, 0.9 + Math.min(Math.max(steps, 1) - 1, 3) * 0.08);
      kill();
      if (reduce) {
        entries.forEach((entry) => { entry.p = entry === to ? 1 : 0; });
        pos.x = metrics.center - y * metrics.step;
        place();
      } else {
        entries.forEach((entry) => {
          const target = entry === to ? 1 : 0;
          if (entry.p !== target) tweens.push(gsap.to(entry, { p: target, duration: dur, ease: "power3.inOut" }));
        });
        tweens.push(gsap.to(pos, { x: metrics.center - y * metrics.step, duration: dur, ease: "power3.inOut" }));
      }
      texts(to, true, !reduce);
      if (from !== to) texts(from, false, !reduce);
      const live = host.querySelector(".pk-stories-live");
      if (live) live.textContent = to.card.getAttribute("aria-label") ?? "";
    }

    entries[y].p = 1;
    entries[y].card.style.setProperty("--p", "1");
    entries[y].card.classList.add("is-active");
    host.toggleAttribute("data-ready", true);
    measure();
    pos.x = metrics.center - y * metrics.step;
    entries.forEach((entry) => texts(entry, entry === entries[y], false));
    if (!reduce) {
      const shift = 140 * cssPerPx();
      entries.forEach((entry) => {
        entry.introX = shift;
        gsap.set(entry.card, { autoAlpha: 0 });
      });
    }
    place();

    const onTick = () => place();
    gsap.ticker.add(onTick);
    const onResize = () => {
      measure();
      pos.x = metrics.center - y * metrics.step;
      place();
    };
    const observer = new ResizeObserver(onResize);
    observer.observe(view);

    let entered = reduce;
    const intro = () => {
      if (entered) return;
      entered = true;
      const activeK = entries[mod(y, count)].k;
      entries.forEach((entry) => {
        const delay = Math.min(4, Math.abs(entry.k - activeK)) * 0.08;
        tweens.push(gsap.to(entry, { introX: 0, duration: 1.3, ease: "expo.out", delay }));
        tweens.push(gsap.to(entry.card, { autoAlpha: 1, duration: 1.3, ease: "expo.out", delay }));
      });
    };
    const seen = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) intro();
    }, { rootMargin: "0px 0px -15% 0px", threshold: 0 });
    seen.observe(view);
    if (view.getBoundingClientRect().top < window.innerHeight * 0.85) intro();

    const stepBy = (dir: number) => {
      measure();
      go(y + dir);
    };
    const stops: Array<() => void> = [];
    const listen = (node: EventTarget, type: string, fn: EventListener) => {
      node.addEventListener(type, fn);
      stops.push(() => node.removeEventListener(type, fn));
    };
    host.querySelectorAll<HTMLButtonElement>("[data-story-dir]").forEach((button) => {
      listen(button, "click", () => stepBy(Number(button.dataset.storyDir)));
    });
    const onClick = (event: Event) => {
      const target = event.target as HTMLElement;
      if (target.closest("a")) return;
      const card = target.closest<HTMLElement>(".pk-story");
      if (!card || card.classList.contains("is-active")) return;
      if (card.classList.contains("is-mirror")) {
        const entry = entries[Number(card.dataset.mirrorOf)];
        if (!entry) return;
        measure();
        go(entry.k);
        return;
      }
      const entry = entries.find((item) => item.card === card);
      if (!entry) return;
      measure();
      go(entry.k);
    };
    listen(track, "click", onClick as EventListener);
    const onKey = (event: KeyboardEvent) => {
      const dir = galleryArrow(event);
      if (!dir || modalGalleryOpen() || document.querySelector(".pk-drawer")) return;
      event.preventDefault();
      measure();
      go(y + dir);
    };
    listen(window, "keydown", onKey as EventListener);

    let drag: { x: number; at: number; origin: number; index: number; moved: boolean; last: number; vx: number } | null = null;
    const onDown = (event: PointerEvent) => {
      if (event.button !== 0) return;
      drag = { x: event.clientX, at: performance.now(), origin: pos.x, index: y, moved: false, last: event.clientX, vx: 0 };
    };
    const onMove = (event: PointerEvent) => {
      if (!drag) return;
      const scale = cssPerPx();
      const dx = (event.clientX - drag.x) * scale;
      const now = performance.now();
      const dt = Math.max(16, now - drag.at);
      drag.vx = ((event.clientX - drag.last) * scale) / (dt / 1000);
      drag.last = event.clientX;
      drag.at = now;
      if (!drag.moved && Math.abs(event.clientX - drag.x) < 6) return;
      if (!drag.moved) {
        drag.moved = true;
        host.setAttribute("data-dragging", "");
        kill();
        view.setPointerCapture(event.pointerId);
      }
      const travel = Math.max(1, metrics.step);
      const amount = gsap.utils.clamp(-1, 1, -dx / travel);
      const dir = amount === 0 ? 0 : Math.sign(amount);
      const mag = Math.abs(amount);
      entries.forEach((entry) => { entry.p = 0; });
      const current = entries[mod(drag.index, count)];
      current.p = 1 - mag;
      if (dir !== 0) entries[mod(drag.index + dir, count)].p = mag;
      pos.x = drag.origin + dx;
      place();
    };
    const onUp = (event: PointerEvent) => {
      if (!drag) return;
      const moved = drag.moved;
      const scale = cssPerPx();
      const dx = (event.clientX - drag.x) * scale;
      const velocity = drag.vx;
      const index = drag.index;
      drag = null;
      host.removeAttribute("data-dragging");
      if (!moved) return;
      const travel = Math.max(1, metrics.step);
      const passed = Math.abs(dx) > travel * 0.5;
      const flicked = Math.abs(dx) > 16 * scale && Math.abs(velocity) >= 450 * scale && Math.sign(velocity) === Math.sign(dx);
      const dir = (passed || flicked) ? (dx < 0 ? 1 : -1) : 0;
      y = index;
      measure();
      if (dir === 0) {
        entries.forEach((entry, i) => { entry.p = i === mod(index, count) ? 1 : 0; });
        if (reduce) {
          pos.x = metrics.center - index * metrics.step;
          place();
        } else {
          entries.forEach((entry) => {
            const target = entry === entries[mod(index, count)] ? 1 : 0;
            tweens.push(gsap.to(entry, { p: target, duration: 0.9, ease: "power3.inOut" }));
          });
          tweens.push(gsap.to(pos, { x: metrics.center - index * metrics.step, duration: 0.9, ease: "power3.inOut" }));
        }
        return;
      }
      go(index + dir);
    };
    listen(view, "pointerdown", ((event: PointerEvent) => {
      host.focus({ preventScroll: true });
      onDown(event);
    }) as EventListener);
    listen(view, "pointermove", onMove as EventListener);
    listen(view, "pointerup", onUp as EventListener);
    listen(view, "pointercancel", onUp as EventListener);

    return () => {
      kill();
      mirrors.forEach((node) => node.remove());
      stops.forEach((stop) => stop());
      gsap.ticker.remove(onTick);
      observer.disconnect();
      seen.disconnect();
      host.removeAttribute("data-ready");
      host.removeAttribute("data-dragging");
    };
  }, [lang, engine]);

  return (
    <section id="pk-packages" className="ht-section ht-stays pk-examples-block ht-page pk-examples" aria-labelledby="pk-examples-title" ref={root} tabIndex={0}>
      <div className="ht-inner">
        <div className="ht-head ht-head--stays">
          <div>
            <p className="ht-kicker">{t.examples}</p>
            <h2 id="pk-examples-title" className="ht-title">{t.deals}</h2>
            <p className="ht-lead">{t.intro}</p>
          </div>
          <div className="ht-stays-side">
            <div className="ht-arrows">
              <button type="button" className="ht-arrow" data-story-dir="-1" aria-label={lang === "it" ? "Esempi precedenti" : "Previous examples"}>
                <HIcon name="arrowLeft" size={16} />
              </button>
              <button type="button" className="ht-arrow" data-story-dir="1" aria-label={lang === "it" ? "Esempi successivi" : "Next examples"}>
                <HIcon name="arrowRight" size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="pk-stories">
        <div className="pk-stories-view">
          <div className="pk-stories-track">
            {packages.map((pkg) => {
              const copy = pkg[lang];
              const title = copy.title;
              const intro = copy.intro;
              const durationText = pkg.stay ? packageStay(pkg, lang) : t.nights(pkg.days, pkg.nights);
              const facts = rowsOf(pkg, lang);
              const theme = THEMES.find((item) => item.id === pkg.theme);
              const standIn = pkg.images[0] ? "" : packageStock(pkg.slug) ?? "";
              const photo = pkg.images[0] || standIn;
              return (
                <article key={pkg.slug} className="pk-story" aria-label={title}>
                  <div className={`pk-story-media${photo ? "" : " is-plain"}`}>
                    {photo ? <img className="pk-story-photo" src={photo} srcSet={packagePhotoSrcSet(photo)} sizes={packagePhotoSrcSet(photo) ? "40vw" : undefined} alt={packagePhotoAlt(photo, lang) || title} draggable={false} style={{ objectPosition: FOCUS[pkg.slug] ?? "center" }} /> : null}
                    {photo ? <div className="pk-story-shade" aria-hidden="true" /> : null}
                    {isStockPhoto(photo || standIn) ? <StockLabel /> : null}
                    <p className="pk-story-chip">
                      <HIcon name={THEME_ICON[pkg.theme]} size={13} />
                      {theme?.[lang] ?? ""}
                    </p>
                    <div className="pk-story-caption">
                      <p className="pk-story-clip pk-story-name"><span className="pk-story-text">{title}</span></p>
                      <p className="pk-story-clip pk-story-when">
                        <span className="pk-story-text"><HIcon name="calendar" size={16} />{durationText}</span>
                      </p>
                    </div>
                  </div>
                  <div className="pk-story-info">
                    <div className="pk-story-head">
                      <h3 className="pk-story-clip pk-story-open-title"><span className="pk-story-text">{title}</span></h3>
                      <p className="pk-story-desc">{intro}</p>
                    </div>
                    <dl className="pk-story-rows">
                      {facts.map((row) => (
                        <div key={row.label} className="pk-story-row">
                          <dt><HIcon name={row.icon} size={15} />{row.label}</dt>
                          <dd>{row.value}</dd>
                        </div>
                      ))}
                    </dl>
                    <div className="pk-story-actions">
                      <a className="pk-story-cta button-02" href={`/pacchetti/${pkg.slug}`}>
                        <div className="inner">{t.discover}</div>
                        <div className="circle" aria-hidden="true"><span><UiArrow /></span></div>
                      </a>
                      <PackageStoryBasket slug={pkg.slug} />
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
        <div className="pk-stories-foot">
          <div className="pk-stories-dots" aria-hidden="true">
            {packages.map((pkg) => <span key={pkg.slug} className="pk-story-dot" />)}
          </div>
          <div className="ht-arrows pk-stories-arrows">
            <button type="button" className="ht-arrow" data-story-dir="-1" aria-label={lang === "it" ? "Esempi precedenti" : "Previous examples"}>
              <HIcon name="arrowLeft" size={16} />
            </button>
            <button type="button" className="ht-arrow" data-story-dir="1" aria-label={lang === "it" ? "Esempi successivi" : "Next examples"}>
              <HIcon name="arrowRight" size={16} />
            </button>
          </div>
        </div>
        <p className="pk-stories-live" aria-live="polite" />
      </div>
    </section>
  );
}
