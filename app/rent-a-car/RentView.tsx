"use client";

import { useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { StockMark } from "../stock/StockLabel";
import { useSiteLang } from "../siteLang";
import { toggleBasket, useBasket } from "../basket/store";
import { basketCopy } from "../basket/copy";
import { CARS, GROUPS, type Car } from "./cars";
import { CardExploreLink } from "../CardExplore";
import { EMPTY_FILTERS, RentFind, carMatches, type RentFilters } from "./RentFind";

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" />
      <path d="M3 6h18" />
      <path d="M16 10a4 4 0 0 1-8 0" />
    </svg>
  );
}

function BagCheck() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M20 6 9 17l-5-5" />
    </svg>
  );
}

const FAV_KEY = "sdt-experience-favourites";

function writeIds(key: string, ids: string[]) {
  try { window.localStorage.setItem(key, JSON.stringify(ids)); } catch { /* ignore quota */ }
  window.dispatchEvent(new Event("sdt-rent-saved"));
}

function subscribeIds(onStoreChange: () => void) {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener("sdt-rent-saved", onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener("sdt-rent-saved", onStoreChange);
  };
}

function useStoredIds(key: string) {
  const raw = useSyncExternalStore(subscribeIds, () => window.localStorage.getItem(key) || "[]", () => "[]");
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg className="rc-ico" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
      {children}
    </svg>
  );
}

function CarIcon() {
  return (
    <Icon>
      <path d="M4 14.5 6.2 9.2A2 2 0 0 1 8 8h8a2 2 0 0 1 1.8 1.2L20 14.5" />
      <path d="M3.5 14.5h17v3.2a1.3 1.3 0 0 1-1.3 1.3H4.8A1.3 1.3 0 0 1 3.5 17.7z" />
      <circle cx="7.2" cy="17.6" r="1.3" />
      <circle cx="16.8" cy="17.6" r="1.3" />
    </Icon>
  );
}

function GearIcon() {
  return (
    <Icon>
      <circle cx="12" cy="12" r="3" />
      <path d="M12 3.5v2.2M12 18.3v2.2M3.5 12h2.2M18.3 12h2.2M6.1 6.1l1.6 1.6M16.3 16.3l1.6 1.6M17.9 6.1l-1.6 1.6M7.7 16.3l-1.6 1.6" />
    </Icon>
  );
}

function PeopleIcon() {
  return (
    <Icon>
      <circle cx="9" cy="8.2" r="2.3" />
      <path d="M4.6 17.6c.4-2.6 2.2-4 4.4-4s4 1.4 4.4 4" />
      <circle cx="16.2" cy="9" r="1.8" />
      <path d="M15.2 17.6c.3-1.8 1.4-3 3.1-3.3" />
    </Icon>
  );
}

function HeartIcon() {
  return (
    <Icon>
      <path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" />
    </Icon>
  );
}

function shortGear(car: Car, it: boolean) {
  const raw = (it ? car.transmissionIt : car.transmission).toLowerCase();
  if (raw.includes("auto")) return it ? "Automatico" : "Automatic";
  return it ? "Manuale" : "Manual";
}

