"use client";

// Quad tour page in the boat-detail layout: back link, title, gallery mosaic,
// stat row, section dividers, and a bottom bar. Filled only with this tour's
// own content. No boat facts and no invented price.
import { useEffect, useRef, useState } from "react";
import type { PointerEvent as ReactPointerEvent } from "react";
import { createPortal } from "react-dom";
import { HIcon } from "../hotels/icons";
import { scrollToEl } from "../hotels/ui";
import { detailsFor, galleryFor, otherTours } from "./offRoadData";
import type { GalleryItem, Tour } from "./offRoadData";
import { useSiteLang } from "../siteLang";
import { StockMark } from "../stock/StockLabel";
import { OffRoadRequestForm } from "./OffRoadRequestForm";
import { TourCard, useSavedTours } from "./TourCard";
import "../boat-tours/boat-experience.css";

type W = {
  gsap?: {
    fromTo: (t: unknown, a: Record<string, unknown>, b: Record<string, unknown>) => unknown;
  };
  ScrollSmoother?: { get: () => { paused: (v?: boolean) => boolean } | undefined };
};
const win = () => window as unknown as W;
const reduced = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Shown where the client has not sent the information yet. Neutral on purpose.
const PENDING = "Confirmed in our reply.";

// TODO: generic placeholder stops, the same on every tour. Replace with each
// tour's real stops (TOUR_DETAILS in offRoadData.ts) once the client sends them.
const ROUTE_PLACEHOLDER = [
  { icon: "pin", label: "Scenic viewpoints" },
  { icon: "landmark", label: "Historic sites" },
  { icon: "tree", label: "Nature stops" },
  { icon: "camera", label: "Photo spots" },
];

