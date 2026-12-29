"use client";

import { UiArrow, UiArrowDown, UiCross } from "../UiGlyph";

import { useEffect, useState, type MouseEvent } from "react";
import { createPortal } from "react-dom";
import { useSiteLang } from "../siteLang";
import { StockLabel } from "../stock/StockLabel";
import {
  AIRPORTS,
  COPY,
  ISLAND,
  ISLANDS,
  PACE,
  PHOTOS,
  PORTS,
  TIPS,
  type Place,
} from "./data";

function headerOffset() {
  const header = document.querySelector<HTMLElement>(".travel-header");
  return Math.round((header?.getBoundingClientRect().bottom ?? 72) + 28);
}

function scrollToId(id: string) {
  const target = document.getElementById(id);
  if (!target) return;
  const offset = headerOffset();
  const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo: (el: Element, smooth: boolean, position: string) => void } | undefined } }).ScrollSmoother?.get?.();
  if (smoother) smoother.scrollTo(target, true, `top ${offset}px`);
  else {
    const top = target.getBoundingClientRect().top + window.scrollY - offset;
    window.scrollTo({ top, behavior: "smooth" });
  }
}

function go(id: string) {
  return (event: MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    scrollToId(id);
  };
}

function Arrow() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
    </svg>
  );
}

function CardPill({ label }: { label: string }) {
  return (
    <span className="button-02 as-pill">
      <span className="inner">{label}</span>
      <span className="circle" aria-hidden="true"><span><UiArrow /></span></span>
    </span>
  );
}

function Plane() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" />
    </svg>
  );
}

function Ship() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M3 16.5 5 20h14l2-3.5" /><path d="M4 16.5 6.2 9H12l2 3.5h5.2" /><path d="M12 9V4" /><path d="M12 4h4l-1 2.5" />
    </svg>
  );
}

function TipIcon({ name }: { name: string }) {
  const common = { viewBox: "0 0 24 24", "aria-hidden": true as const };
  if (name === "sun") return <svg {...common}><circle cx="12" cy="12" r="3.2" /><path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6 6l1.6 1.6M16.4 16.4 18 18M18 6l-1.6 1.6M7.6 16.4 6 18" /></svg>;
  if (name === "chat") return <svg {...common}><path d="M5 16.5 3.8 20 8 18.2A8 8 0 1 0 5 16.5Z" /></svg>;
  if (name === "card") return <svg {...common}><rect x="3" y="6" width="18" height="12" rx="2" /><path d="M3 10h18" /></svg>;
  if (name === "car") return <svg {...common}><path d="M4 15.5 6 10h12l2 5.5" /><path d="M3.5 16.5h17V19H3.5z" /><circle cx="7.5" cy="18.2" r="1.2" /><circle cx="16.5" cy="18.2" r="1.2" /></svg>;
  if (name === "plug") return <svg {...common}><path d="M8 8V3.5M16 8V3.5" /><path d="M7 8h10v4a5 5 0 0 1-10 0V8Z" /><path d="M12 17v3.5" /></svg>;
  if (name === "phone") return <svg {...common}><path d="M8 3.5h8v17H8z" /><path d="M11 18.5h2" /></svg>;
  if (name === "wifi") return <svg {...common}><path d="M5 10.5a9 9 0 0 1 14 0" /><path d="M7.5 13.2a5.5 5.5 0 0 1 9 0" /><path d="M10.2 15.8a2.2 2.2 0 0 1 3.6 0" /><path d="M12 18.5h.01" /></svg>;
  if (name === "waves") return <svg {...common}><path d="M3 14c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" /><path d="M3 18c2 0 2-2 4-2s2 2 4 2 2-2 4-2 2 2 4 2" /></svg>;
  return <svg {...common}><circle cx="12" cy="12" r="8" /><path d="M12 11v5" /><path d="M12 8h.01" /></svg>;
}

function Slot({ src, className }: { src: string | null; className?: string }) {
  return (
    <div className={`as-slot${src ? "" : " is-empty"}${className ? ` ${className}` : ""}`}>
      {src ? <img src={src} alt="Sardinia travel photo" /> : null}
    </div>
  );
}

const MAP_LABEL: Record<string, { dx: number; dy: number; anchor: "start" | "middle" | "end" }> = {
  olb: { dx: 12, dy: -12, anchor: "start" },
  aho: { dx: -12, dy: -10, anchor: "end" },
  cag: { dx: 0, dy: 20, anchor: "middle" },
  olbia: { dx: -14, dy: 18, anchor: "end" },
  "golfo-aranci": { dx: 0, dy: -16, anchor: "middle" },
  "porto-torres": { dx: 0, dy: -16, anchor: "middle" },
  arbatax: { dx: -16, dy: -12, anchor: "end" },
  "cagliari-port": { dx: 0, dy: 20, anchor: "middle" },
};

