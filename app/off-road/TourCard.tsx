"use client";

// Quad tour card in the boat-catalogue card layout: photo, then the dark
// content block. The card opens the tour page. The round arrow asks about
// that tour. Nothing is invented: no price, no departure, no guest count.
import { useCallback, useEffect, useState } from "react";
import { HIcon } from "../hotels/icons";
import { StockMark } from "../stock/StockLabel";
import { useSiteLang } from "../siteLang";
import { tourHref } from "./offRoadData";
import type { Tour } from "./offRoadData";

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
  const it = useSiteLang() === "it";
  const name = it && t.nameIt ? t.nameIt : t.name;
  const text = it && t.textIt ? t.textIt : t.text;
  const href = tourHref(t);
  const distance = fact(t, "route");
  const level = fact(t, "mountain");
  const people = fact(t, "users");

  return (
    <article className="or-bcard" role={role} aria-label={name}>
      <a className="or-bcard-open" href={href} aria-label={`Open ${name}`} />
      <div className="or-bcard-photo">
        <img src={t.img} alt="" loading="lazy" decoding="async" draggable={false} style={t.pos ? { objectPosition: t.pos } : undefined} />
        <StockMark src={t.img} />
      </div>
      <div className="or-bcard-content">
        <div className="or-bcard-top">
          <span className="or-bcard-badge"><HIcon name="car" size={16} />{t.meta}</span>
          <button type="button" className={`or-bcard-heart${saved ? " is-on" : ""}`} aria-pressed={saved} aria-label={saved ? `Remove ${t.name} from saved tours` : `Save ${t.name}`} onClick={() => onToggle(t.id)}>
            <HIcon name="heart" size={18} />
          </button>
        </div>
        <div>
          <h3>{name}</h3>
          {text ? <p className="or-bcard-desc">{text}</p> : null}
        </div>
        {(t.length || distance || people) ? (
          <div className="or-bcard-meta">
            {t.length ? <span><HIcon name="clock" size={18} />{t.length}</span> : <span />}
            {distance ? <span><HIcon name="route" size={18} />{distance}</span> : null}
            {people ? <span><HIcon name="users" size={18} />{people}</span> : null}
          </div>
        ) : null}
        <div className="or-bcard-footer">
          {level ? (
            <div className="or-bcard-level">
              <HIcon name="mountain" size={18} />
              <div>
                <small>Level</small>
                <strong>{level}</strong>
              </div>
            </div>
          ) : <span />}
          <a className="or-bcard-go" href={`${href}#ask`} aria-label={`Ask about ${name}`}>
            <HIcon name="arrowRight" size={18} />
          </a>
        </div>
      </div>
    </article>
  );
}
