"use client";

import { useEffect, useMemo, useState } from "react";
import { importedCatalogueCards } from "./importedTours";
import { toggleBasket, useBasket } from "../basket/store";
import { useSiteLang } from "../siteLang";
import { CardExploreLink } from "../CardExplore";
import "./boat-catalogue.css";

const BOAT_OPTIONS = ["Catamaran", "Sailboat", "Monomaran", "RIB", "Motorboat"] as const;
type BoatType = (typeof BOAT_OPTIONS)[number];

const FAV_KEY = "sdt-experience-favourites";

type CatalogueCard = {
  id: string;
  title: string;
  description: string;
  image: string;
  imageSrcSet?: string;
  href: string;
  boats: BoatType[];
  /** First port named in the catalogue ports fact. The record lists more than one. */
  departure: string;
  locations: string[];
  duration: string;
  capacity: string;
  tier?: string;
};

type IconName =
  | "waves" | "fish" | "utensils" | "wine" | "sailboat" | "anchor" | "camera" | "sun"
  | "umbrella" | "life-buoy" | "sunset" | "coffee" | "ship-wheel" | "lock" | "route" | "sandwich"
  | "clock" | "users" | "map-pin" | "heart" | "bookmark" | "arrow-up-right" | "chevron-down"
  | "catamaran" | "rib" | "motorboat" | "boat";

