"use client";

import { useEffect, useRef } from "react";
import { siteZoom } from "../siteZoom";

export type BlueZoneCard = {
  id: string;
  title: string;
  text: string;
  image: string;
  badge: string;
  href?: string;
};

const EASE = "cubic-bezier(0.16, 1, 0.3, 1)";
const TRANS = `flex-basis .85s ${EASE}`;
const PATTERNS3 = [
  [0.26, 0.44, 0.3],
  [0.333, 0.334, 0.333],
];
const PATTERNS2 = [
  [0.42, 0.58],
  [0.58, 0.42],
];

type CardEl = HTMLElement & { _nat?: number; _rw?: number };

function layoutSize(el: HTMLElement) {
  const zoom = siteZoom();
  const rect = el.getBoundingClientRect();
  return { w: rect.width / zoom, h: rect.height / zoom, top: rect.top / zoom };
}

function cardHeight() {
  const width = window.innerWidth;
  if (width > 2200) return Math.round((window.innerHeight * 0.4) / siteZoom());
  if (width >= 1920) return 388 / siteZoom();
  return 340 / siteZoom();
}

function BadgeIcon({ id }: { id: string }) {
  const common = { width: 15, height: 15, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (id === "food") return <svg {...common}><path d="M8 3v8a2 2 0 0 0 2 2v8" /><path d="M8 3v5" /><path d="M12 3v5" /><path d="M16 3v18" /><path d="M16 8h3a2 2 0 0 0 0-4h-3" /></svg>;
  if (id === "move") return <svg {...common}><path d="m8 3 4 8 5-3 4 13H3L8 3z" /><path d="m12 11 2 4" /></svg>;
  if (id === "people") return <svg {...common}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
  if (id === "pace") return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
  if (id === "longevity") return <svg {...common}><path d="M12 21s-7-4.4-7-10a4 4 0 0 1 7-2.5A4 4 0 0 1 19 11c0 5.6-7 10-7 10z" /></svg>;
  return <svg {...common}><path d="M3 21h18" /><path d="M5 21V8l7-5 7 5v13" /><path d="M9 21v-6h6v6" /></svg>;
}

export function BlueZoneGrid({ cards }: { cards: BlueZoneCard[] }) {
  const gridRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const grid = gridRef.current;
    if (!grid) return;
    const nodes = [...grid.querySelectorAll<CardEl>(".bz-life-card")];
    if (nodes.length < 2) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fineHover = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    let active: CardEl | null = null;
    let enterT = 0;
    let leaveT = 0;
    let resizeT = 0;
    let entered = reduced;
    if (reduced) nodes.forEach((card) => card.classList.add("is-in"));

    const visible = () => nodes.filter((card) => card.style.display !== "none");

    const slotWidths = () => {
      const style = getComputedStyle(grid);
      const gap = parseFloat(style.columnGap || style.gap) || 14;
      const width = grid.clientWidth - (parseFloat(style.paddingLeft) || 0) - (parseFloat(style.paddingRight) || 0);
      if (width <= 0 || window.innerWidth < 992) return null;
      const cols = window.innerWidth < 1100 ? 2 : 3;
      const out: number[] = [];
      for (let i = 0; i < nodes.length; i += cols) {
        if (cols === 3) {
          const avail = width - gap * 2;
          const pat = PATTERNS3[(i / 3) % PATTERNS3.length];
          const a = Math.round(avail * pat[0]);
          const b = Math.round(avail * pat[1]);
          out.push(a, b, avail - a - b);
        } else {
          const avail = width - gap;
          const pat = PATTERNS2[(i / 2) % PATTERNS2.length];
          const a = Math.round(avail * pat[0]);
          out.push(a, avail - a);
        }
      }
      return out;
    };

    const showCaptions = (on: boolean) => {
      nodes.forEach((card) => {
        const label = card.querySelector<HTMLElement>(".bz-life-caption");
        if (!label) return;
        label.style.opacity = on ? "1" : "0";
      });
    };

    const relock = (enableTrans: boolean) => {
      const vis = visible();
      if (window.innerWidth < 992) {
        vis.forEach((card) => {
          card.style.removeProperty("flex");
          card.style.removeProperty("height");
          card.style.removeProperty("transition");
        });
        showCaptions(true);
        return;
      }
      const height = cardHeight();
      vis.forEach((card) => {
        card.style.transition = "none";
        card.style.height = `${height}px`;
        card.style.flex = `1 1 ${Math.round(card._nat || 0)}px`;
      });
      vis.forEach((card) => {
        card._rw = layoutSize(card).w;
      });
      vis.forEach((card) => {
        card.style.flex = `0 1 ${card._rw}px`;
      });
      if (enableTrans) {
        requestAnimationFrame(() => {
          vis.forEach((card) => {
            card.style.transition = TRANS;
          });
        });
      }
      if (reduced || !fineHover) showCaptions(true);
      else if (!active) showCaptions(false);
    };

    const assign = () => {
      const slots = slotWidths();
      if (!slots) {
        nodes.forEach((card) => {
          card.style.removeProperty("flex");
          card.style.removeProperty("height");
        });
        return;
      }
      nodes.forEach((card, i) => {
        card._nat = slots[i];
        card.style.height = `${cardHeight()}px`;
      });
    };

    const rowOf = (card: CardEl) => {
      const top = layoutSize(card).top;
      return visible().filter((other) => Math.abs(layoutSize(other).top - top) < 8);
    };

    const expand = (card: CardEl) => {
      const row = rowOf(card);
      if (row.length < 2) return;
      const height = layoutSize(card).h;
      const restW = card._rw || layoutSize(card).w;
      const total = row.reduce((sum, item) => sum + (item._rw || 0), 0);
      const avail = total - 2;
      const floors = row.reduce((sum, item) => sum + (item === card ? 0 : (item._rw || 0) * 0.5), 0);
      const target = Math.max(restW, Math.min(height * 16 / 9, avail - floors));
      const remain = avail - target;
      const otherRest = (total - restW) || 1;
      row.forEach((item) => {
        item.style.transition = TRANS;
        item.style.flex = `0 1 ${item === card ? target : remain * (item._rw || 0) / otherRest}px`;
      });
    };

    const collapse = () => {
      visible().forEach((card) => {
        card.style.transition = TRANS;
        card.style.flex = `0 1 ${card._rw}px`;
      });
    };

    const setLabel = (card: CardEl | null, on: boolean) => {
      const label = card?.querySelector<HTMLElement>(".bz-life-caption");
      if (label) label.style.opacity = on ? "1" : "0";
    };

    const setActive = (card: CardEl | null) => {
      if (active === card) return;
      if (active) {
        active.classList.remove("is-active");
        setLabel(active, false);
      }
      active = card;
      collapse();
      if (card) {
        card.classList.add("is-active");
        setLabel(card, true);
        expand(card);
      }
    };

    const reveal = (ready: CardEl[]) => {
      if (entered || !ready.length) return;
      ready.forEach((card, i) => {
        window.setTimeout(() => card.classList.add("is-in"), i * 90);
      });
      if (nodes.every((card) => card.classList.contains("is-in") || ready.includes(card))) entered = true;
    };

    nodes.forEach((card) => {
      card.style.boxSizing = "border-box";
      card.style.minWidth = "0";
      const label = card.querySelector<HTMLElement>(".bz-life-caption");
      if (label) {
        label.style.pointerEvents = "none";
        label.style.zIndex = "4";
        label.style.transition = `opacity .5s ${EASE}`;
      }
    });

    if (!reduced) grid.classList.add("bz-life-grid--motion");
    assign();
    relock(false);
    const observer = new IntersectionObserver((entries) => {
      const ready = entries
        .filter((entry) => entry.isIntersecting)
        .map((entry) => entry.target as CardEl)
        .filter((card) => !card.classList.contains("is-in"));
      reveal(ready);
    }, { threshold: 0.15 });
    nodes.forEach((card) => observer.observe(card));

    const hoverOk = () => !reduced && fineHover && window.innerWidth >= 992;
    const onEnter = (card: CardEl) => () => {
      if (!hoverOk()) return;
      window.clearTimeout(leaveT);
      if (active === card) return;
      window.clearTimeout(enterT);
      enterT = window.setTimeout(() => setActive(card), 80);
    };
    const onLeave = () => {
      if (!hoverOk()) return;
      window.clearTimeout(enterT);
      window.clearTimeout(leaveT);
      leaveT = window.setTimeout(() => setActive(null), 130);
    };
    const cleanups = nodes.map((card) => {
      const enter = onEnter(card);
      card.addEventListener("mouseenter", enter);
      card.addEventListener("mouseleave", onLeave);
      return () => {
        card.removeEventListener("mouseenter", enter);
        card.removeEventListener("mouseleave", onLeave);
      };
    });

    const onResize = () => {
      window.clearTimeout(resizeT);
      resizeT = window.setTimeout(() => {
        if (active) return;
        assign();
        relock(true);
      }, 160);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cleanups.forEach((fn) => fn());
      observer.disconnect();
      window.removeEventListener("resize", onResize);
      window.clearTimeout(enterT);
      window.clearTimeout(leaveT);
      window.clearTimeout(resizeT);
    };
  }, [cards]);

  return (
    <div className="bz-life-grid" ref={gridRef}>
      {cards.map((card) => {
        const body = (
          <>
            <img src={card.image} alt="" />
            <span className="bz-life-shade" aria-hidden="true" />
            <span className="bz-life-badge"><BadgeIcon id={card.id} />{card.badge}</span>
            <span className="bz-life-caption">
              <strong>{card.title}</strong>
              <span>{card.text}</span>
            </span>
          </>
        );
        return card.href ? (
          <a className="bz-life-card" href={card.href} key={card.id}>{body}</a>
        ) : (
          <article className="bz-life-card" key={card.id}>{body}</article>
        );
      })}
    </div>
  );
}
