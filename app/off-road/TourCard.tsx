"use client";

// Quad tour card in the boat-catalogue card layout: photo, then the dark
// content block. The card opens the tour page. The round arrow asks about
// that tour. Nothing is invented: no price, no departure, no guest count.
import { useCallback, useEffect, useState } from "react";
import { HIcon } from "../hotels/icons";
import { StockMark } from "../stock/StockLabel";
import { useSiteLang } from "../siteLang";
import { toggleBasket, useBasket } from "../basket/store";
import { basketCopy } from "../basket/copy";
import { tourHref } from "./offRoadData";
import type { Tour } from "./offRoadData";
import { CardExploreLink } from "../CardExplore";

const SAVED_KEY = "sdt-offroad-saved";
const SAVED_EVENT = "sdt-offroad-saved";

/** Saved (hearted) tours, kept in localStorage on this device only. */
export function useSavedTours() {
  const [saved, setSaved] = useState<Set<string>>(() => new Set());
  useEffect(() => {
    const load = () => {
      try {
        const raw = window.localStorage.getItem(SAVED_KEY);
        setSaved(new Set(raw ? (JSON.parse(raw) as string[]) : []));
      } catch {
        setSaved(new Set());
      }
    };
    load();
    window.addEventListener("storage", load);
    window.addEventListener(SAVED_EVENT, load);
    return () => {
      window.removeEventListener("storage", load);
      window.removeEventListener(SAVED_EVENT, load);
    };
  }, []);
  const toggle = useCallback((id: string) => {
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      try {
        window.localStorage.setItem(SAVED_KEY, JSON.stringify([...next]));
      } catch {
        /* private mode: keep it for this visit only */
      }
      window.dispatchEvent(new Event(SAVED_EVENT));
      return next;
    });
  }, []);
  return { saved, toggle };
}

const fact = (t: Tour, icon: string) => t.facts.find((item) => item.icon === icon)?.label;

export function TourCard({ tour: t, saved, onToggle, role = "listitem" }: { tour: Tour; saved: boolean; onToggle: (id: string) => void; role?: string }) {
  const lang = useSiteLang();
  const it = lang === "it";
  const name = it && t.nameIt ? t.nameIt : t.name;
  const text = it && t.textIt ? t.textIt : t.text;
  const href = tourHref(t);
  const distance = fact(t, "route");
  const people = fact(t, "users");
  const basket = useBasket();
  const inBasket = basket.some((line) => line.id === t.id);
  const tip = basketCopy(lang);
  const badge = it && t.metaIt ? t.metaIt : t.meta;

  return (
    <article className="or-bcard xp-card" role={role} aria-label={name}>
      <a className="or-bcard-open xp-card-open" href={href} aria-label={`Open ${name}`} />
      <div className="or-bcard-photo xp-card-photo">
        <img src={t.img} alt={name} loading="lazy" decoding="async" draggable={false} style={t.pos ? { objectPosition: t.pos } : undefined} />
        <StockMark src={t.img} />
      </div>
      <div className="xp-card-blur" aria-hidden="true" />
      <div className="xp-card-shade" aria-hidden="true" />
      <div className="or-bcard-top xp-card-top">
        <span className="or-bcard-badge xp-card-badge"><HIcon name="car" size={16} />{badge}</span>
        <button type="button" className={`or-bcard-heart xp-card-save${saved ? " is-on" : ""}`} aria-pressed={saved} aria-label={saved ? `Remove ${t.name} from saved tours` : `Save ${t.name}`} onClick={() => onToggle(t.id)}>
          <HIcon name="heart" size={18} />
        </button>
      </div>
      <div className="or-bcard-content xp-card-body">
        <h3>{name}</h3>
        {text ? <p className="or-bcard-desc xp-card-desc">{text}</p> : null}
        {(t.length || t.area || distance || people) ? (
          <div className="or-bcard-meta xp-card-meta">
            {t.length ? <span><HIcon name="clock" size={18} />{t.length}</span> : null}
            {t.area ? <span><HIcon name="pin" size={18} />{t.area}</span> : distance ? <span><HIcon name="route" size={18} />{distance}</span> : null}
            {people ? <span><HIcon name="users" size={18} />{people}</span> : null}
          </div>
        ) : null}
        <div className="xp-card-cta">
          <CardExploreLink className="or-bcard-go" href={href}>
            {it ? "Scopri l'esperienza" : "Explore experience"}
          </CardExploreLink>
          <button type="button" className={`xp-card-basket${inBasket ? " is-on" : ""}`} aria-pressed={inBasket} aria-label={inBasket ? tip.addedTip : tip.addTip} onClick={() => toggleBasket(t.id)}>
            {inBasket ? (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
            ) : (
              <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
