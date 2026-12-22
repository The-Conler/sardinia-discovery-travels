"use client";

import { useEffect, useMemo, useState, useSyncExternalStore, type ReactNode } from "react";
import { StockMark } from "../stock/StockLabel";
import { useSiteLang } from "../siteLang";
import { CARS, GROUPS, type Car, type CarGroup } from "./cars";

const FAV_KEY = "sdt-experience-favourites";
const SAVE_KEY = "sdt-rent-saved";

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

function BookmarkIcon() {
  return (
    <Icon>
      <path d="M6 4h12v17l-6-4-6 4z" />
    </Icon>
  );
}

function shortGear(car: Car, it: boolean) {
  const raw = (it ? car.transmissionIt : car.transmission).toLowerCase();
  if (raw.includes("auto")) return it ? "Automatico" : "Automatic";
  return it ? "Manuale" : "Manual";
}

export function RentView() {
  const it = useSiteLang() === "it";
  const [filter, setFilter] = useState<CarGroup | "all">("all");
  const favs = useStoredIds(FAV_KEY);
  const saved = useStoredIds(SAVE_KEY);
  const groups = useMemo(
    () => GROUPS.filter((group) => filter === "all" || group.id === filter),
    [filter],
  );

  const jump = (id: CarGroup | "all") => {
    setFilter(id);
  };

  const toggle = (key: string, id: string, current: string[]) => {
    const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
    writeIds(key, next);
  };

  useEffect(() => {
    if (filter === "all") return;
    document.getElementById(`rent-${filter}`)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, [filter]);

  return (
    <div className="ht-page rc-page">
      <section className="ht-hero" aria-labelledby="rc-hero-title">
        <div className="ht-hero-media" aria-hidden="true">
          <img src="/explore/car-rental.webp" alt="" decoding="async" fetchPriority="high" />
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
          </div>
        </div>
      </section>

      <div className="rc-filters" role="group" aria-label={it ? "Misura dell’auto" : "Car size"}>
        <button type="button" className={`ht-fpill${filter === "all" ? " is-on" : ""}`} aria-pressed={filter === "all"} onClick={() => jump("all")}>
          {it ? "Tutte" : "All"}
        </button>
        {GROUPS.map((group) => (
          <button
            key={group.id}
            type="button"
            className={`ht-fpill${filter === group.id ? " is-on" : ""}`}
            aria-pressed={filter === group.id}
            onClick={() => jump(group.id)}
          >
            {it ? group.it : group.en}
          </button>
        ))}
      </div>

      {groups.map((group) => {
        const cars = CARS.filter((car) => car.group === group.id);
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
                  const marked = saved.includes(car.id);
                  return (
                    <article className="rc-card" key={car.id}>
                      <div className="rc-photo">
                        <img src={car.image} alt={name} decoding="async" />
                      </div>
                      <div className="rc-body">
                        <div className="rc-top">
                          <p className="rc-badge">
                            <CarIcon />
                            <span>{it ? car.bodyIt : car.body}</span>
                          </p>
                          <span className="rc-actions">
                            <button
                              type="button"
                              className="rc-plain"
                              aria-pressed={loved}
                              aria-label={loved ? (it ? `Rimuovi ${name} dai preferiti` : `Remove ${name} from favourites`) : (it ? `Aggiungi ${name} ai preferiti` : `Save ${name}`)}
                              onClick={() => toggle(FAV_KEY, favId, favs)}
                            >
                              <HeartIcon />
                            </button>
                            <button
                              type="button"
                              className="rc-plain"
                              aria-pressed={marked}
                              aria-label={marked ? (it ? `Rimuovi ${name} dai salvati` : `Remove ${name} from saved cars`) : (it ? `Salva ${name}` : `Save ${name} for later`)}
                              onClick={() => toggle(SAVE_KEY, car.id, saved)}
                            >
                              <BookmarkIcon />
                            </button>
                          </span>
                        </div>
                        <h3>{name}</h3>
                        <p className="rc-blurb">{it ? car.blurbIt : car.blurb}</p>
                        <div className="rc-bar">
                          <span>
                            <GearIcon />
                            {shortGear(car, it)}
                          </span>
                          <span>
                            <PeopleIcon />
                            {it ? car.passengersIt : car.passengers}
                          </span>
                        </div>
                        <a className="rc-foot" href={`/plan-your-trip?car=${encodeURIComponent(car.name)}`}>
                          <span>{it ? "Richiedi questa auto" : "Request this car"}</span>
                          <span className="rc-go" aria-hidden="true">↗</span>
                        </a>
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
  );
}