function mapName(place: Place, lang: string) {
  if (place.id === "olb") return "Olbia";
  if (place.id === "aho") return "Alghero";
  if (place.id === "cag") return "Cagliari";
  return place.name[lang];
}

function Map({ places, active, onPick }: { places: Place[]; active: string | null; onPick?: (id: string) => void }) {
  const lang = useSiteLang();
  return (
    <svg className="as-map" viewBox="0 0 240 460" role="img" aria-label={COPY[lang].mapLabel}>
      <path d={ISLAND} />
      {places.map((place) => {
        const label = MAP_LABEL[place.id] ?? { dx: 0, dy: -12, anchor: "middle" as const };
        return (
          <g
            key={place.id}
            className={`as-pin${active === place.id ? " is-on" : ""}`}
            transform={`translate(${place.x} ${place.y})`}
            role={onPick ? "button" : undefined}
            tabIndex={onPick ? 0 : undefined}
            aria-label={place.name[lang]}
            onClick={() => onPick?.(place.id)}
            onKeyDown={(event) => {
              if (!onPick) return;
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                onPick(place.id);
              }
            }}
          >
            <circle className="as-hit" r="16" />
            <circle className="as-halo" r="11" />
            <circle className="as-dot" r="4.2" />
            <text className="as-pin-short" y="-12">{place.code ?? place.name[lang].split(" ")[0]}</text>
            <text className="as-pin-full" x={label.dx} y={label.dy} textAnchor={label.anchor}>{mapName(place, lang)}</text>
          </g>
        );
      })}
    </svg>
  );
}

