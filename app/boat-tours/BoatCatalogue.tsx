"use client";

import { useEffect, useMemo, useState } from "react";
import { cardsForRegion } from "../destinations/experienceCatalog";
import { toggleBasket, useBasket } from "../basket/store";
import { useSiteLang } from "../siteLang";
import "./boat-catalogue.css";

/** Only this catalogue id is shown for now. The card component stays data-driven. */
const SHOWN = new Set(["north--la-maddalena-by-boat"]);

const BOAT_OPTIONS = ["Catamaran", "Sailboat", "RIB", "Motorboat"] as const;
type BoatType = (typeof BOAT_OPTIONS)[number];

const FAV_KEY = "sdt-experience-favourites";

type CatalogueCard = {
  id: string;
  title: string;
  description: string;
  image: string;
  href: string;
  boats: BoatType[];
  /** First port named in the catalogue ports fact. The record lists more than one. */
  departure: string;
  locations: string[];
  duration: string;
  capacity: string;
  included: { icon: IconName; label: string }[];
};

type IconName =
  | "waves" | "fish" | "utensils" | "wine" | "sailboat" | "anchor" | "camera" | "sun"
  | "umbrella" | "life-buoy" | "sunset" | "coffee" | "ship-wheel" | "lock" | "route" | "sandwich"
  | "clock" | "users" | "map-pin" | "heart" | "bookmark" | "arrow-up-right" | "chevron-down"
  | "catamaran" | "rib" | "motorboat" | "boat";

const INCLUSION_ICONS: { test: RegExp; icon: IconName }[] = [
  { test: /snorkel/i, icon: "fish" },
  { test: /swim|nuot/i, icon: "waves" },
  { test: /lunch|pranzo/i, icon: "utensils" },
  { test: /drink|bevande/i, icon: "wine" },
  { test: /sail|vela/i, icon: "sailboat" },
  { test: /island|isola|stop/i, icon: "anchor" },
  { test: /sight|visita/i, icon: "camera" },
  { test: /sun deck|ponte sole/i, icon: "sun" },
  { test: /shade|ombra/i, icon: "umbrella" },
  { test: /equipment|attrezz/i, icon: "life-buoy" },
  { test: /sunset|tramont/i, icon: "sunset" },
  { test: /refresh|caff/i, icon: "coffee" },
  { test: /skipper/i, icon: "ship-wheel" },
  { test: /private|privat/i, icon: "lock" },
  { test: /guided|guidat/i, icon: "route" },
  { test: /snack/i, icon: "sandwich" },
];

function inclusionIcon(label: string): IconName {
  return INCLUSION_ICONS.find((item) => item.test.test(label))?.icon ?? "anchor";
}

function fact(card: { body?: { facts?: { label: string; value: string }[] } }, test: RegExp) {
  return card.body?.facts?.find((row) => test.test(row.label))?.value.trim() || "";
}

function boatTypes(value: string): BoatType[] {
  const found: BoatType[] = [];
  if (/catamaran|catamarano/i.test(value)) found.push("Catamaran");
  if (/sailing boat|sailboat|barca a vela/i.test(value)) found.push("Sailboat");
  if (/\bRIB\b|gommone/i.test(value)) found.push("RIB");
  return found;
}

function portNames(value: string) {
  const cleaned = value.replace(/maddalena\s*palau/ig, "Maddalena, Palau").replace(/^(ports|porti)\s*:\s*/i, "");
  const names = new Set<string>();
  for (const chunk of cleaned.split("·")) {
    const body = chunk.replace(/^[^:]+:\s*/, "");
    for (const part of body.split(",")) {
      const name = part.replace(/\s+/g, " ").trim();
      if (name) names.add(name);
    }
  }
  return [...names];
}

function readFavs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = JSON.parse(window.localStorage.getItem(FAV_KEY) || "[]");
    return Array.isArray(raw) ? raw.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

