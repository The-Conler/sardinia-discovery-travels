"use client";

import { useEffect, useMemo, useState, type ReactNode } from "react";
import { StockMark } from "../stock/StockLabel";
import { useSiteLang } from "../siteLang";
import { CARS, GROUPS, type Car, type CarGroup } from "./cars";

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

function GaugeIcon() {
  return (
    <Icon>
      <path d="M5.2 16.5a8 8 0 1 1 13.6 0" />
      <path d="M12 13.2 15.4 9" />
      <circle cx="12" cy="13.4" r="1.1" />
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

function DoorIcon() {
  return (
    <Icon>
      <path d="M6 4.5h9.5A1.5 1.5 0 0 1 17 6v13.5H6z" />
      <path d="M17 8.5h2.2v8.2H17" />
      <circle cx="13.4" cy="12.2" r="0.7" fill="currentColor" stroke="none" />
    </Icon>
  );
}

function EngineIcon() {
  return (
    <Icon>
      <path d="M8 8.5h7.5v8H8z" />
      <path d="M8 11H5.5v3H8M15.5 10.2H18v4.2h-2.5M10.2 8.5V6.4h3.2V8.5M11 16.5v1.8h2.4" />
    </Icon>
  );
}

function DriveIcon() {
  return (
    <Icon>
      <circle cx="7" cy="12" r="2.4" />
      <circle cx="17" cy="12" r="2.4" />
      <path d="M9.4 12h5.2M12 9.2v5.6" />
    </Icon>
  );
}

function BagIcon() {
  return (
    <Icon>
      <path d="M7 9h10v10.2H7z" />
      <path d="M9.2 9V7.4A2.8 2.8 0 0 1 12 4.6 2.8 2.8 0 0 1 14.8 7.4V9" />
    </Icon>
  );
}

function FuelIcon() {
  return (
    <Icon>
      <path d="M6.5 19.2V6.4A1.6 1.6 0 0 1 8.1 4.8h5.2A1.6 1.6 0 0 1 14.9 6.4v12.8" />
      <path d="M6.5 19.2h8.4M14.9 9.2h2.2l1.6 1.8v5.4a1.4 1.4 0 0 0 2.8 0V10" />
    </Icon>
  );
}

function shortGear(car: Car, it: boolean) {
  const raw = (it ? car.transmissionIt : car.transmission).toLowerCase();
  if (raw.includes("auto")) return it ? "Automatico" : "Automatic";
  return it ? "Manuale" : "Manual";
}

function fuelLabel(car: Car, it: boolean) {
  const engine = (it ? car.engineIt : car.engine) || "";
  if (/diesel/i.test(engine)) return it ? "Diesel" : "Diesel";
  if (/petrol|benzina/i.test(engine)) return it ? "Benzina" : "Petrol";
  return "";
}

function barRight(car: Car, it: boolean) {
  if (car.maxSpeed) return { icon: <GaugeIcon />, text: car.maxSpeed };
  if (car.luggage) return { icon: <BagIcon />, text: it ? car.luggageIt! : car.luggage };
  const fuel = fuelLabel(car, it);
  if (fuel) return { icon: <FuelIcon />, text: fuel };
  return { icon: <GaugeIcon />, text: it ? "Su richiesta" : "On request" };
}

function specRows(car: Car, it: boolean) {
  const engine = car.engine ? (it ? car.engineIt! : car.engine) : "";
  const drive = car.drive ? (it ? car.driveIt! : car.drive) : "";
  const luggage = car.luggage ? (it ? car.luggageIt! : car.luggage) : "";
  const gear = it ? car.equipmentIt : car.equipment;
  const third = engine || luggage || gear || (it ? car.transmissionIt : car.transmission);
  const fourth = drive || (third === luggage ? gear : luggage) || gear || (it ? car.transmissionIt : car.transmission);
  return [
    { icon: <PeopleIcon />, text: it ? car.passengersIt : car.passengers },
    { icon: <DoorIcon />, text: it ? car.doorsIt : car.doors },
    { icon: engine ? <EngineIcon /> : luggage && third === luggage ? <BagIcon /> : <EngineIcon />, text: third },
    { icon: drive ? <DriveIcon /> : fourth === luggage ? <BagIcon /> : fourth === gear ? <EngineIcon /> : <GearIcon />, text: fourth },
  ];
}

function extraRows(car: Car, it: boolean, used: string[]) {
  const rows = [
    car.luggage ? (it ? car.luggageIt! : car.luggage) : "",
    car.equipment ? (it ? car.equipmentIt! : car.equipment) : "",
    car.dimensions ? `${it ? "Dimensioni" : "Dimensions"} ${car.dimensions}` : "",
    car.engine && used.includes(it ? car.engineIt! : car.engine) ? "" : car.engine ? (it ? car.engineIt! : car.engine) : "",
    car.drive && used.includes(it ? car.driveIt! : car.drive) ? "" : car.drive ? (it ? car.driveIt! : car.drive) : "",
    `${it ? "Cambio" : "Gearbox"}: ${it ? car.transmissionIt : car.transmission}`,
  ];
  return rows.filter((row) => row && !used.includes(row));
}

export function RentView() {
  const it = useSiteLang() === "it";
  const [filter, setFilter] = useState<CarGroup | "all">("all");
  const groups = useMemo(
    () => GROUPS.filter((group) => filter === "all" || group.id === filter),
    [filter],
  );

  const jump = (id: CarGroup | "all") => {
    setFilter(id);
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
                  const rows = specRows(car, it);
                  const extras = extraRows(car, it, rows.map((row) => row.text));
                  const right = barRight(car, it);
                  return (
                    <article className="rc-card" key={car.id}>
                      <div className="rc-studio">
                        <img src={car.image} alt={name} decoding="async" />
                      </div>
                      <div className="rc-body">
                        <p className="rc-badge">
                          <CarIcon />
                          <span>{it ? car.bodyIt : car.body}</span>
                        </p>
                        <h3>{name}</h3>
                        <p className="rc-blurb">{it ? car.blurbIt : car.blurb}</p>
                        <div className="rc-bar">
                          <span>
                            <GearIcon />
                            {shortGear(car, it)}
                          </span>
                          <span>
                            {right.icon}
                            {right.text}
                          </span>
                        </div>
                        <ul className="rc-specs">
                          {rows.map((row) => (
                            <li key={row.text}>
                              {row.icon}
                              <span>{row.text}</span>
                            </li>
                          ))}
                        </ul>
                        {extras.length ? (
                          <details className="rc-more">
                            <summary>{it ? "Altri dettagli" : "More details"}</summary>
                            <ul>
                              {extras.map((row) => (
                                <li key={row}>{row}</li>
                              ))}
                            </ul>
                          </details>
                        ) : null}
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