function Rows({ places, open, setOpen, hover, setHover }: {
  places: Place[];
  open: string[];
  setOpen: (id: string) => void;
  hover: string | null;
  setHover: (id: string | null) => void;
}) {
  const lang = useSiteLang();
  const t = COPY[lang];
  return (
    <div className="as-rows">
      {places.map((place) => {
        const on = open.includes(place.id);
        return (
          <article key={place.id} id={`as-place-${place.id}`} className={`as-row acc${on ? " is-open" : ""}`}>
            <button
              type="button"
              className="acc-q"
              aria-expanded={on}
              onMouseEnter={() => setHover(place.id)}
              onMouseLeave={() => setHover(null)}
              onFocus={() => setHover(place.id)}
              onBlur={() => setHover(null)}
              onClick={() => setOpen(place.id)}
            >
              <span className="as-row-ico">{place.code ? <Plane /> : <Ship />}</span>
              <span className="as-row-copy">
                <strong>{place.name[lang]}</strong>
                <span>{place.area[lang]}</span>
              </span>
              {place.code ? <span className="as-code">{place.code}</span> : <span className="as-code" />}
              <span className="as-go acc-icon is-chev" aria-hidden="true"><Arrow /></span>
            </button>
            <div className="as-fold acc-a">
              <div className="acc-in">
                <div className="as-fold-inner acc-body">
                  <p>{place.body[lang]}</p>
                  {place.operators.length > 0 ? (
                    <p className="as-ops"><span>{t.operators}</span> {place.operators.join(", ")}</p>
                  ) : null}
                  <p className="as-links">
                    {place.links.map((link) => (
                      <a key={link.href} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noreferrer" : undefined}>
                        {link.label[lang]}
                      </a>
                    ))}
                  </p>
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}

export function AboutSardiniaView() {
  const lang = useSiteLang();
  const t = COPY[lang];
  const [mode, setMode] = useState<"plane" | "ferry">("plane");
  const [openPlaces, setOpenPlaces] = useState<string[]>([]);
  const [hover, setHover] = useState<string | null>(null);
  const [pace, setPace] = useState<string | null>(null);
  const [island, setIsland] = useState<string | null>(null);
  const [tips, setTips] = useState<string[]>([]);
  const [guideOpen, setGuideOpen] = useState(false);
  const [guideShown, setGuideShown] = useState(false);
  const [phone, setPhone] = useState(false);
  const places = mode === "plane" ? AIRPORTS : PORTS;

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => {
      setPhone(mq.matches);
      if (!mq.matches) setGuideOpen(false);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    if (!guideOpen) {
      setGuideShown(false);
      return;
    }
    const frame = window.requestAnimationFrame(() => setGuideShown(true));
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGuideOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.cancelAnimationFrame(frame);
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [guideOpen]);

  const openPlace = (id: string) => {
    setHover(id);
    setOpenPlaces((curr) => (curr.includes(id) ? curr : [...curr, id]));
    window.requestAnimationFrame(() => scrollToId(`as-place-${id}`));
  };

  useEffect(() => {
    const root = document.querySelector(".as-page");
    if (!root) return;
    const nodes = [...root.querySelectorAll<HTMLElement>(".as-reveal")];
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduce) {
      nodes.forEach((node) => node.classList.add("is-in"));
      return;
    }
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-in");
        io.unobserve(entry.target);
      });
    }, { threshold: 0.14 });
    nodes.forEach((node) => io.observe(node));
    root.classList.add("is-ready");
    return () => io.disconnect();
  }, []);

  const pickMode = (next: "plane" | "ferry") => {
    setMode(next);
    setHover(null);
    setOpenPlaces([]);
  };
  const togglePlace = (id: string) => setOpenPlaces((curr) => curr.includes(id) ? curr.filter((item) => item !== id) : [...curr, id]);
  const toggleTip = (id: string) => setTips((curr) => curr.includes(id) ? curr.filter((item) => item !== id) : [...curr, id]);

  return (
    <div className="as-page">
      <section className="as-hero" aria-labelledby="as-title">
        <Slot src={PHOTOS.hero} className="as-hero-media" />
        <div className="as-hero-shade" aria-hidden="true" />
        <StockLabel />
        <div className="as-hero-copy">
          <p className="as-eyebrow">{t.eyebrow}</p>
          <p className="as-badge">{t.badge}</p>
          <h1 id="as-title"><span>{t.titleA}</span><span>{t.titleB}</span></h1>
          <p className="as-lead">{t.lead}</p>
          <div className="as-jumps">
            {t.jumps.map((jump) => (
              <a key={jump.href} href={jump.href} onClick={go(jump.href.slice(1))}>{jump.label} <UiArrowDown /></a>
            ))}
          </div>
          <button type="button" className="as-guide" aria-haspopup="dialog" aria-expanded={guideOpen} onClick={() => setGuideOpen(true)}>
            <span className="as-guide-icon" aria-hidden="true">
              <svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="8.2" /><path d="m14.6 9.4-1.5 4.3-4.3 1.5 1.5-4.3 4.3-1.5Z" /></svg>
            </span>
            <span className="as-guide-copy">
              <strong>{t.explore}</strong>
              <small>{t.exploreLead}</small>
            </span>
            <span className="as-guide-go" aria-hidden="true"><UiArrow /></span>
          </button>
        </div>
      </section>
      {guideOpen && typeof document !== "undefined" ? createPortal(
        <div className={`as-guide-sheet${guideShown ? " is-open" : ""}`} role="presentation">
          <button type="button" className="as-guide-dim" aria-label={lang === "it" ? "Chiudi" : "Close"} onClick={() => setGuideOpen(false)} />
          <div className="as-guide-panel" role="dialog" aria-modal="true" aria-labelledby="as-guide-title">
            <div className="as-guide-handle" aria-hidden="true"><span /></div>
            <div className="as-guide-head">
              <h2 id="as-guide-title">{t.explore}</h2>
              <button type="button" className="as-guide-close" aria-label={lang === "it" ? "Chiudi" : "Close"} onClick={() => setGuideOpen(false)}><UiCross /></button>
            </div>
            <div className="as-guide-list">
              {t.jumps.map((jump) => (
                <button
                  type="button"
                  key={jump.href}
                  onClick={() => {
                    setGuideOpen(false);
                    window.setTimeout(() => scrollToId(jump.href.slice(1)), 80);
                  }}
                >
                  <span>{jump.label}</span>
                  <UiArrow />
                </button>
              ))}
            </div>
          </div>
        </div>,
        document.body,
      ) : null}

      <section className="as-discover as-reveal">
        <div className="as-discover-photo">
          <Slot src={PHOTOS.discover} />
          <StockLabel />
        </div>
        <div>
          <h2>{t.discoverTitle}</h2>
          <p>{t.discover}</p>
        </div>
      </section>

      <section className="as-here as-reveal" id="getting-here">
        <h2>{t.hereTitle}</h2>
        <p className="as-sub">{t.hereLead}</p>
        <div className="as-seg" role="tablist">
          <span className={`as-seg-pill${mode === "ferry" ? " is-ferry" : ""}`} aria-hidden="true" />
          <button type="button" role="tab" aria-selected={mode === "plane"} onClick={() => pickMode("plane")}><Plane />{t.plane}</button>
          <button type="button" role="tab" aria-selected={mode === "ferry"} onClick={() => pickMode("ferry")}><Ship />{t.ferry}</button>
        </div>
        <div className="as-here-grid">
          <div className="as-map-panel">
            <Map places={places} active={hover ?? openPlaces[openPlaces.length - 1] ?? null} onPick={phone ? openPlace : undefined} />
          </div>
          <Rows places={places} open={openPlaces} setOpen={togglePlace} hover={hover} setHover={setHover} />
        </div>
      </section>

      <section className="as-pace as-reveal" id="getting-around">
        <h2>{t.paceTitle}</h2>
        <div className="as-pace-grid">
          {PACE.map((item, index) => (
            <button type="button" key={item.id} className={`as-card${pace === item.id ? " is-on" : ""}`} aria-expanded={pace === item.id} onClick={() => setPace(pace === item.id ? null : item.id)}>
              <Slot src={PHOTOS.pace[index]} />
              <span className="as-card-shade" aria-hidden="true" />
              <StockLabel />
              <span className="as-card-copy">
                <span className="as-card-line">{item.line[lang]}</span>
                <strong className="as-card-title">{item.title[lang]}</strong>
                <span className="as-card-go" aria-hidden="true"><UiArrow /></span>
                <CardPill label={item.title[lang]} />
              </span>
            </button>
          ))}
        </div>
        <div className={`acc${pace ? " is-open" : ""}`}>
          <div className="as-fold acc-a">
            <div className="acc-in">
            <div className="as-panel acc-body">
              {PACE.filter((item) => item.id === pace).map((item) => (
                <div key={item.id}>
                  <h3>{item.title[lang]}</h3>
                  <p>{item.body[lang]}</p>
                  {item.links.length > 0 ? (
                    <p className="as-links">
                      {item.links.map((link) => (
                        <a key={link.href} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noreferrer" : undefined}>{link.label[lang]}</a>
                      ))}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
            </div>
          </div>
        </div>
      </section>

      <section className="as-islands as-reveal" id="islands">
        <h2>{t.islandsTitle}</h2>
        <p className="as-sub">{t.islandsLead}</p>
        <div className="as-island-grid">
          {ISLANDS.map((item, index) => (
            <button type="button" key={item.id} className={`as-island${island === item.id ? " is-on" : ""}`} aria-expanded={island === item.id} onClick={() => setIsland(island === item.id ? null : item.id)}>
              <Slot src={PHOTOS.islands[index]} />
              <span className="as-card-shade" aria-hidden="true" />
              <StockLabel />
              <span className="as-card-copy">
                <span className="as-card-line">{item.access[lang]}</span>
                <strong className="as-card-title">{item.name}</strong>
                <span className="as-card-go" aria-hidden="true"><UiArrow /></span>
                <CardPill label={item.name} />
              </span>
            </button>
          ))}
        </div>
        <div className={`acc${island ? " is-open" : ""}`}>
          <div className="as-fold acc-a">
            <div className="acc-in">
            <div className="as-panel acc-body">
              {ISLANDS.filter((item) => item.id === island).map((item) => (
                <div key={item.id}>
                  <h3>{item.name}</h3>
                  <p><strong>{t.reach}.</strong> {item.reach[lang]}</p>
                  <p><strong>{t.see}.</strong> {item.see[lang]}</p>
                  <p><strong>{t.rules}.</strong> {item.rules[lang]}</p>
                  {item.links.length > 0 ? (
                    <p className="as-links">
                      {item.links.map((link) => (
                        <a key={link.href + link.label.en} href={link.href} target={link.href.startsWith("http") ? "_blank" : undefined} rel={link.href.startsWith("http") ? "noreferrer" : undefined}>{link.label[lang]}</a>
                      ))}
                    </p>
                  ) : null}
                </div>
              ))}
            </div>
            </div>
          </div>
        </div>
      </section>

      <section className="as-know as-reveal" aria-labelledby="as-know-title">
        <h2 id="as-know-title">{t.knowTitle}</h2>
        <div className="as-tips">
          {TIPS.map((tip) => {
            const on = tips.includes(tip.id);
            return (
              <div key={tip.id} className={`as-tip acc${on ? " is-open" : ""}`}>
                <button type="button" className="acc-q" aria-expanded={on} onClick={() => toggleTip(tip.id)}>
                  <TipIcon name={tip.icon} />
                  <span>{tip.title[lang]}</span>
                  <i className="acc-icon is-plus" aria-hidden="true" />
                </button>
                <div className="as-fold acc-a">
                  <div className="acc-in"><p className="acc-body">{tip.body[lang]}</p></div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <section className="as-cta as-reveal" aria-labelledby="as-cta-title">
        <div className="as-cta-media" aria-hidden="true">
          <img src={PHOTOS.hero ?? ""} alt="" />
        </div>
        <StockLabel />
        <div className="as-cta-shade" aria-hidden="true" />
        <div className="as-cta-copy">
          <h2 id="as-cta-title">
            {t.ctaA}{" "}
            <span className="as-cta-accent">{t.ctaB}</span>
          </h2>
          <p>{t.ctaNote}</p>
          <a className="button-02 as-pill" href="/plan-your-trip">
            <span className="inner">{t.ctaLabel}</span>
            <span className="circle" aria-hidden="true"><span><UiArrow /></span></span>
          </a>
        </div>
      </section>
    </div>
  );
}