function Icon({ name, size = 18 }: { name: IconName; size?: number }) {
  const common = { viewBox: "0 0 24 24", width: size, height: size, fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "waves") return <svg {...common}><path d="M2 6c.6.5 1.2 1 2.5 1C7 7 7 5 9.5 5c2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" /><path d="M2 12c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" /><path d="M2 18c.6.5 1.2 1 2.5 1 2.5 0 2.5-2 5-2 2.6 0 2.4 2 5 2 2.5 0 2.5-2 5-2 1.3 0 1.9.5 2.5 1" /></svg>;
  if (name === "fish") return <svg {...common}><path d="M6.5 12c.94-3.46 4.94-6 8.5-6 3.56 0 6.06 2.54 7 6-.94 3.47-3.44 6-7 6s-7.56-2.53-8.5-6Z" /><path d="M18 12v.5" /><path d="M16 17.93a9.77 9.77 0 0 1 0-11.86" /><path d="m7 10.67.01.66C7 13.99 5.58 16.03 2.73 16.5c-1-1.5-1-5 .23-6.5-1.24-1.5-1.24-5-.23-6.5C5.58 5.97 7 8 7 10.67" /></svg>;
  if (name === "utensils") return <svg {...common}><path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" /><path d="M7 2v20" /><path d="M21 15V2v0a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" /></svg>;
  if (name === "wine") return <svg {...common}><path d="M8 22h8" /><path d="M7 10h10" /><path d="M12 15v7" /><path d="M12 15a5 5 0 0 0 5-5c0-2-.5-4-2-8H9c-1.5 4-2 6-2 8a5 5 0 0 0 5 5Z" /></svg>;
  if (name === "sailboat") return <svg {...common}><path d="M22 18H2a4 4 0 0 0 4 4h12a4 4 0 0 0 4-4Z" /><path d="M21 14 10 2 3 14h18Z" /><path d="M10 2v16" /></svg>;
  if (name === "anchor") return <svg {...common}><path d="M12 22V8" /><path d="M5 12H2a10 10 0 0 0 20 0h-3" /><circle cx="12" cy="5" r="3" /></svg>;
  if (name === "camera") return <svg {...common}><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" /><circle cx="12" cy="13" r="3" /></svg>;
  if (name === "sun") return <svg {...common}><circle cx="12" cy="12" r="4" /><path d="M12 2v2" /><path d="M12 20v2" /><path d="m4.93 4.93 1.41 1.41" /><path d="m17.66 17.66 1.41 1.41" /><path d="M2 12h2" /><path d="M20 12h2" /><path d="m6.34 17.66-1.41 1.41" /><path d="m19.07 4.93-1.41 1.41" /></svg>;
  if (name === "umbrella") return <svg {...common}><path d="M22 12a10.06 10.06 0 0 0-20 0Z" /><path d="M12 12v8a2 2 0 0 0 4 0" /><path d="M12 2v1" /></svg>;
  if (name === "life-buoy") return <svg {...common}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="12" r="4" /><path d="m4.93 4.93 4.24 4.24" /><path d="m14.83 9.17 4.24-4.24" /><path d="m14.83 14.83 4.24 4.24" /><path d="m9.17 14.83-4.24 4.24" /></svg>;
  if (name === "sunset") return <svg {...common}><path d="M12 10V2" /><path d="m4.93 10.93 1.41 1.41" /><path d="M2 18h2" /><path d="M20 18h2" /><path d="m19.07 10.93-1.41 1.41" /><path d="M22 22H2" /><path d="m16 6-4-4-4 4" /><path d="M16 18a4 4 0 0 0-8 0" /></svg>;
  if (name === "coffee") return <svg {...common}><path d="M17 8h1a4 4 0 1 1 0 8h-1" /><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z" /><path d="M6 2v2" /><path d="M10 2v2" /><path d="M14 2v2" /></svg>;
  if (name === "ship-wheel") return <svg {...common}><circle cx="12" cy="12" r="8" /><circle cx="12" cy="12" r="2" /><path d="M12 2v2" /><path d="m19 5-1.5 1.5" /><path d="M22 12h-2" /><path d="m19 19-1.5-1.5" /><path d="M12 20v2" /><path d="m5 19 1.5-1.5" /><path d="M2 12h2" /><path d="m5 5 1.5 1.5" /></svg>;
  if (name === "lock") return <svg {...common}><rect width="18" height="11" x="3" y="11" rx="2" /><path d="M7 11V7a5 5 0 0 1 10 0v4" /></svg>;
  if (name === "route") return <svg {...common}><circle cx="6" cy="19" r="3" /><path d="M9 19h8.5a3.5 3.5 0 0 0 0-7h-11a3.5 3.5 0 0 1 0-7H15" /><circle cx="18" cy="5" r="3" /></svg>;
  if (name === "sandwich") return <svg {...common}><path d="M3 11v2a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-2" /><path d="M3 11V7a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v4" /><path d="M3 11c1.5 1 3.5 1 5 0s3.5-1 5 0 3.5 1 5 0" /></svg>;
  if (name === "clock") return <svg {...common}><circle cx="12" cy="12" r="10" /><path d="M12 6v6l4 2" /></svg>;
  if (name === "users") return <svg {...common}><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M22 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>;
  if (name === "map-pin") return <svg {...common}><path d="M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0" /><circle cx="12" cy="10" r="3" /></svg>;
  if (name === "heart") return <svg {...common}><path d="M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z" /></svg>;
  if (name === "bookmark") return <svg {...common}><path d="m19 21-7-5-7 5V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z" /></svg>;
  if (name === "arrow-up-right") return <svg {...common}><path d="M7 7h10v10" /><path d="M7 17 17 7" /></svg>;
  if (name === "chevron-down") return <svg {...common}><path d="m6 9 6 6 6-6" /></svg>;
  if (name === "catamaran") return <svg {...common}><path d="M4 15h16" /><path d="M6 15c0 2 1.2 3.2 2.6 3.2S11.2 17 11.2 15" /><path d="M12.8 15c0 2 1.2 3.2 2.6 3.2S18 17 18 15" /><path d="M7 15V11h10v4" /><path d="M12 11V7" /></svg>;
  if (name === "rib") return <svg {...common}><path d="M3 15c1.6-3 4-4.5 9-4.5s7.4 1.5 9 4.5" /><path d="M3 15c1.6 2.2 4 3.2 9 3.2s7.4-1 9-3.2" /><path d="M8 14h8" /><path d="m10 12 2-3 2 3" /></svg>;
  if (name === "motorboat") return <svg {...common}><path d="M3 16h18" /><path d="M5 16 7 12h8l3 4" /><path d="M8 12V9h5l2 3" /><path d="M6 16c.8 1.4 1.6 2 2.6 2" /></svg>;
  return <svg {...common}><path d="M3 16h18" /><path d="M5 16 8 10h8l3 6" /><path d="M12 10V6" /></svg>;
}

