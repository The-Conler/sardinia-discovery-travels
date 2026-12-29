"use client";

import { UiArrow, UiArrowUpRight } from "../UiGlyph";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";
import { StockMark } from "../stock/StockLabel";
import { useSiteLang } from "../siteLang";

type Story = {
  title: string;
  itTitle: string;
  href: string;
  img: string;
  pos?: string;
  text: string;
  itText: string;
  cta: string;
  itCta: string;
  icon: ReactNode;
};

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

const stories: Story[] = [
  {
    title: "Sea lovers",
    itTitle: "Amanti del mare",
    href: "/boat-tours",
    img: "/about/tile-sea-lovers.webp",
    text: "Clear water days, quiet coves, and coast routes planned around how you like to swim and sail.",
    itText: "Giornate di acqua limpida, cale tranquille e percorsi di costa organizzati intorno a come ti piace nuotare e navigare.",
    cta: "Explore sea experiences",
    itCta: "Scopri le esperienze in mare",
    icon: (
      <Icon>
        <path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
        <path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" />
      </Icon>
    ),
  },
  {
    title: "Inland explorers",
    itTitle: "Esploratori dell'interno",
    href: "/destinations/interlands",
    img: "/about/tile-inland-explorers.webp",
    text: "Mountain villages, quiet roads, and inland places that show another side of the island.",
    itText: "Paesi di montagna, strade tranquille e luoghi dell'interno che mostrano un altro lato dell'isola.",
    cta: "Explore inland places",
    itCta: "Scopri i luoghi dell'interno",
    icon: (
      <Icon>
        <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
      </Icon>
    ),
  },
  {
    title: "Food lovers",
    itTitle: "Amanti del cibo",
    href: "/food-and-wine",
    img: "/about/tile-food-lovers.webp",
    pos: "50% 78%",
    text: "Sardinian gastronomy at shared tables, local kitchens, and food stops chosen with care.",
    itText: "Gastronomia sarda a tavole condivise, cucine locali e soste gastronomiche scelte con cura.",
    cta: "Explore food experiences",
    itCta: "Scopri le esperienze di gusto",
    icon: (
      <Icon>
        <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
        <path d="M7 2v20" />
        <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
      </Icon>
    ),
  },
  {
    title: "Outdoor adventure",
    itTitle: "Avventura all'aperto",
    href: "/off-road",
    img: "/about/tile-outdoor-adventure.webp",
    text: "Hikes, off-road routes, and active days shaped around your pace and fitness.",
    itText: "Escursioni, percorsi fuoristrada e giornate attive organizzate intorno al tuo ritmo e alla tua forma fisica.",
    cta: "Explore outdoor days",
    itCta: "Scopri le giornate all'aperto",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="10" />
        <path d="m16.24 7.76-1.804 5.411a2 2 0 0 1-1.265 1.265L7.76 16.24l1.804-5.411a2 2 0 0 1 1.265-1.265z" />
      </Icon>
    ),
  },
  {
    title: "Family holidays",
    itTitle: "Vacanze in famiglia",
    href: "/plan-your-trip",
    img: "/about/tile-family-holidays.webp",
    pos: "50% 22%",
    text: "Trips that work for mixed ages, with room to rest, play, and explore without rush.",
    itText: "Viaggi adatti a età diverse, con spazio per riposare, giocare ed esplorare senza fretta.",
    cta: "Plan a family trip",
    itCta: "Pianifica un viaggio in famiglia",
    icon: (
      <Icon>
        <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
        <path d="M16 3.13a4 4 0 0 1 0 7.75" />
      </Icon>
    ),
  },
  {
    title: "Culture and traditions",
    itTitle: "Cultura e tradizioni",
    href: "/about-sardinia",
    img: "/about/tile-culture-traditions.webp",
    text: "Experiential tours that open local festivals, crafts, and centuries-old island traditions.",
    itText: "Tour esperienziali che aprono feste locali, artigianato e tradizioni isolane secolari.",
    cta: "Explore culture",
    itCta: "Scopri cultura e tradizioni",
    icon: (
      <Icon>
        <path d="M3 21h18" />
        <path d="M5 21V7l7-4 7 4v14" />
        <path d="M9 21v-6h6v6" />
      </Icon>
    ),
  },
];

