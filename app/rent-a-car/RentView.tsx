"use client";

import { useEffect, useMemo, useState } from "react";
import { StockMark } from "../stock/StockLabel";
import { useSiteLang } from "../siteLang";
import { CARS, GROUPS, type Car, type CarGroup } from "./cars";

function specs(car: Car, it: boolean) {
  const rows = [
    it ? car.passengersIt : car.passengers,
    it ? car.doorsIt : car.doors,
    it ? car.transmissionIt : car.transmission,
    car.luggage ? (it ? car.luggageIt : car.luggage) : "",
    car.engine ? (it ? car.engineIt : car.engine) : "",
    car.drive ? (it ? car.driveIt : car.drive) : "",
    car.equipment ? (it ? car.equipmentIt : car.equipment) : "",
    car.dimensions ? `${it ? "Dimensioni" : "Dimensions"} ${car.dimensions}` : "",
    car.maxSpeed ? `${it ? "Velocità massima" : "Max speed"} ${car.maxSpeed}` : "",
  ];
  return rows.filter(Boolean);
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
            <p className="ht-kicker">{it ? "Noleggio" : "Rent a car"}</p>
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
                <p className="ht-kicker">{it ? "Noleggio" : "Rent a car"}</p>
                <h2 id={`rc-${group.id}-title`} className="ht-title">{it ? group.it : group.en}</h2>
              </div>
              <div className="rc-grid">
                {cars.map((car) => {
                  const name = it ? car.nameIt : car.name;
                  return (
                    <article className="rc-card" key={car.id}>
                      <div className="rc-photo">
                        <img src={car.image} alt={name} decoding="async" />
                        <StockMark src={car.image} />
                      </div>
                      <div className="rc-body">
                        <h3>{name}</h3>
                        <p className="rc-similar">{it ? "o simile" : "or similar"}</p>
                        <ul>
                          {specs(car, it).map((row) => (
                            <li key={row}>{row}</li>
                          ))}
                        </ul>
                        <a className="rc-cta" href="/plan-your-trip">
                          {it ? "Richiedi questa auto" : "Request this car"}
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
