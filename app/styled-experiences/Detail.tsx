"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { HIcon } from "../hotels/icons";
import { StockMark } from "../stock/StockLabel";
import { useSiteLang } from "../siteLang";
import type { StyledCard } from "./data";
import "../boat-tours/boat-experience.css";
import "./styled.css";

function t(copy: { en: string; it: string }, it: boolean) {
  return it ? copy.it : copy.en;
}

export function Detail({ card }: { card: StyledCard }) {
  const it = useSiteLang() === "it";
  const [mounted, setMounted] = useState(false);
  const [barOn, setBarOn] = useState(false);
  const [light, setLight] = useState<number | null>(null);
  const statsRef = useRef<HTMLUListElement>(null);
  const back = card.group === "escursioni"
    ? { href: "/escursioni", en: "Escursioni", it: "Escursioni" }
    : card.group === "kayak"
      ? { href: "/kayak", en: "Kayak", it: "Kayak" }
      : card.group === "shepherd-experiences"
        ? { href: "/shepherd-experiences", en: "Shepherd experiences", it: "Esperienze del pastore" }
        : card.group === "workshop"
          ? { href: "/workshop", en: "Workshop", it: "Laboratorio" }
          : { href: "/cooking-class", en: "Cooking class", it: "Corso di cucina" };
  const stats = [
    card.duration && { icon: "clock", label: it ? "Durata" : "Duration", value: t(card.duration, it) },
    card.people && { icon: "users", label: it ? "Partecipanti" : "Participants", value: t(card.people, it) },
    card.place && { icon: "pin", label: it ? "Dove" : "Location", value: t(card.place, it) },
    card.when && { icon: "clock", label: "", value: t(card.when, it) },
  ].filter(Boolean) as { icon: string; label: string; value: string }[];
  const shots = card.gallery?.length ? card.gallery : [card.image];
  const preview = shots.slice(0, 3);
  const rest = shots.slice(3);
  const moreLabel = it ? `Altre ${rest.length} foto` : `${rest.length} more photos`;
  const closeLabel = it ? "Chiudi" : "Close";
  const prevLabel = it ? "Foto precedente" : "Previous photo";
  const nextLabel = it ? "Foto successiva" : "Next photo";
  const bar = card.duration
    ? { label: it ? "Durata" : "Duration", value: card.duration }
    : card.when
      ? { label: it ? "Partenza" : "Departure", value: card.when }
      : card.people
        ? { label: it ? "Partecipanti" : "Participants", value: card.people }
        : card.place
          ? { label: it ? "Dove" : "Location", value: card.place }
          : null;

  useEffect(() => { setMounted(true); }, []);
  useEffect(() => {
    if (light == null) return;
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
    const onWheel = (event: WheelEvent) => { event.preventDefault(); };
    const onTouch = (event: TouchEvent) => { event.preventDefault(); };
    const pin = () => {
      if (Math.abs(visualY() - y) <= 1) return;
      if (typeof smoother?.scrollTo === "function") smoother.scrollTo(y, false);
      else window.scrollTo(0, y);
    };
    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("touchmove", onTouch, { passive: false });
    window.addEventListener("scroll", pin);
    return () => {
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("touchmove", onTouch);
      window.removeEventListener("scroll", pin);
      root.style.overflow = prevRoot;
      body.style.overflow = prevBody;
      if (typeof smoother?.scrollTo === "function") smoother.scrollTo(y, false);
      else window.scrollTo(0, y);
      smoother?.paused?.(false);
    };
  }, [light]);
  useEffect(() => {
    if (light == null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setLight(null);
      if (event.key === "ArrowRight") setLight((index) => index == null ? index : (index + 1) % shots.length);
      if (event.key === "ArrowLeft") setLight((index) => index == null ? index : (index - 1 + shots.length) % shots.length);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [light, shots.length]);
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

  return (
    <div className="xd">
      <header>
        <div className="xd-head">
          <a className="xd-back" href={back.href}><HIcon name="arrowLeft" size={18} />{it ? back.it : back.en}</a>
        </div>
        <h1>{t(card.title, it)}</h1>
        <p className="xd-sub">{t(card.text, it)}</p>
        <p className="xd-meta"><span>{t(card.badge, it)}</span></p>
      </header>
      <div className={shots.length < 2 ? "xd-gallery sx-solo" : "xd-gallery"}>
        {preview.map((src, index) => {
          const lastWithMore = index === preview.length - 1 && rest.length > 0;
          return (
            <div className={index === 0 ? "xd-shot xd-shot-main" : "xd-shot"} key={src}>
              <img src={src} alt="" />
              <StockMark src={src} />
              {lastWithMore ? (
                <button type="button" className="sx-more" onClick={() => setLight(index)} aria-label={moreLabel}>
                  +{rest.length}
                </button>
              ) : null}
            </div>
          );
        })}
      </div>
      {stats.length ? (
        <ul className="xd-stats" ref={statsRef}>
          {stats.map((item) => (
            <li key={`${item.icon}-${item.value}`}><HIcon name={item.icon} size={24} /><strong>{item.value}</strong>{item.label ? <span>{item.label}</span> : null}</li>
          ))}
        </ul>
      ) : null}
      {card.blocks.map((block) => (
        <section className="xd-section" key={block.title.en}>
          <h2>{t(block.title, it)}</h2>
          <ul className="sx-lines">
            {block.lines.map((line) => <li key={line.en}>{t(line, it)}</li>)}
          </ul>
        </section>
      ))}
      {mounted && light != null ? createPortal(
        <div className="xd-light" role="dialog" aria-modal="true" aria-label={moreLabel} onClick={() => setLight(null)}>
          <button type="button" className="xd-light-x" aria-label={closeLabel} onClick={() => setLight(null)}>×</button>
          {shots.length > 1 ? (
            <button type="button" className="xd-side is-prev" aria-label={prevLabel} onClick={(event) => { event.stopPropagation(); setLight((index) => index == null ? index : (index - 1 + shots.length) % shots.length); }}>
              <HIcon name="arrowLeft" size={22} />
            </button>
          ) : null}
          <figure onClick={(event) => event.stopPropagation()}>
            <img src={shots[light]} alt="" />
          </figure>
          {shots.length > 1 ? (
            <button type="button" className="xd-side is-next" aria-label={nextLabel} onClick={(event) => { event.stopPropagation(); setLight((index) => index == null ? index : (index + 1) % shots.length); }}>
              <HIcon name="arrowRight" size={22} />
            </button>
          ) : null}
          <p className="sx-light-count">{light + 1} / {shots.length}</p>
        </div>,
        document.body,
      ) : null}
      {mounted && bar ? createPortal(
        <div className={`xd-bar${barOn ? " is-on" : ""}`}>
          <p><small>{bar.label}</small><strong>{t(bar.value, it)}</strong></p>
          <button type="button" onClick={() => { window.location.href = "/contact"; }}>{it ? "Contattaci" : "Ask about this"} <HIcon name="arrowRight" size={18} /></button>
        </div>,
        document.body,
      ) : null}
    </div>
  );
}