export function RentView() {
  const lang = useSiteLang();
  const it = lang === "it";
  const basket = useBasket();
  const tip = basketCopy(lang);
  const inBasket = new Set(basket.map((line) => line.id));
  const [filters, setFilters] = useState<RentFilters>(EMPTY_FILTERS);
  const favs = useStoredIds(FAV_KEY);
  const matched = useMemo(() => CARS.filter((car) => carMatches(car, filters)), [filters]);
  const groups = useMemo(
    () => GROUPS.filter((group) => matched.some((car) => car.group === group.id)),
    [matched],
  );

  const applyFilters = (next: RentFilters) => {
    setFilters(next);
    requestAnimationFrame(() => {
      const target = document.getElementById("rent-results");
      if (!target) return;
      const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo: (node: Element, smooth: boolean, position: string) => void } | undefined } }).ScrollSmoother?.get?.();
      if (smoother) smoother.scrollTo(target, true, "top 96px");
      else target.scrollIntoView({ behavior: "smooth", block: "start" });
    });
  };

  const toggle = (key: string, id: string, current: string[]) => {
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    writeIds(key, next);
  };

  return (
    <div className="ht-page rc-page">
      <section className="ht-hero" aria-labelledby="rc-hero-title">
        <div className="ht-hero-media" aria-hidden="true">
          <img src="/explore/car-rental.webp" alt="Car rental" decoding="async" fetchPriority="high" />
          <StockMark src="/explore/car-rental.webp" corner="right" />
          <div className="ht-hero-shade" />
        </div>
        <div className="ht-hero-inner">
          <div className="ht-hero-copy">
            <p className="ht-kicker">{it ? "Noleggio auto" : "Rent a car"}</p>
            <h1 id="rc-hero-title" className="ht-title ht-title--xl">
              {it ? "Un’auto per le strade che scegli" : "A car for the roads you choose"}
            </h1>
            <p className="ht-lead ht-hero-lead">
              {it
                ? "Piccole, medie e grandi. Scegli la misura, poi richiedi l’auto. Il modello consegnato può essere simile."
                : "Small, medium and big. Choose a size, then request the car. The car supplied may be similar."}
            </p>
            <RentFind it={it} applied={filters} onApply={applyFilters} />
          </div>
        </div>
      </section>

      <div id="rent-results">
      {matched.length === 0 ? (
        <div className="rc-empty">
          <p>{it ? "Nessuna auto corrisponde a questi filtri." : "No cars match these filters."}</p>
          <button type="button" onClick={() => applyFilters(EMPTY_FILTERS)}>{it ? "Azzera i filtri" : "Reset filters"}</button>
        </div>
      ) : null}
      {groups.map((group) => {
        const cars = matched.filter((car) => car.group === group.id);
        return (
          <section className="ht-section rc-section" id={`rent-${group.id}`} key={group.id} aria-labelledby={`rc-${group.id}-title`}>
            <div className="ht-inner">
              <div className="rc-head">
                <p className="rc-eyebrow">{it ? "Noleggio auto" : "Rent a car"}</p>
                <h2 id={`rc-${group.id}-title`} className="rc-heading">{it ? group.it : group.en}</h2>
              </div>
              <div className="rc-grid">
                {cars.map((car) => {
                  const name = it ? car.nameIt : car.name;
                  const favId = `car:${car.id}`;
                  const loved = favs.includes(favId);
                  const basketId = `car:${car.id}`;
                  const savedBasket = inBasket.has(basketId);
                  const href = `/plan-your-trip?car=${encodeURIComponent(car.name)}`;
                  return (
                    <article className="rc-card xp-card" key={car.id}>
                      <a className="xp-card-open" href={href} aria-label={it ? `Richiedi ${name}` : `Request ${name}`} />
                      <div className="rc-photo xp-card-photo">
                        <img src={car.image} alt={name} decoding="async" />
                      </div>
                      <div className="xp-card-blur" aria-hidden="true" />
                      <div className="xp-card-shade" aria-hidden="true" />
                      <div className="xp-card-top">
                        <span className="xp-card-badge"><CarIcon />{it ? car.bodyIt : car.body}</span>
                        <span className="xp-card-actions">
                          <button
                            type="button"
                            className={`xp-card-save${loved ? " is-on" : ""}`}
                            aria-pressed={loved}
                            aria-label={loved ? (it ? `Rimuovi ${name} dai preferiti` : `Remove ${name} from favourites`) : (it ? `Aggiungi ${name} ai preferiti` : `Save ${name}`)}
                            onClick={() => toggle(FAV_KEY, favId, favs)}
                          >
                            <HeartIcon />
                          </button>
                        </span>
                      </div>
                      <div className="xp-card-body">
                        <h2>{name}</h2>
                        <p className="xp-card-desc">{it ? car.blurbIt : car.blurb}</p>
                        <div className="xp-card-meta">
                          <span><GearIcon />{shortGear(car, it)}</span>
                          <span><PeopleIcon />{it ? car.passengersIt : car.passengers}</span>
                        </div>
                        <div className="xp-card-cta">
                          <CardExploreLink href={href}>{it ? "Richiedi questa auto" : "Request this car"}</CardExploreLink>
                          <button type="button" className={`xp-card-basket${savedBasket ? " is-on" : ""}`} aria-pressed={savedBasket} aria-label={savedBasket ? tip.addedTip : tip.addTip} onClick={() => toggleBasket(basketId)}>
                            {savedBasket ? <BagCheck /> : <BagIcon />}
                          </button>
                        </div>
                      </div>
                    </article>
                  );
                })}
              </div>
            </div>
          </section>
        );
      })}
      </div>
    </div>
  );
}