const EXTRA: Record<string, string[]> = {
  tree: ["M12 2 6 10h3l-4 6h14l-4-6h3z", "M12 16v6"],
  camera: ["M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z", "M12 10a3 3 0 1 0 0 6 3 3 0 0 0 0-6"],
  bag: ["M16 20V4a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16", "M4 6h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2z"],
};
function Ico({ name }: { name: string }) {
  const paths = EXTRA[name];
  if (!paths) return <HIcon name={name} size={20} />;
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.6} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export function TourDetail({ tour: t }: { tour: Tour }) {
  const it = useSiteLang() === "it";
  const name = it && t.nameIt ? t.nameIt : t.name;
  const text = it && t.textIt ? t.textIt : t.text;
  const meta = it && t.metaIt ? t.metaIt : t.meta;
  const d = detailsFor(t);
  const gallery = galleryFor(t);
  const others = otherTours(t);
  const { saved, toggle } = useSavedTours();
  const [today, setToday] = useState("");
  const [shown, setShown] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [barOn, setBarOn] = useState(false);
  const statsRef = useRef<HTMLUListElement>(null);

  const fact = (...icons: string[]) => t.facts.find((f) => icons.includes(f.icon))?.label;
  const level = fact("mountain");
  const distance = fact("route");
  const stats = [
    { icon: "car", label: "Type", value: meta },
    level && { icon: "mountain", label: "Level", value: level },
    t.length ? { icon: "clock", label: "Duration", value: t.length } : null,
    distance && { icon: "route", label: "Distance", value: distance },
  ].filter(Boolean) as { icon: string; label: string; value: string }[];
  const route = d.stops.length ? d.stops.map((x) => ({ icon: "pin", label: x.title, text: x.text })) : ROUTE_PLACEHOLDER.map((x) => ({ ...x, text: undefined as string | undefined }));
  const included = d.included.length ? d.included : [{ icon: "check", title: "What the price includes", text: PENDING }];
  const shots = gallery.slice(0, 3);

  useEffect(() => {
    const now = new Date();
    setToday(new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
    setMounted(true);
  }, []);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 700px)");
    const update = () => {
      if (!mq.matches) { setBarOn(true); return; }
      const row = statsRef.current;
      if (!row) { setBarOn(true); return; }
      setBarOn(row.getBoundingClientRect().bottom <= window.innerHeight - 110);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    mq.addEventListener("change", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
      mq.removeEventListener("change", update);
    };
  }, []);

  useEffect(() => {
    if (window.location.hash !== "#ask") return;
    let tries = 0;
    const go = () => {
      const ready = win().ScrollSmoother?.get();
      if (!ready && tries++ < 60) return void window.setTimeout(go, 50);
      window.setTimeout(() => scrollToEl(document.getElementById("ask")), 150);
    };
    go();
  }, []);

  const toAsk = () => scrollToEl(document.getElementById("ask"));
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: t.name, text: t.name, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
      try {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      } catch { /* clipboard unavailable */ }
    }
  };

  return (
    <div className="or-tour">
      <div className="xd">
        <header>
          <div className="xd-head">
            <a className="xd-back" href="/off-road"><HIcon name="arrowLeft" size={18} />All off road tours</a>
            <span className="xd-tools">
              <button type="button" aria-pressed={saved.has(t.id)} aria-label={saved.has(t.id) ? `Remove ${t.name} from saved tours` : `Save ${t.name}`} onClick={() => toggle(t.id)}><HIcon name="heart" size={20} /></button>
              <button type="button" aria-label={copied ? "Link copied" : "Share"} onClick={share}>
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" /><path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" /></svg>
              </button>
            </span>
          </div>
          <h1>{name}</h1>
          {text ? <p className="xd-sub">{text}</p> : null}
          <p className="xd-meta"><span><HIcon name="car" size={17} />{meta}</span></p>
        </header>

        {shots.length ? (
          <div className="xd-gallery">
            {shots.map((shot, index) => (
              <button key={shot.src} type="button" className={index === 0 ? "xd-shot xd-shot-main" : "xd-shot"} onClick={() => setShown(index)} aria-label={`Open photo ${index + 1}`}>
                <img src={shot.src} alt="" style={shot.pos ? { objectPosition: shot.pos } : undefined} />
                <StockMark src={shot.src} />
              </button>
            ))}
            {gallery.length > 1 ? <button type="button" className="xd-view" onClick={() => setShown(0)}>View all photographs</button> : null}
          </div>
        ) : null}

        {stats.length ? (
          <ul className="xd-stats" ref={statsRef}>
            {stats.map((item) => (
              <li key={item.label}><Ico name={item.icon} /><strong>{item.value}</strong><span>{item.label}</span></li>
            ))}
          </ul>
        ) : null}

        <section className="xd-section">
          <h2>About this tour</h2>
          {text ? <p>{text}</p> : null}
        </section>

        <section className="xd-section">
          <h2>What you will see</h2>
          {d.stops.length ? null : <p>The full route and its stops are confirmed in our reply.</p>}
          <div className="xd-simple-grid xd-tiles">
            {route.map((stop) => (
              <div className="xd-simple-item xd-tile" key={stop.label}>
                <Ico name={stop.icon} />
                <div>
                  <strong>{stop.label}</strong>
                  {stop.text ? <p>{stop.text}</p> : null}
                </div>
              </div>
            ))}
          </div>
        </section>

        <section className="xd-section">
          <h2>Included</h2>
          <div className="xd-simple-grid xd-tiles">
            {included.map((item) => (
              <div className="xd-simple-item xd-tile" key={item.title}>
                <Ico name={item.icon} />
                <strong>{item.title}</strong>
              </div>
            ))}
          </div>
          {included.some((item) => item.text) ? <p>{included.map((item) => item.text).filter(Boolean).join(" ")}</p> : null}
        </section>

        <section className="xd-section">
          <h2>Good to know</h2>
          <div className="xd-practical">
            <div className="xd-card">
              <Ico name="user" />
              <h3>Ages and driving licence</h3>
              <p>{d.rules ?? PENDING}</p>
            </div>
            {d.bring || !d.stops.length ? (
              <div className="xd-card">
                <Ico name="bag" />
                <h3>What to bring</h3>
                <p>{d.bring ?? PENDING}</p>
              </div>
            ) : null}
            <div className="xd-card">
              <Ico name="pin" />
              <h3>Meeting point</h3>
              <p>{d.meeting ?? PENDING}</p>
            </div>
          </div>
        </section>

        {gallery.some((item) => item.credit) ? <p className="ort-credits">
          The first photo is from this tour. The others are stock photos of similar tours, from{" "}
          {gallery.filter((g) => g.credit).map((g, i, all) => (
            <span key={g.src}>
              <a href={g.credit!.url} target="_blank" rel="noopener noreferrer">{g.credit!.author}</a>
              {i < all.length - 2 ? ", " : i === all.length - 2 ? " and " : ""}
            </span>
          ))}{" "}
          on Pexels.
        </p> : null}
      </div>

      <div className="ht-page or-page ort-rest">
        <OffRoadRequestForm snapshot={null} today={today} lockTour={t} sectionId="ask" />
        {others.length ? (
          <section className="ht-section" aria-labelledby="ort-more">
            <div className="ht-inner">
              <h2 id="ort-more" className="ht-title">Other tours</h2>
              <div className="or-bgrid">
                {others.map((o) => (
                  <TourCard key={o.id} tour={o} saved={saved.has(o.id)} onToggle={toggle} />
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </div>

      {mounted ? createPortal(
        <div className={`xd-bar${barOn ? " is-on" : ""}`}>
          {t.length ? <p><small>Duration</small><strong>{t.length}</strong></p> : <p><strong>{meta}</strong></p>}
          <button type="button" onClick={toAsk}>Ask about this tour <HIcon name="arrowRight" size={18} /></button>
        </div>,
        document.body,
      ) : null}

      {shown !== null && <Lightbox items={gallery} index={shown} onIndex={setShown} onClose={() => setShown(null)} />}
    </div>
  );
}

function Lightbox({ items, index, onIndex, onClose }: { items: GalleryItem[]; index: number; onIndex: (i: number) => void; onClose: () => void }) {
  const n = items.length;
  const go = (dir: 1 | -1) => onIndex((index + dir + n) % n);
  const closeRef = useRef<HTMLButtonElement>(null);
  const start = useRef<{ x: number; y: number } | null>(null);
  const imgRef = useRef<HTMLImageElement>(null);

  useEffect(() => {
    const prev = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const sm = win().ScrollSmoother?.get();
    sm?.paused(true);
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") go(1);
      if (e.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      sm?.paused(false);
      prev?.focus({ preventScroll: true });
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index]);

  useEffect(() => {
    const g = win().gsap;
    if (g && imgRef.current && !reduced()) g.fromTo(imgRef.current, { autoAlpha: 0, scale: 0.97 }, { autoAlpha: 1, scale: 1, duration: 0.5, ease: "power3.out" });
  }, [index]);

  const down = (e: ReactPointerEvent) => {
    start.current = { x: e.clientX, y: e.clientY };
  };
  const up = (e: ReactPointerEvent) => {
    const s = start.current;
    start.current = null;
    if (!s) return;
    const dx = e.clientX - s.x;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(e.clientY - s.y)) go(dx < 0 ? 1 : -1);
  };

  return createPortal(
    <div className="ort-lb" role="dialog" aria-modal="true" aria-label="Photo gallery" onClick={(e) => e.target === e.currentTarget && onClose()} onPointerDown={down} onPointerUp={up}>
      <button ref={closeRef} type="button" className="ort-lb-btn ort-lb-close" aria-label="Close gallery" onClick={onClose}>
        <HIcon name="plus" size={22} />
      </button>
      <figure className="ort-lb-fig">
        <img ref={imgRef} key={items[index].src} src={items[index].src} alt={items[index].alt} draggable={false} />
        <StockMark src={items[index].src} corner="right" />
        <figcaption>
          {items[index].credit ? `Stock photo by ${items[index].credit!.author} on Pexels` : items[index].alt}
          <span>{index + 1} of {n}</span>
        </figcaption>
      </figure>
      {n > 1 && (
        <>
          <button type="button" className="ort-lb-btn ort-lb-prev" aria-label="Previous photo" onClick={() => go(-1)}>
            <HIcon name="arrowLeft" size={22} />
          </button>
          <button type="button" className="ort-lb-btn ort-lb-next" aria-label="Next photo" onClick={() => go(1)}>
            <HIcon name="arrowRight" size={22} />
          </button>
        </>
      )}
    </div>,
    document.body,
  );
}