const COUNT = stories.length;
const LEADING = COUNT;

type Geometry = { origin: number; stride: number };
type Spring = { frame: number; offset: number; velocity: number };
type Drag = { left: number; travel: number; moved: boolean; touch: boolean };

function reducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function springAt(displacement: number, velocity: number, decay: number) {
  const limited = velocity * displacement < 0 ? Math.sign(velocity) * Math.min(Math.abs(velocity), Math.abs(displacement) * decay) : velocity;
  const slope = limited + decay * displacement;
  return (time: number) => {
    const fade = Math.exp(-decay * time);
    return {
      offset: (displacement + slope * time) * fade,
      speed: (limited - decay * slope * time) * fade,
    };
  };
}

function releaseVelocity(samples: { x: number; at: number }[], now: number, windowMs = 80) {
  const last = samples.at(-1);
  const first = samples.find((sample) => now - sample.at <= windowMs);
  if (!last || !first || now <= first.at) return 0;
  return (last.x - first.x) / (now - first.at);
}

export function TravelStories() {
  const lang = useSiteLang();
  const it = lang === "it";
  const labelId = useId();
  const stripRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const [active, setActive] = useState(0);
  const api = useRef<{ step: (delta: number) => void } | null>(null);

  useEffect(() => {
    const strip = stripRef.current;
    const track = trackRef.current;
    if (!strip || !track) return;

    let geometry: Geometry | null = null;
    let spring: Spring | null = null;
    let drag: Drag | null = null;
    let pending: number | null = null;
    let settled = LEADING;
    let userMoved = false;
    let scrollTimer = 0;
    let suppressClick = false;
    const samples: { x: number; at: number }[] = [];

    const slots = () => Array.from(track.children) as HTMLElement[];

    const measure = () => {
      const items = slots();
      const first = items[0]?.getBoundingClientRect();
      const second = items[1]?.getBoundingClientRect();
      if (!first) return null;
      const box = strip.getBoundingClientRect();
      const style = getComputedStyle(strip);
      const scale = box.width / strip.clientWidth || 1;
      const rtl = style.direction === "rtl";
      const pad = Number.parseFloat(rtl ? style.paddingRight : style.paddingLeft) * scale;
      const align = rtl ? box.right - pad - first.width / 2 : box.left + pad + first.width / 2;
      geometry = {
        origin: strip.scrollLeft + (first.left + first.width / 2 - align) / scale,
        stride: second ? (second.left - first.left) / scale : strip.clientWidth || 1,
      };
      return geometry;
    };

    const position = () => {
      const geo = geometry ?? measure();
      return geo ? (strip.scrollLeft - geo.origin) / geo.stride : null;
    };

    const publish = () => {
      const current = position();
      if (current == null) return 0;
      strip.style.setProperty("--stories-position", String(current));
      return Math.max(0, Math.min(slots().length - 1, Math.round(current)));
    };

    const rebase = (left: number) => {
      const geo = geometry;
      if (!geo) return left;
      const cycles = Math.floor(((left - geo.origin) / geo.stride - (COUNT - 0.5)) / COUNT);
      if (!cycles) return left;
      const shiftSlots = -cycles * COUNT;
      const shift = shiftSlots * geo.stride;
      if (drag) drag.left += shift;
      if (spring) spring.offset += shift;
      if (pending != null) pending += shiftSlots;
      settled += shiftSlots;
      strip.style.scrollSnapType = "none";
      return left + shift;
    };

    const jump = (left: number) => {
      strip.scrollTo({ left: rebase(left), behavior: "instant" });
      settled = publish();
      markFocus(pending ?? settled);
    };

    const markFocus = (physical: number) => {
      slots().forEach((slot, index) => {
        const card = slot.querySelector<HTMLElement>(".ab-story-card");
        if (!card) return;
        const focused = index === physical;
        card.dataset.focused = focused ? "true" : "false";
        const link = card.querySelector<HTMLAnchorElement>(".ab-story-cta");
        if (link) link.tabIndex = card.dataset.copy === "true" || !focused ? -1 : 0;
      });
    };

    const announce = (physical: number) => {
      const index = ((physical % COUNT) + COUNT) % COUNT;
      const story = stories[index];
      setActive(index);
      setAnnouncement(it ? story.itTitle : story.title);
    };

    const stopSpring = () => {
      if (spring) cancelAnimationFrame(spring.frame);
      spring = null;
      delete strip.dataset.moving;
    };

    const settle = (target: number, velocity = 0) => {
      const geo = geometry ?? measure();
      if (!geo) return;
      stopSpring();
      const clamped = Math.max(0, Math.min(slots().length - 1, target));
      const destination = geo.origin + geo.stride * clamped;
      const displacement = strip.scrollLeft - destination;
      if (reducedMotion() || Math.abs(displacement) < 1) {
        jump(destination);
        pending = null;
        strip.style.scrollSnapType = "";
        announce(settled);
        return;
      }
      const raw = Number.parseFloat(getComputedStyle(strip).getPropertyValue("--stories-settle-ms"));
      const budget = Number.isFinite(raw) ? Math.max(350, Math.min(2800, raw)) : 700;
      const limit = Math.abs(geo.stride) / 100;
      const sample = springAt(displacement, Math.max(-limit, Math.min(limit, velocity)), (700 / budget) * 0.022);
      const started = performance.now();
      const motion: Spring = { frame: 0, offset: 0, velocity: sample(0).speed };
      spring = motion;
      pending = clamped;
      strip.style.scrollSnapType = "none";
      strip.dataset.moving = "";
      markFocus(clamped);
      const tick = (now: number) => {
        if (spring !== motion) return;
        const elapsed = Math.max(0, now - started);
        const next = sample(elapsed);
        motion.velocity = next.speed;
        const done = (Math.abs(next.offset) < 0.1 && Math.abs(next.speed) < 0.01) || elapsed > budget;
        jump(destination + motion.offset + (done ? 0 : next.offset));
        if (done) {
          spring = null;
          delete strip.dataset.moving;
          pending = null;
          const middle = COUNT + (((settled % COUNT) + COUNT) % COUNT);
          if (settled !== middle && geometry) jump(geometry.origin + geometry.stride * middle);
          strip.style.scrollSnapType = "";
          announce(settled);
        } else {
          motion.frame = requestAnimationFrame(tick);
        }
      };
      motion.frame = requestAnimationFrame(tick);
    };

    const nearest = (logical: number) => {
      const current = pending ?? settled;
      return [logical, COUNT + logical, 2 * COUNT + logical].reduce((best, slot) => (Math.abs(slot - current) < Math.abs(best - current) ? slot : best));
    };

    const step = (delta: number) => {
      userMoved = true;
      const current = pending ?? settled;
      settle(current + delta, spring?.velocity ?? 0);
    };
    api.current = { step };

    const showSlot = (physical: number) => {
      userMoved = true;
      settle(physical);
      strip.focus({ preventScroll: true });
    };

    measure();
    jump((geometry?.origin ?? 0) + (geometry?.stride ?? 0) * LEADING);
    setReady(true);
    strip.dataset.ready = "true";

    const onScroll = () => {
      const left = rebase(strip.scrollLeft);
      if (left !== strip.scrollLeft) strip.scrollLeft = left;
      settled = publish();
      if (spring) return;
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        if (spring || drag) return;
        const current = position();
        if (current == null) return;
        settle(Math.round(current));
      }, 150);
    };

    const onKey = (event: KeyboardEvent) => {
      if (event.target !== strip || event.altKey || event.ctrlKey || event.metaKey) return;
      if (event.key === "Home" || event.key === "End") {
        event.preventDefault();
        userMoved = true;
        settle(nearest(event.key === "Home" ? 0 : COUNT - 1));
        return;
      }
      if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
      event.preventDefault();
      const rtl = getComputedStyle(strip).direction === "rtl";
      const forward = event.key === "ArrowRight" ? !rtl : rtl;
      step(forward ? 1 : -1);
    };

    let pointer: { id: number; x: number; y: number; touch: boolean; moved: boolean } | null = null;

    const endPointer = (event: PointerEvent) => {
      if (!pointer || event.pointerId !== pointer.id) return;
      const moved = pointer.moved;
      pointer = null;
      window.removeEventListener("pointermove", movePointer);
      window.removeEventListener("pointerup", endPointer);
      window.removeEventListener("pointercancel", endPointer);
      delete strip.dataset.dragging;
      if (strip.hasPointerCapture(event.pointerId)) strip.releasePointerCapture(event.pointerId);
      suppressClick = moved && event.type === "pointerup";
      const active = drag;
      drag = null;
      if (!active) return;
      if (!moved) return;
      const geo = geometry ?? measure();
      const velocity = event.type === "pointerup" ? releaseVelocity(samples, event.timeStamp) : 0;
      let target = publish();
      if (geo) {
        const stride = geo.stride;
        const projected = Math.max(-0.75 * Math.abs(stride), Math.min(0.75 * Math.abs(stride), 160 * -velocity));
        const threshold = Math.max(24, Math.min(60, 0.15 * Math.abs(stride)));
        const snapped = Math.round((strip.scrollLeft - geo.origin + projected) / stride);
        const travel = strip.scrollLeft - active.left;
        const reversed = travel * projected < 0 && Math.abs(projected) >= threshold;
        if (Math.abs(travel) < threshold || reversed) target = snapped;
        else {
          const startSlot = active.left / stride;
          target = travel / stride > 0 ? Math.max(snapped, Math.floor(startSlot + 0.05) + 1) : Math.min(snapped, Math.ceil(startSlot - 0.05) - 1);
        }
        if (active.touch) {
          const start = Math.round((active.left - geo.origin) / stride);
          target = Math.max(start - 1, Math.min(start + 1, target));
        }
      }
      settle(target, -velocity);
    };

    const movePointer = (event: PointerEvent) => {
      if (!pointer || event.pointerId !== pointer.id) return;
      const dx = event.clientX - pointer.x;
      if (!pointer.moved) {
        const dy = Math.abs(event.clientY - pointer.y);
        if (pointer.touch && dy >= 5 && dy > Math.abs(dx)) {
          endPointer(event);
          return;
        }
        if (Math.abs(dx) < 5) return;
        pointer.moved = true;
        strip.dataset.dragging = "";
        strip.setPointerCapture(event.pointerId);
        stopSpring();
        pending = null;
        if (!reducedMotion()) strip.dataset.moving = "";
        strip.style.scrollSnapType = "none";
        drag = { left: strip.scrollLeft, travel: 0, moved: true, touch: pointer.touch };
      }
      samples.push({ x: event.clientX, at: event.timeStamp });
      if (samples.length > 16) samples.splice(0, samples.length - 8);
      if (drag) {
        drag.travel = dx;
        jump(drag.left - dx);
      }
    };

    const startPointer = (event: PointerEvent) => {
      suppressClick = false;
      if (pointer || !event.isPrimary || event.button !== 0) return;
      if (event.pointerType !== "mouse" && event.pointerType !== "touch") return;
      pointer = { id: event.pointerId, x: event.clientX, y: event.clientY, touch: event.pointerType === "touch", moved: false };
      samples.length = 0;
      samples.push({ x: event.clientX, at: event.timeStamp });
      window.addEventListener("pointermove", movePointer, { passive: true });
      window.addEventListener("pointerup", endPointer, { passive: true });
      window.addEventListener("pointercancel", endPointer, { passive: true });
    };

    const onClickCapture = (event: MouseEvent) => {
      if (!suppressClick) return;
      suppressClick = false;
      event.preventDefault();
      event.stopPropagation();
    };

    const onWheel = (event: WheelEvent) => {
      if (event.ctrlKey) return;
      const horizontal = event.shiftKey ? event.deltaY || event.deltaX : event.deltaX;
      const vertical = event.shiftKey ? 0 : event.deltaY;
      if (Math.abs(horizontal) <= Math.abs(vertical) * 1.5) return;
      event.preventDefault();
      userMoved = true;
      stopSpring();
      pending = null;
      strip.style.scrollSnapType = "none";
      if (!reducedMotion()) strip.dataset.moving = "";
      const unit = event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? strip.clientWidth : 1;
      jump(strip.scrollLeft + horizontal * unit);
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => settle(publish()), 150);
    };

    const onSlotClick = (event: Event) => {
      const button = (event.target as HTMLElement).closest<HTMLButtonElement>("[data-story-slot]");
      if (!button || suppressClick) return;
      showSlot(Number(button.dataset.storySlot));
    };

    const remeasure = () => {
      const logical = ((settled % COUNT) + COUNT) % COUNT;
      measure();
      if (!geometry) return;
      jump(geometry.origin + geometry.stride * (COUNT + logical));
    };

    strip.style.touchAction = "pan-y pinch-zoom";
    strip.addEventListener("scroll", onScroll, { passive: true });
    strip.addEventListener("keydown", onKey);
    strip.addEventListener("pointerdown", startPointer);
    strip.addEventListener("click", onClickCapture, true);
    strip.addEventListener("wheel", onWheel, { passive: false });
    track.addEventListener("click", onSlotClick);
    const resize = new ResizeObserver(remeasure);
    resize.observe(strip);
    window.addEventListener("resize", remeasure);

    const images = new IntersectionObserver((entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      strip.querySelectorAll("img").forEach((img) => {
        img.decode?.().catch(() => undefined);
      });
      images.disconnect();
    }, { rootMargin: "1000px 0px" });
    images.observe(strip);

    return () => {
      stopSpring();
      window.clearTimeout(scrollTimer);
      resize.disconnect();
      images.disconnect();
      window.removeEventListener("resize", remeasure);
      strip.removeEventListener("scroll", onScroll);
      strip.removeEventListener("keydown", onKey);
      strip.removeEventListener("pointerdown", startPointer);
      strip.removeEventListener("click", onClickCapture, true);
      strip.removeEventListener("wheel", onWheel);
      track.removeEventListener("click", onSlotClick);
      window.removeEventListener("pointermove", movePointer);
      window.removeEventListener("pointerup", endPointer);
      window.removeEventListener("pointercancel", endPointer);
      strip.style.touchAction = "";
      api.current = null;
    };
  }, [it]);

  const copies = [0, 1, 2];

  return (
    <div className="ab-stories">
      <div className="ab-stories-head">
        <div className="ab-stories-intro">
          <p className="ab-kicker">{it ? "Cosa organizziamo" : "What we plan"}</p>
          <h2 id="ab-plan-title" className="ab-title">
            {it ? <>Viaggi costruiti intorno a <em>come ti piace viaggiare</em></> : <>Trips shaped around <em>how you like to travel</em></>}
          </h2>
          <p className="ab-lead">
            {it
              ? "Dagli amanti del mare agli esploratori dell'interno, dalla gastronomia sarda all'avventura all'aperto, costruiamo le giornate intorno a te."
              : "From lovers of the sea to inland explorers, from Sardinian gastronomy to outdoor adventure, we build the days around you."}
          </p>
          <a className="ab-stories-plan" href="/plan-your-trip">{it ? "Pianifica il viaggio" : "Plan your trip"}</a>
        </div>
        <div className="ab-stories-nav ab-stories-nav--desktop">
          <button type="button" aria-label={it ? "Storia precedente" : "Previous story"} onClick={() => api.current?.step(-1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6 9 12l6 6" /></svg>
          </button>
          <button type="button" aria-label={it ? "Storia successiva" : "Next story"} onClick={() => api.current?.step(1)}>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
          </button>
        </div>
      </div>

      <section
        ref={stripRef}
        className="ab-stories-strip"
        aria-labelledby={labelId}
        aria-roledescription="carousel"
        tabIndex={0}
        data-ready={ready ? "true" : "false"}
        style={{ ["--story-leading" as string]: LEADING, ["--stories-position" as string]: LEADING }}
      >
        <span id={labelId} className="sr-only">{it ? "Modi di viaggiare" : "Ways to travel"}</span>
        <div className="ab-stories-track" ref={trackRef}>
          {copies.flatMap((copy) => stories.map((story, index) => {
            const physical = copy * COUNT + index;
            const duplicate = copy !== 1;
            const title = it ? story.itTitle : story.title;
            return (
              <div className="ab-story-slot" style={{ ["--stories-slot" as string]: physical }} aria-hidden={duplicate || undefined} key={`${copy}-${story.title}`}>
                <article className="ab-story-card" data-copy={duplicate ? "true" : "false"} data-focused={physical === LEADING ? "true" : "false"}>
                  <img className="ab-story-photo" src={story.img} alt="Sardinia travel photo" draggable={false} loading="lazy" decoding="async" style={story.pos ? { objectPosition: story.pos } : undefined} />
                  <StockMark src={story.img} />
                  <div className="ab-story-shade" aria-hidden="true" />
                  <button type="button" className="ab-story-hit" tabIndex={-1} data-story-slot={physical} aria-label={title} />
                  <div className="ab-story-badge">
                    <span className="ab-story-icon">{story.icon}</span>
                    <span>{title}</span>
                  </div>
                  <div className="ab-story-copy">
                    <div className="ab-story-title-track">
                      <h3 className="ab-story-title">{title}</h3>
                    </div>
                    <div className="ab-story-detail">
                      <p>{it ? story.itText : story.text}</p>
                      <a className="ab-story-cta" href={story.href} tabIndex={duplicate || physical !== LEADING ? -1 : 0}>
                        {it ? story.itCta : story.cta}
                        <UiArrowUpRight />
                      </a>
                    </div>
                  </div>
                </article>
              </div>
            );
          }))}
        </div>
      </section>

      <div className="ab-stories-dots" aria-hidden="true">
        {stories.map((story, index) => <span key={story.title} className={index === active ? "is-on" : ""} />)}
      </div>
      <div className="ab-stories-nav ab-stories-nav--mobile">
        <button type="button" aria-label={it ? "Storia precedente" : "Previous story"} onClick={() => api.current?.step(-1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 6 9 12l6 6" /></svg>
        </button>
        <button type="button" aria-label={it ? "Storia successiva" : "Next story"} onClick={() => api.current?.step(1)}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9 6 6 6-6 6" /></svg>
        </button>
      </div>
      <p className="sr-only" aria-live="polite" aria-atomic="true">{announcement}</p>
      <div className="ab-plan-grid">
        {stories.map((story) => {
          const title = it ? story.itTitle : story.title;
          return (
            <a className="ab-plan-card" href={story.href} key={story.title}>
              <img src={story.img} alt="Sardinia travel photo" style={story.pos ? { objectPosition: story.pos } : undefined} />
              <StockMark src={story.img} />
              <span className="ab-plan-shade" aria-hidden="true" />
              <span className="ab-plan-copy">
                <strong>{title}</strong>
                <span>{it ? story.itText : story.text}</span>
              </span>
              <span className="ab-plan-go" aria-hidden="true">
                <UiArrow />
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