function badgeIcon(type: BoatType): IconName {
  if (type === "Catamaran") return "catamaran";
  if (type === "Sailboat") return "sailboat";
  if (type === "RIB") return "rib";
  return "motorboat";
}

export function BoatCatalogue() {
  const lang = useSiteLang();
  const it = lang === "it";
  const basket = useBasket();
  const inBasket = new Set(basket.map((line) => line.id));
  const [boat, setBoat] = useState<"all" | BoatType>("all");
  const [place, setPlace] = useState("all");
  const [favs, setFavs] = useState<string[]>([]);

  useEffect(() => { setFavs(readFavs()); }, []);

  const cards = useMemo(() => {
    return cardsForRegion("north", lang).flatMap((card): CatalogueCard[] => {
      if (!card.id || !SHOWN.has(card.id)) return [];
      const boats = boatTypes(fact(card, /boat type|tipi di barca|imbarcazion/i));
      const locations = portNames(fact(card, /^ports$|^porti$/i));
      const duration = fact(card, /durat/i);
      const capacity = fact(card, /participant|grupp|persone|capacity/i);
      const included = (card.body?.included ?? []).filter(Boolean).map((label) => ({ icon: inclusionIcon(label), label }));
      return [{
        id: card.id,
        title: card.title,
        description: (card.body?.lead || "").trim(),
        image: card.image || "",
        href: card.sourceId ? `/boat-tours/${card.sourceId}` : "/boat-tours",
        boats,
        departure: locations[0] || "",
        locations,
        duration,
        capacity,
        included,
      }];
    });
  }, [lang]);

  const locations = useMemo(() => {
    const names = new Set<string>();
    for (const card of cards) for (const name of card.locations) names.add(name);
    return [...names];
  }, [cards]);

  const visible = cards.filter((card) => {
    const boatOk = boat === "all" || card.boats.includes(boat);
    const placeOk = place === "all" || card.locations.some((name) => name.toLowerCase() === place.toLowerCase());
    return boatOk && placeOk;
  });

  const toggleFav = (id: string) => {
    setFavs((current) => {
      const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
      try { window.localStorage.setItem(FAV_KEY, JSON.stringify(next)); } catch { /* ignore */ }
      return next;
    });
  };

  const boatLabel = (type: "all" | BoatType) => {
    if (type === "all") return it ? "Tutti i tipi di barca" : "All boat types";
    if (type === "Sailboat") return it ? "Barca a vela" : "Sailboat";
    if (type === "Motorboat") return it ? "Motoscafo" : "Motorboat";
    if (type === "RIB") return it ? "Gommone" : "RIB";
    return it ? "Catamarano" : "Catamaran";
  };

  return (
    <section className="bc-catalogue" aria-label={it ? "Esperienze in barca" : "Boat tour experiences"}>
      <div className="bc-filters">
        <label className="bc-drop">
          <Icon name="boat" size={16} />
          <select aria-label={it ? "Tipo di barca" : "Boat type"} value={boat} onChange={(e) => setBoat(e.target.value as "all" | BoatType)}>
            <option value="all">{boatLabel("all")}</option>
            {BOAT_OPTIONS.map((type) => <option key={type} value={type}>{boatLabel(type)}</option>)}
          </select>
          <Icon name="chevron-down" size={16} />
        </label>
        <label className="bc-drop">
          <Icon name="map-pin" size={16} />
          <select aria-label={it ? "Località" : "Location"} value={place} onChange={(e) => setPlace(e.target.value)}>
            <option value="all">{it ? "Tutte le località" : "All locations"}</option>
            {locations.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
          <Icon name="chevron-down" size={16} />
        </label>
      </div>
      <div className="bc-grid">
        {visible.map((card) => {
          const badge = boat !== "all" && card.boats.includes(boat) ? boat : card.boats[0];
          const saved = favs.includes(card.id);
          const savedBasket = inBasket.has(card.id);
          return (
            <article className="bc-card" key={card.id}>
              <a className="bc-open" href={card.href} aria-label={it ? `Apri ${card.title}` : `Open ${card.title}`} />
              {card.image ? (
                <div className="bc-photo">
                  <img src={card.image} alt="" />
                </div>
              ) : null}
              <div className="bc-body">
                <div className="bc-tools">
                  {badge ? <span className="bc-badge"><Icon name={badgeIcon(badge)} size={14} />{boatLabel(badge)}</span> : <span />}
                  <span className="bc-actions">
                    <button type="button" className={saved ? "is-on" : ""} aria-pressed={saved} aria-label={saved ? (it ? `Rimuovi ${card.title} dai preferiti` : `Remove ${card.title} from favourites`) : (it ? `Aggiungi ${card.title} ai preferiti` : `Save ${card.title}`)} onClick={() => toggleFav(card.id)}>
                      <Icon name="heart" size={18} />
                    </button>
                    <button type="button" className={savedBasket ? "is-on" : ""} aria-pressed={savedBasket} aria-label={savedBasket ? (it ? `Rimuovi ${card.title} dal basket` : `Remove ${card.title} from the basket`) : (it ? `Salva ${card.title} nel basket` : `Save ${card.title} to the basket`)} onClick={() => toggleBasket(card.id)}>
                      <Icon name="bookmark" size={18} />
                    </button>
                  </span>
                </div>
                <h3>{card.title}</h3>
                {card.description ? <p className="bc-desc">{card.description}</p> : <p className="bc-desc bc-desc-empty" />}
                {(card.duration || card.capacity) ? (
                  <div className="bc-strip">
                    {card.duration ? <span><Icon name="clock" size={16} />{card.duration}</span> : <span />}
                    {card.capacity ? <span><Icon name="users" size={16} />{card.capacity}</span> : <span />}
                  </div>
                ) : null}
                {card.included.length ? (
                  <div className="bc-included">
                    <p>{it ? "Cosa include" : "What's included"}</p>
                    <ul>
                      {card.included.slice(0, 4).map((item) => (
                        <li key={item.label}><span><Icon name={item.icon} size={18} /></span>{item.label}</li>
                      ))}
                    </ul>
                  </div>
                ) : null}
                <div className="bc-foot">
                  <span className="bc-pin"><Icon name="map-pin" size={16} /></span>
                  <span className="bc-depart">
                    <small>{it ? "Partenza da" : "Departure from"}</small>
                    {card.departure ? <strong>{card.departure}</strong> : null}
                  </span>
                  <a className="bc-go" href={card.href} aria-label={it ? `Apri ${card.title}` : `Open ${card.title}`}>
                    <Icon name="arrow-up-right" size={18} />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {visible.length === 0 ? <p className="bc-empty">{it ? "Nessuna esperienza con questi filtri." : "No experiences match these filters."}</p> : null}
    </section>
  );
}