function catalogueTitle(title: string) {
  return title.replace(/\s+(?:from\s+|dall['’]\s*|dalla\s+|dallo\s+|dagli\s+|dalle\s+|dai\s+|dal\s+|da\s+).+$/i, "").trim();
}

function placeName(name: string) {
  const trimmed = name.replace(/\s+/g, " ").trim();
  if (/^(?:la\s+)?maddalena$/i.test(trimmed) || /^isola di la maddalena$/i.test(trimmed)) return "La Maddalena";
  if (/^la maddalena\s*[–—-]\s*(?:porto\s+)?cala mangiavolpe/i.test(trimmed)) return "La Maddalena";
  if (/^la conia,\s*cannigione$/i.test(trimmed) || /^laconia,\s*cannigione$/i.test(trimmed)) return "Laconia-Cannigione";
  return trimmed;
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

function Icon({ name }: { name: IconName }) {
  const common = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.55, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "waves") return <svg {...common}><path d="M2 6c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 12c3-4 5 4 8 0s5 4 8 0 4 0 4 0M2 18c3-4 5 4 8 0s5 4 8 0 4 0 4 0" /></svg>;
  if (name === "fish") return <svg {...common}><path d="M3 12s4-7 11-5l7-4v18l-7-4C7 19 3 12 3 12Z" /><path d="M9 10h.01" /></svg>;
  if (name === "utensils") return <svg {...common}><path d="M4 3v6a3 3 0 0 0 6 0V3M7 3v18M17 3c-3 4-4 8-2 10h4V3m0 10v8" /></svg>;
  if (name === "wine") return <svg {...common}><path d="M7 3h10l2 5a7 7 0 0 1-14 0zM12 15v6m-4 0h8M5 9h14" /></svg>;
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
  if (name === "clock") return <svg {...common}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l-3 2" /></svg>;
  if (name === "users") return <svg {...common}><circle cx="9" cy="8" r="3" /><path d="M3 20v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6m2 3a5 5 0 0 1 3 5" /></svg>;
  if (name === "map-pin") return <svg {...common}><path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>;
  if (name === "heart") return <svg {...common}><path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z" /></svg>;
  if (name === "bookmark") return <svg {...common}><path d="M6 4h12v17l-6-4-6 4z" /></svg>;
  if (name === "arrow-up-right") return <svg {...common}><path d="M6 18 18 6M8 6h10v10" /></svg>;
  if (name === "chevron-down") return <svg {...common}><path d="m6 9 6 6 6-6" /></svg>;
  if (name === "catamaran") return <svg {...common}><path d="M4 15h16" /><path d="M6 15c0 2 1.2 3.2 2.6 3.2S11.2 17 11.2 15" /><path d="M12.8 15c0 2 1.2 3.2 2.6 3.2S18 17 18 15" /><path d="M7 15V11h10v4" /><path d="M12 11V7" /></svg>;
  if (name === "rib") return <svg {...common}><path d="M3 15c1.6-3 4-4.5 9-4.5s7.4 1.5 9 4.5" /><path d="M3 15c1.6 2.2 4 3.2 9 3.2s7.4-1 9-3.2" /><path d="M8 14h8" /><path d="m10 12 2-3 2 3" /></svg>;
  if (name === "motorboat") return <svg {...common}><path d="M3 16h18" /><path d="M5 16 7 12h8l3 4" /><path d="M8 12V9h5l2 3" /><path d="M6 16c.8 1.4 1.6 2 2.6 2" /></svg>;
  return <svg {...common}><path d="M3 17h18l-3 4H6zM12 3v14M12 4 4 14h8m2-8 5 8h-5" /></svg>;
}

export type BoatSearch = { id: number; port: string; destination: string };

function covers(card: CatalogueCard, destination: string) {
  if (destination === "all") return true;
  const blob = `${card.title} ${card.description} ${card.departure} ${card.locations.join(" ")}`;
  if (destination === "corsica") return /corsica|lavezzi|bonifacio/i.test(blob);
  if (destination === "tavolara") return /tavolara|molara|capo coda/i.test(blob);
  return !/corsica|lavezzi|bonifacio|tavolara|molara|capo coda/i.test(blob);
}

function matchesPort(card: CatalogueCard, port: string) {
  if (port === "all") return true;
  const needle = port.toLowerCase();
  return [card.departure, ...card.locations].some((name) => name.toLowerCase().includes(needle));
}

export function BoatCatalogue({ search, query = "" }: { search?: BoatSearch | null; query?: string }) {
  const lang = useSiteLang();
  const it = lang === "it";
  const basket = useBasket();
  const inBasket = new Set(basket.map((line) => line.id));
  const [boat, setBoat] = useState<"all" | BoatType>("all");
  const [place, setPlace] = useState("all");
  const [destination, setDestination] = useState("all");
  const [favs, setFavs] = useState<string[]>([]);

  useEffect(() => { setFavs(readFavs()); }, []);
  useEffect(() => {
    if (!search) return;
    setPlace(search.port);
    setDestination(search.destination);
  }, [search]);
  useEffect(() => {
    const onType = (event: Event) => {
      const type = (event as CustomEvent<string>).detail;
      if (type === "all") setBoat("all");
      if (type === "Yacht") setBoat("Motorboat");
      if (type === "Catamaran" || type === "Sailboat" || type === "Monomaran" || type === "RIB" || type === "Motorboat") setBoat(type);
    };
    const onPlace = (event: Event) => {
      const placeName = (event as CustomEvent<string>).detail;
      if (placeName) setPlace(placeName);
    };
    window.addEventListener("sdt-boat-type", onType);
    window.addEventListener("sdt-boat-place", onPlace);
    return () => {
      window.removeEventListener("sdt-boat-type", onType);
      window.removeEventListener("sdt-boat-place", onPlace);
    };
  }, []);

  const cards = useMemo(
    () => importedCatalogueCards(lang).map((card) => ({ ...card, locations: [...new Set(card.locations.map(placeName))] })),
    [lang],
  );

  const locations = useMemo(() => {
    const names = new Set<string>();
    for (const card of cards) for (const name of card.locations) names.add(name);
    if (place !== "all" && ![...names].some((name) => name.toLowerCase() === place.toLowerCase())) names.add(place);
    // Preserve the original location order after merging the Palau cards.
    const first = ["Santa Teresa di Gallura", "Palau"];
    return [...first.filter((name) => names.has(name)), ...[...names].filter((name) => !first.includes(name))];
  }, [cards, place]);

  const visible = cards.filter((card) => {
    const boatOk = boat === "all" || card.boats.includes(boat);
    const placeOk = place === "all" || card.locations.some((name) => name.toLowerCase() === place.toLowerCase() || name.toLowerCase().includes(place.toLowerCase()));
    const blob = `${card.title} ${card.description} ${card.departure} ${card.locations.join(" ")} ${card.boats.join(" ")}`;
    const queryOk = !query.trim() || blob.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "").includes(query.trim().toLowerCase().normalize("NFD").replace(/\p{M}/gu, ""));
    return boatOk && placeOk && covers(card, destination) && queryOk;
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
    if (type === "Monomaran") return it ? "Monomarano" : "Monomaran";
    if (type === "Motorboat") return it ? "Motoscafo" : "Motorboat";
    if (type === "RIB") return it ? "Gommone" : "RIB";
    return it ? "Catamarano" : "Catamaran";
  };

  return (
    <section className="bc-catalogue" id="catalogue" aria-label={it ? "Esperienze in barca" : "Boat tour experiences"}>
      <div className="filters">
        <label className="filter">
          <Icon name="boat" />
          <select aria-label={it ? "Tipo di barca" : "Boat type"} value={boat} onChange={(e) => setBoat(e.target.value as "all" | BoatType)}>
            <option value="all">{boatLabel("all")}</option>
            {BOAT_OPTIONS.map((type) => <option key={type} value={type}>{boatLabel(type)}</option>)}
          </select>
          <Icon name="chevron-down" />
        </label>
        <label className="filter">
          <Icon name="map-pin" />
          <select aria-label={it ? "Località" : "Location"} value={place} onChange={(e) => setPlace(e.target.value)}>
            <option value="all">{it ? "Tutte le località" : "All locations"}</option>
            {locations.map((name) => <option key={name} value={name}>{name}</option>)}
          </select>
          <Icon name="chevron-down" />
        </label>
      </div>
      <div className="grid">
        {visible.map((card) => {
          const badge = boat !== "all" && card.boats.includes(boat) ? boat : card.boats[0];
          const saved = favs.includes(card.id);
          const savedBasket = inBasket.has(card.id);
          return (
            <article className="card xp-card" key={card.id}>
              <a className="bc-open xp-card-open" href={card.href} aria-label={it ? `Apri ${card.title}` : `Open ${card.title}`} />
              {card.image ? (
                <div className="photo xp-card-photo">
                  <img src={card.image} srcSet={card.imageSrcSet} sizes={card.imageSrcSet ? "(min-width: 1024px) 326px, 92vw" : undefined} alt={catalogueTitle(card.title)} loading="lazy" decoding="async" />
                </div>
              ) : null}
              <div className="xp-card-blur" aria-hidden="true" />
              <div className="xp-card-shade" aria-hidden="true" />
              <div className="top xp-card-top">
                {badge ? <span className="badge xp-card-badge"><Icon name={badge === "Monomaran" ? "sailboat" : "boat"} />{boatLabel(badge)}{card.tier ? ` · ${card.tier}` : ""}</span> : <span />}
                <span className="actions xp-card-actions">
                  <button type="button" className="plain xp-card-save" aria-pressed={saved} aria-label={saved ? (it ? `Rimuovi ${card.title} dai preferiti` : `Remove ${card.title} from favourites`) : (it ? `Aggiungi ${card.title} ai preferiti` : `Save ${card.title}`)} onClick={() => toggleFav(card.id)}>
                    <Icon name="heart" />
                  </button>
                </span>
              </div>
              <div className="content xp-card-body">
                <h2>{catalogueTitle(card.title)}</h2>
                {card.description ? <p className="desc xp-card-desc">{card.description}</p> : null}
                {(card.duration || card.departure || card.capacity) ? (
                  <div className="meta xp-card-meta">
                    {card.duration ? <span><Icon name="clock" />{card.duration}</span> : null}
                    {card.departure ? <span><Icon name="map-pin" />{card.departure}</span> : null}
                    {card.capacity ? <span><Icon name="users" />{card.capacity}</span> : null}
                  </div>
                ) : null}
                <div className="xp-card-cta">
                  <CardExploreLink className="go" href={card.href}>
                    {it ? "Scopri l'esperienza" : "Explore experience"}
                  </CardExploreLink>
                  <button type="button" className={`xp-card-basket${savedBasket ? " is-on" : ""}`} aria-pressed={savedBasket} aria-label={savedBasket ? (it ? `Rimuovi ${card.title} dalla selezione` : `Remove ${card.title} from your trip`) : (it ? `Aggiungi ${card.title} al tuo viaggio` : `Add ${card.title} to your trip`)} onClick={() => toggleBasket(card.id)}>
                    {savedBasket ? (
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                    ) : (
                      <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                    )}
                  </button>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      {visible.length === 0 ? <p className="empty">{it ? "Nessuna esperienza con questi filtri." : "No experiences match these filters."}</p> : null}
    </section>
  );
}
