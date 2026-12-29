"use client";

import { UiArrow, UiArrowLeft, UiArrowUpRight, UiChevronLeft, UiChevronRight, UiCross } from "../UiGlyph";

import { useEffect, useRef, useState } from "react";
import type { PointerEvent } from "react";
import { createPortal } from "react-dom";
import { galleryArrow, modalGalleryOpen } from "../galleryKey";
import { siteZoom } from "../siteZoom";
import { useSiteLang } from "../siteLang";
import { StockMark } from "../stock/StockLabel";

// Line icons: paths from Lucide (https://lucide.dev), ISC licence
const c = (x: number, y: number, r: number) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`;
const ICONS: Record<string, string[]> = {
  sun: [c(12, 12, 4), "M12 2v2", "M12 20v2", "m4.93 4.93 1.41 1.41", "m17.66 17.66 1.41 1.41", "M2 12h2", "M20 12h2", "m6.34 17.66-1.41 1.41", "m19.07 4.93-1.41 1.41"],
  waves: ["M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1", "M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1", "M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1"],
  fish: ["M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z", "M18 12v.5", "M16 17.93a9.77 9.77 0 0 1 0-11.86", "M7 10.67C7 8 5.58 5.97 2.73 5.5c-1 1.5-1 5 .23 6.5-1.24 1.5-1.24 5-.23 6.5C5.58 18.03 7 16 7 13.33", "M10.46 7.26C10.2 5.88 9.17 4.24 8 3h5.8a2 2 0 0 1 1.98 1.67l.23 1.4", "m16.01 17.93-.23 1.4A2 2 0 0 1 13.8 21H9.5a5.96 5.96 0 0 0 1.49-3.98"],
  sailboat: ["M22 18H2a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4Z", "M21 14 10 2 3 14h18Z", "M10 2v16"],
  anchor: ["M12 22V8", "M5 12H2a10 10 0 0 0 20 0h-3", c(12, 5, 3)],
  wind: ["M12.8 19.6A2 2 0 1 0 14 16H2", "M17.5 8a2.5 2.5 0 1 1 2 4H2", "M9.8 4.4A2 2 0 1 1 11 8H2"],
  zap: ["M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z"],
  mountain: ["m8 3 4 8 5-5 5 15H2L8 3z"],
  users: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", c(9, 7, 4), "M22 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"],
  key: ["m15.5 7.5 2.3 2.3a1 1 0 0 0 1.4 0l2.1-2.1a1 1 0 0 0 0-1.4L19 4", "m21 2-9.6 9.6", c(7.5, 15.5, 5.5)],
  armchair: ["M19 9V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v3", "M3 16a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v1.5a.5.5 0 0 1-.5.5h-9a.5.5 0 0 1-.5-.5V11a2 2 0 0 0-4 0z", "M5 18v2", "M19 18v2"],
};
const Icon = ({ name }: { name: string }) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {(ICONS[name] ?? []).map((d) => <path key={d} d={d} />)}
  </svg>
);

const P = "/experiences/boat-types/";
type Perk = [icon: string, en: string, it?: string];
type Boat = {
  name: string;
  nameIt?: string;
  perks: Perk[];
  places: string[];
  img: string;
  alt: string;
  altIt?: string;
  body: string;
  bodyIt?: string;
  stock?: boolean;
};
function shots(folder: string, count: number) {
  return Array.from({ length: count }, (_, index) => `/experiences/boat-fleet/${folder}/${String(index + 1).padStart(2, "0")}.webp`);
}

const fleet: Record<string, { name: string; photos: string[] }[]> = {
  Catamaran: [
    { name: "Tom Cat", photos: shots("catamaran/tom-cat", 6) },
    { name: "Tenere", photos: shots("catamaran/tenere", 5) },
    { name: "Moonlight", photos: shots("catamaran/moonlight", 5) },
    { name: "Miguel", photos: shots("catamaran/miguel", 3) },
    { name: "Glory Days", photos: shots("catamaran/glory-days", 2) },
  ],
  Sailboat: [
    { name: "Napule", photos: shots("sailboat/napule", 5) },
    { name: "Marc de Valery", photos: shots("sailboat/marc-de-valery", 5) },
    { name: "Geco", photos: shots("sailboat/geco", 6) },
  ],
  Monomaran: [
    { name: "Island Girl", photos: shots("monomaran/island-girl", 5) },
  ],
  RIB: [
    { name: "BWA 33 GTO", photos: shots("rib/bwa-33-gto", 7) },
    { name: "Joker Boat Clubman 28", photos: shots("rib/joker-boat-clubman-28", 4) },
    { name: "Lomac 600", photos: shots("rib/lomac-600", 6) },
  ],
  Yacht: [
    { name: "Riva 68 Diable", photos: shots("yacht/riva-68-diable", 6) },
    { name: "Apex 60", photos: shots("yacht/apex-60", 7) },
    { name: "Azimut Atlantis 45", photos: shots("yacht/azimut-atlantis-45", 8) },
    { name: "Maori 64", photos: shots("yacht/maori-64", 8) },
    { name: "Saxdor 320 GTO", photos: shots("yacht/saxdor-320-gto", 5) },
    { name: "Fairline Targa 53 Open", photos: shots("yacht/fairline-targa-53-open", 4) },
  ],
};

const boats: Boat[] = [
  { name: "Catamaran", nameIt: "Catamarano", perks: [["sun","Sun & shade","Sole e ombra"],["waves","Swimming stops","Soste bagno"],["fish","Snorkelling","Snorkeling"]], places: ["Santa Teresa","Stintino","Olbia","Palau","Alghero","Cagliari"], img: P + "catamaran.webp", alt: "White sailing catamaran on bright turquoise water", altIt: "Catamarano a vela bianco su acqua turchese",
    body: "A wide, stable deck with room to spread out in the sun or the shade. The day runs at an easy pace, with stops in sheltered bays for swimming and snorkelling. Departures from Santa Teresa, Stintino, Olbia, Palau, Alghero and Cagliari.",
    bodyIt: "Un ponte ampio e stabile, con spazio per stare al sole o all'ombra. La giornata scorre con calma, con soste in baie riparate per il bagno e lo snorkeling. Partenze da Santa Teresa, Stintino, Olbia, Palau, Alghero e Cagliari." },
  { name: "Sailboat", nameIt: "Barca a vela", perks: [["sailboat","Under sail","Sotto vela"],["anchor","Clear anchorages","Ancoraggi limpidi"],["wind","Quiet coast","Costa tranquilla"]], places: ["Santa Teresa","Porto Torres","Golfo Aranci","Arbatax","Alghero","Cagliari"], img: P + "sailboat.webp", alt: "Aerial view of a sailboat on clear turquoise sea", altIt: "Vista aerea di una barca a vela su mare turchese",
    body: "Engine off, sails up. A quieter way to follow the coast, moving with the wind and dropping anchor where the water is clearest. Departures from Santa Teresa, Porto Torres, Golfo Aranci, Arbatax, Alghero and Cagliari.",
    bodyIt: "Motore spento, vele alzate. Un modo più quieto di seguire la costa, muovendosi con il vento e gettando l'ancora dove l'acqua è più limpida. Partenze da Santa Teresa, Porto Torres, Golfo Aranci, Arbatax, Alghero e Cagliari." },
  { name: "Monomaran", nameIt: "Monomarano", perks: [["sailboat","Under sail","Sotto vela"],["waves","Swimming stops","Soste bagno"],["fish","Snorkelling","Snorkeling"]], places: ["Palau","La Maddalena"], img: "/experiences/boat-tours/tour-vela-arcipelago-la-maddalena-da-palau/01-1920.webp", alt: "16-metre sailing monomaran anchored in turquoise water", altIt: "Monomarano a vela di 16 metri all'ancora in acqua turchese", stock: false,
    body: "A 16-metre sailing monomaran, agile like a traditional sailboat and stable and spacious like a catamaran. Swimming and snorkelling stops, with an aperitif and lunch served on board. Departures from Palau and La Maddalena.",
    bodyIt: "Un monomarano a vela di 16 metri, agile come una barca a vela tradizionale, stabile e spazioso come un catamarano. Soste per il bagno e lo snorkeling, con aperitivo e pranzo serviti a bordo. Partenze da Palau e La Maddalena." },
  { name: "RIB", nameIt: "Gommone", perks: [["zap","Fast & light","Veloce e leggero"],["mountain","Coves & caves","Cale e grotte"],["users","Small group","Piccolo gruppo"]], places: ["La Maddalena","Alghero","Cala Gonone","Cagliari"], img: P + "rib.webp", alt: "Aerial view of a speedboat cutting through turquoise water", altIt: "Vista aerea di un gommone sull'acqua turchese",
    body: "Fast, light and close to the water. A small group, a nimble boat and the freedom to reach coves and caves that larger boats pass by. Areas include La Maddalena, Alghero, Cala Gonone and Cagliari.",
    bodyIt: "Veloce, leggero e vicino all'acqua. Un piccolo gruppo, una barca agile e la libertà di raggiungere cale e grotte che le barche più grandi oltrepassano. Le zone includono La Maddalena, Alghero, Cala Gonone e Cagliari." },
  { name: "Yacht", nameIt: "Yacht", perks: [["key","Private day","Giornata privata"],["armchair","Comfort on deck","Comfort a bordo"],["anchor","Calm anchorages","Ancoraggi calmi"]], places: ["Santa Maria Navarrese","Baunei coast"], img: P + "yacht.webp", alt: "Motor yacht anchored in calm blue water below green hills", altIt: "Yacht a motore all'ancora in acqua blu sotto colline verdi",
    body: "A private day aboard, shaped around your group. Comfort on deck, calm anchorages and time to take in the coastline at your own rhythm. Departing from Santa Maria Navarrese along the Baunei coast.",
    bodyIt: "Una giornata privata a bordo, pensata intorno al vostro gruppo. Comfort in coperta, ancoraggi calmi e tempo per guardare la costa al vostro ritmo. Partenza da Santa Maria Navarrese lungo la costa di Baunei." },
];

export function BoatTypes() {
  const it = useSiteLang() === "it";
  const [index, setIndex] = useState(0);
  const [drag, setDrag] = useState(0);
  const [step, setStep] = useState(0);
  const [maxShift, setMaxShift] = useState(Infinity);
  const [open, setOpen] = useState<string | null>(null);
  const [boatAt, setBoatAt] = useState(0);
  const [shotAt, setShotAt] = useState(0);
  const [expanded, setExpanded] = useState(false);
  const [mounted, setMounted] = useState(false);
  const start = useRef<number | null>(null);
  const moved = useRef(false);
  const firstPair = useRef<HTMLDivElement>(null);
  const barDrag = useRef(false);
  const [scrub, setScrub] = useState<number | null>(null);
  const lastIndex = Math.max(0, boats.length - 1);
  const reachIndex = step && Number.isFinite(maxShift) ? Math.min(lastIndex, Math.max(0, Math.round(maxShift / step))) : lastIndex;
  const go = (n: number) => setIndex(Math.max(0, Math.min(reachIndex, n)));
  const ratioFromPointer = (event: PointerEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    if (rect.width <= 0) return 0;
    return Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
  };
  const applyBarRatio = (ratio: number, snap: boolean) => {
    if (!snap) {
      setScrub(ratio);
      return;
    }
    setScrub(null);
    go(Math.round(ratio * reachIndex));
  };

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => { setBoatAt(0); setShotAt(0); setExpanded(false); }, [open]);
  useEffect(() => {
    if (!open) return;
    const root = document.documentElement;
    const body = document.body;
    const smoother = (window as unknown as {
      ScrollSmoother?: { get?: () => { paused?: (value?: boolean) => void; scrollTo?: (value: number, smooth?: boolean) => void } | undefined };
    }).ScrollSmoother?.get?.();
    const content = document.getElementById("smooth-content");
    const visualY = () => {
      const transform = content ? getComputedStyle(content).transform : "";
      if (transform && transform !== "none") return Math.round(-new DOMMatrix(transform).m42);
      return window.scrollY;
    };
    const y = visualY();
    if (typeof smoother?.scrollTo === "function") smoother.scrollTo(y, false);
    else window.scrollTo(0, y);
    smoother?.paused?.(true);
    const prevRoot = root.style.overflow;
    const prevBody = body.style.overflow;
    root.style.overflow = "hidden";
    body.style.overflow = "hidden";
    const inside = (event: Event) => event.target instanceof Element && !!event.target.closest(".bf-fleet");
    const onWheel = (event: WheelEvent) => { if (!inside(event)) event.preventDefault(); };
    const onTouch = (event: TouchEvent) => { if (!inside(event)) event.preventDefault(); };
    const pin = () => {
      if (Math.abs(visualY() - y) <= 1) return;
      if (typeof smoother?.scrollTo === "function") smoother.scrollTo(y, false);
      else window.scrollTo(0, y);
    };
    const onKey = (event: globalThis.KeyboardEvent) => { if (event.key === "Escape") setOpen(null); };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchmove", onTouch, { passive: false });
    window.addEventListener("scroll", pin);
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("scroll", pin);
      window.removeEventListener("keydown", onKey);
      root.style.overflow = prevRoot;
      body.style.overflow = prevBody;
      if (typeof smoother?.scrollTo === "function") smoother.scrollTo(y, false);
      else window.scrollTo(0, y);
      smoother?.paused?.(false);
    };
  }, [open]);
  useEffect(() => {
    const measure = () => {
      const el = firstPair.current;
      if (!el) return;
      const gap = parseFloat(getComputedStyle(el.parentElement!).columnGap) || 0;
      setStep(el.offsetWidth + gap);
      const track = el.parentElement!; const vp = track.parentElement!;
      const cs = getComputedStyle(vp);
      const inner = vp.clientWidth - (parseFloat(cs.paddingLeft) || 0) - Math.max(24, parseFloat(cs.paddingLeft) || 0);
      setMaxShift(Math.max(0, track.scrollWidth - inner));
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  useEffect(() => {
    const onKey = (event: globalThis.KeyboardEvent) => {
      const dir = galleryArrow(event);
      if (!dir) return;
      if (open) {
        const photos = fleet[open]?.[boatAt]?.photos ?? [];
        if (photos.length < 2) return;
        event.preventDefault();
        setShotAt((current) => (photos.length + current + dir) % photos.length);
        return;
      }
      if (modalGalleryOpen()) return;
      event.preventDefault();
      go(index + dir);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, boatAt, index, maxShift, step]);
  const onDown = (e: PointerEvent) => { start.current = e.clientX; moved.current = false; };
  const onMove = (e: PointerEvent) => {
    if (start.current === null) return;
    const next = (e.clientX - start.current) / siteZoom();
    if (Math.abs(next) > 60) moved.current = true;
    setDrag(next);
  };
  const onUp = () => {
    if (start.current === null) return;
    if (Math.abs(drag) > 60) go(index + (drag < 0 ? 1 : -1));
    start.current = null;
    setDrag(0);
  };

  return (
    <section className="boatfleets" aria-labelledby="boatfleets-title">
      <p className="boatfleets-label">{it ? "Esperienze in barca" : "Boat experiences"}</p>
      <h2 id="boatfleets-title">{it ? "Cinque barche. Una costa." : "Five boats. One coastline."}</h2>

      <div className="boatfleets-stage">
        <div
          className="boatfleets-viewport"
          role="region"
          aria-roledescription="carousel"
          aria-label="Boat experiences"
          tabIndex={0}
          onPointerDown={onDown}
          onPointerMove={onMove}
          onPointerUp={onUp}
          onPointerLeave={onUp}
          onPointerCancel={onUp}
        >
          <div
            className={`boatfleets-track${drag || scrub !== null ? " is-dragging" : ""}`}
            style={{ transform: `translateX(${scrub !== null ? -(scrub * (Number.isFinite(maxShift) ? maxShift : 0)) : -Math.min(index * step, maxShift) + drag}px)` }}
          >
            {boats.map((b, i) => {
              const name = it && b.nameIt ? b.nameIt : b.name;
              return (
              <div className="boatfleet-pair" key={b.name} ref={i === 0 ? firstPair : undefined} aria-hidden={i !== index}>
                <button type="button" className="boatfleet-open" tabIndex={i === index ? 0 : -1} aria-label={it ? `Apri le barche ${name}` : `Open the ${name} boats`} onClick={() => { if (moved.current) return; setOpen(b.name); }} />
                <div className="boatfleet-photo">
                  <img src={b.img} alt={it && b.altIt ? b.altIt : b.alt} draggable={false} loading="lazy" />
                  {b.stock === false ? null : <StockMark src={b.img} corner="right" />}
                </div>
                <article className="boatfleet-text">
                  <p className="boatfleet-kicker">{name}</p>
                  <ul className="boatfleet-places">{b.places.map((p) => <li key={p}>{it && p === "Baunei coast" ? "Costa di Baunei" : p}</li>)}</ul>
                  <ul className="boatfleet-perks">{b.perks.map(([icon, en, italian]) => <li key={en}><span aria-hidden="true"><Icon name={icon} /></span>{it && italian ? italian : en}</li>)}</ul>
                  <div>
                    <h3>{name}</h3>
                    <p className="boatfleet-body">{it && b.bodyIt ? b.bodyIt : b.body}</p>
                  </div>
                  <span className="boatfleet-view">{it ? "Vedi" : "View"}</span>
                </article>
              </div>
              );
            })}
          </div>
        </div>
        <button className="boatfleets-prev" type="button" aria-label={it ? "Barca precedente" : "Previous boat"} disabled={index === 0} onClick={() => go(index - 1)}><UiArrowLeft /></button>
        <button className="boatfleets-next" type="button" aria-label={it ? "Barca successiva" : "Next boat"} disabled={index >= reachIndex} onClick={() => go(index + 1)}><UiArrow /></button>
      </div>

      <div
        className={`boatfleets-progress${scrub !== null ? " is-dragging" : ""}`}
        role="slider"
        tabIndex={0}
        aria-label={it ? "Scorri le barche" : "Scroll through the boats"}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={Math.round((scrub ?? (reachIndex ? index / reachIndex : 0)) * 100)}
        onPointerDown={(event) => {
          event.preventDefault();
          barDrag.current = true;
          event.currentTarget.setPointerCapture(event.pointerId);
          applyBarRatio(ratioFromPointer(event), false);
        }}
        onPointerMove={(event) => {
          if (!barDrag.current) return;
          applyBarRatio(ratioFromPointer(event), false);
        }}
        onPointerUp={(event) => {
          if (!barDrag.current) return;
          barDrag.current = false;
          applyBarRatio(ratioFromPointer(event), true);
        }}
        onPointerCancel={() => {
          barDrag.current = false;
          setScrub(null);
        }}
        onKeyDown={(event) => {
          if (event.key === "ArrowRight" || event.key === "ArrowUp") {
            event.preventDefault();
            go(index + 1);
          } else if (event.key === "ArrowLeft" || event.key === "ArrowDown") {
            event.preventDefault();
            go(index - 1);
          } else if (event.key === "Home") {
            event.preventDefault();
            go(0);
          } else if (event.key === "End") {
            event.preventDefault();
            go(reachIndex);
          }
        }}
      >
        <i style={{ width: `${(scrub ?? (reachIndex ? (index + 1) / (reachIndex + 1) : 1)) * 100}%` }} />
      </div>
      <div className="boatfleets-dots" role="tablist" aria-label={it ? "Barche" : "Boats"}>
        {boats.map((boat, i) => (
          <button
            key={boat.name}
            type="button"
            className={i === index ? "is-on" : ""}
            aria-label={it && boat.nameIt ? boat.nameIt : boat.name}
            aria-current={i === index ? "true" : undefined}
            onClick={() => go(i)}
          />
        ))}
      </div>
      {mounted && open && fleet[open] ? createPortal((() => {
        const card = boats.find((boat) => boat.name === open);
        const title = it && card?.nameIt ? card.nameIt : open;
        const list = fleet[open];
        const boat = list[Math.min(boatAt, list.length - 1)];
        const photos = boat?.photos || [];
        const shot = Math.min(shotAt, Math.max(0, photos.length - 1));
        const headings: Record<string, [string, string]> = {
          Catamaran: ["Meet our catamarans.", "I nostri catamarani."],
          Sailboat: ["Meet our sailboats.", "Le nostre barche a vela."],
          Monomaran: ["Meet our monomarans.", "I nostri monomarani."],
          RIB: ["Meet our RIBs.", "I nostri gommoni."],
          Yacht: ["Meet our yachts.", "I nostri yacht."],
        };
        const heading = headings[open]?.[it ? 1 : 0] || title;
        const pick = (nextBoat: number) => { setBoatAt(nextBoat); setShotAt(0); setExpanded(false); };
        const stepShot = (delta: number) => setShotAt((photos.length + shot + delta) % photos.length);
        const viewExperiences = () => {
          const type = open === "Yacht" ? "Motorboat" : open;
          window.dispatchEvent(new CustomEvent("sdt-boat-type", { detail: type }));
          setOpen(null);
          const catalogue = document.getElementById("catalogue");
          if (!catalogue) return;
          const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo: (target: Element, smooth: boolean, position: string) => void } | undefined } }).ScrollSmoother?.get?.();
          if (smoother) smoother.scrollTo(catalogue, true, "top 120px");
          else catalogue.scrollIntoView({ behavior: "smooth", block: "start" });
        };
        return (
        <div className="bf-sheet" role="dialog" aria-modal="true" aria-label={heading} onClick={() => setOpen(null)}>
          <button type="button" className="bf-sheet-x" aria-label={it ? "Chiudi" : "Close"} onClick={() => setOpen(null)}><UiCross /></button>
          <div className="bf-fleet" onClick={(event) => event.stopPropagation()}>
            <aside>
              <p className="bf-kicker"><Icon name="sailboat" />{it ? "La nostra flotta" : "Our fleet"}</p>
              <h2>{heading}</h2>
              <p>{it ? "Scegli una barca da esplorare." : "Choose a boat to explore."}</p>
              <ul>
                {list.map((item, itemIndex) => (
                  <li key={item.name}>
                    <button type="button" className={itemIndex === boatAt ? "is-on" : ""} onClick={() => pick(itemIndex)}>
                      <img src={item.photos[0]} alt="Sardinia travel photo" />
                      <span>{item.name}</span>
                      <i aria-hidden="true" />
                    </button>
                  </li>
                ))}
              </ul>
            </aside>
            {boat ? (
              <div className="bf-stage">
                <header>
                  <div><h3>{boat.name}</h3><p>{title}</p></div>
                  <span>{photos.length ? `${shot + 1} / ${photos.length}` : ""}</span>
                </header>
                <div className={expanded ? "bf-frame is-full" : "bf-frame"}>
                  {photos[shot] ? <img src={photos[shot]} alt="Sardinia travel photo" /> : null}
                  {photos.length > 1 ? <button type="button" className="bf-nav is-prev" aria-label={it ? "Foto precedente" : "Previous photo"} onClick={() => stepShot(-1)}><UiChevronLeft /></button> : null}
                  {photos.length > 1 ? <button type="button" className="bf-nav is-next" aria-label={it ? "Foto successiva" : "Next photo"} onClick={() => stepShot(1)}><UiChevronRight /></button> : null}
                  <button type="button" className="bf-expand" aria-label={expanded ? (it ? "Riduci" : "Shrink") : (it ? "Espandi" : "Expand")} onClick={() => setExpanded((value) => !value)}><UiArrowUpRight /></button>
                </div>
                <div className="bf-thumbs">
                  {photos.map((src, photoIndex) => (
                    <button type="button" key={src} className={photoIndex === shot ? "is-on" : ""} aria-label={`${photoIndex + 1} / ${photos.length}`} onClick={() => { setShotAt(photoIndex); setExpanded(false); }}>
                      <img src={src} alt="Sardinia travel photo" />
                    </button>
                  ))}
                </div>
                <button type="button" className="bf-experiences" onClick={viewExperiences}>
                  {it ? `Vedi le esperienze con ${boat.name}` : `View experiences with ${boat.name}`}
                </button>
              </div>
            ) : null}
          </div>
        </div>
        );
      })(), document.body) : null}
    </section>
  );
}
