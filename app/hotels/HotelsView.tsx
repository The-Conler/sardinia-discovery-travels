"use client";

import { useEffect, useMemo, useState } from "react";
import { HIcon } from "./icons";
import { AREAS, STAY_TYPES, STAYS } from "./hotelsData";
import type { Area, StayType } from "./hotelsData";
import { StockMark } from "../stock/StockLabel";
import type { SearchSnapshot } from "./HotelRequestForm";
import { useSiteLang } from "../siteLang";
import { StayRequestOverlay } from "./StayRequestOverlay";

const TYPE_PHOTO: Record<StayType, { img: string; pos?: string }> = {
  Hotels: { img: STAYS.find((stay) => stay.type === "Hotels")?.img || "/hotels/stay-courtyard-hotel.webp", pos: "50% 50%" },
  Villas: { img: STAYS.find((stay) => stay.type === "Villas")?.img || "/hotels/stay-garden-villa.webp", pos: "50% 40%" },
  Apartments: { img: STAYS.find((stay) => stay.type === "Apartments")?.img || "/hotels/stay-terrace-apartment.webp", pos: "50% 45%" },
  Resorts: { img: STAYS.find((stay) => stay.type === "Resorts")?.img || "/hotels/stay-pool-resort.webp", pos: "40% 50%" },
  Agriturismi: { img: STAYS.find((stay) => stay.type === "Agriturismi")?.img || "/hotels/stay-stone-farmhouse.webp", pos: "50% 55%" },
};

const TYPE_IT: Record<StayType, string> = {
  Hotels: "Hotel",
  Villas: "Ville",
  Apartments: "Appartamenti",
  Resorts: "Resort",
  Agriturismi: "Agriturismi",
};

const AREA_IT: Record<Area, { name: string; text: string }> = {
  North: { name: "Nord", text: "Coste di granito, la Costa Smeralda e le isole della Maddalena." },
  South: { name: "Sud", text: "Lunghe spiagge di sabbia intorno a Chia e Villasimius, vicino a Cagliari." },
  East: { name: "Est", text: "Il Golfo di Orosei, con alte falesie e calette che si raggiungono in barca." },
  West: { name: "Ovest", text: "Alghero, Bosa e una costa tranquilla con tramonti sul mare." },
  Inland: { name: "Entroterra", text: "Borghi di montagna, agriturismi e passeggiate nel Gennargentu." },
};

const AREA_HREF: Record<Area, string> = {
  North: "/destinations/north-sardinia",
  South: "/destinations/south-sardinia",
  East: "/destinations/east-sardinia",
  West: "/destinations/west-sardinia",
  Inland: "/destinations/interlands",
};

export function HotelsView() {
  const it = useSiteLang() === "it";
  const [area, setArea] = useState<Area | "">("");
  const [type, setType] = useState<StayType | "">("");
  const [open, setOpen] = useState(false);
  const [snapshot, setSnapshot] = useState<SearchSnapshot | null>(null);
  const [today, setToday] = useState("");

  useEffect(() => {
    const d = new Date();
    setToday(new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);

  const summary = useMemo(() => {
    const areaLabel = area ? (it ? AREA_IT[area].name : area) : (it ? "Zona" : "Area");
    return [areaLabel, it ? "Date" : "Dates", it ? "Ospiti" : "Guests"].join(" · ");
  }, [area, it]);

  const openRequest = (next?: { area?: Area | ""; type?: StayType | "" }) => {
    const nextArea = next?.area ?? area;
    const nextType = next?.type ?? type;
    setArea(nextArea);
    setType(nextType);
    setSnapshot({
      area: nextArea,
      type: nextType,
      checkIn: "",
      checkOut: "",
      adults: 2,
      children: 0,
      rooms: 1,
      at: Date.now(),
    });
    setOpen(true);
  };

  const steps = it
    ? [
        { icon: "message", title: "Dicci cosa ti serve", text: "Condividi le date, la zona preferita e il tipo di alloggio." },
        { icon: "calendarCheck", title: "Controlliamo la disponibilità", text: "Il team verifica le opzioni di alloggio e ti risponde con proposte adatte." },
        { icon: "checkCircle", title: "Scegli tu", text: "Guarda le opzioni che ti inviamo e decidi cosa è giusto per il viaggio." },
      ]
    : [
        { icon: "message", title: "Tell us what you need", text: "Share your dates, preferred area and type of accommodation." },
        { icon: "calendarCheck", title: "We check availability", text: "Our team checks accommodation options and gets back to you with suitable suggestions." },
        { icon: "checkCircle", title: "You choose", text: "Review the options we send you and decide what’s right for your trip." },
      ];

  return (
    <div className="ht-page ht-stay-page">
      <section className="ht-hero ht-stay-hero" aria-labelledby="ht-hero-title">
        <div className="ht-hero-media">
          <img src="/hotels/hero-beach-terrace.webp" alt={it ? "Terrazza sulla spiaggia sopra il mare in Sardegna" : "Beach terrace above the sea in Sardinia"} decoding="async" fetchPriority="high" />
          <StockMark src="/hotels/hero-beach-terrace.webp" corner="right" />
          <div className="ht-hero-shade" />
        </div>
        <div className="ht-stay-hero-copy">
          <p className="ht-stay-badge">{it ? "Hotel e soggiorni" : "Hotels & stays"}</p>
          <h1 id="ht-hero-title">{it ? "Trova un posto dove stare in Sardegna" : "Find a place to stay in Sardinia"}</h1>
          <p className="ht-stay-lead">{it ? "Dicci dove vorresti stare e ti aiutiamo a trovare la sistemazione giusta." : "Tell us where you’d like to stay, and we’ll help you find the right accommodation."}</p>
          <button type="button" className="ht-stay-bar" onClick={() => openRequest()}>
            <span className="ht-stay-bar-icon" aria-hidden="true"><HIcon name="bed" size={20} /></span>
            <span className="ht-stay-bar-copy">
              <strong>{it ? "Richiedi un soggiorno" : "Request a stay"}</strong>
              <small>{summary}</small>
            </span>
            <span className="ht-stay-bar-go" aria-hidden="true"><HIcon name="arrowRight" size={18} /></span>
          </button>
          <p className="ht-stay-soon"><span aria-hidden="true" />{it ? "La raccolta di alloggi online arriva presto" : "Online accommodation collection coming soon"}</p>
        </div>
      </section>

      <section className="ht-section" id="stay-your-way" aria-labelledby="ht-types-title">
        <div className="ht-inner">
          <div className="ht-head">
            <div>
              <p className="ht-kicker">{it ? "Alloggi" : "Stays"}</p>
              <h2 id="ht-types-title" className="ht-title">{it ? "Soggiorna a modo tuo" : "Stay your way"}</h2>
            </div>
            <p className="ht-lead">{it ? "Hotel, ville, appartamenti, resort e agriturismi." : "Hotels, villas, apartments, resorts and agriturismi."}</p>
          </div>
          <div className="ht-stay-types" role="list">
            {STAY_TYPES.map((item) => {
              const photo = TYPE_PHOTO[item.id];
              const label = it ? TYPE_IT[item.id] : item.id;
              return (
                <div key={item.id} role="listitem">
                  <button type="button" className="ht-area ht-stay-type" onClick={() => openRequest({ type: item.id })}>
                    <img className="ht-area-img" src={photo.img} alt={it ? `${label} in Sardegna` : `${label} stay in Sardinia`} loading="lazy" decoding="async" style={photo.pos ? { objectPosition: photo.pos } : undefined} />
                    <StockMark src={photo.img} />
                    <span className="ht-area-shade" aria-hidden="true" />
                    <span className="ht-area-body">
                      <span className="ht-area-text">
                        <span className="ht-area-name">{label}</span>
                      </span>
                      <span className="ht-area-arrow" aria-hidden="true"><HIcon name="arrowRight" size={18} /></span>
                    </span>
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="ht-section" id="areas" aria-labelledby="ht-areas-title">
        <div className="ht-inner">
          <div className="ht-head">
            <div>
              <p className="ht-kicker">{it ? "Zone" : "Areas"}</p>
              <h2 id="ht-areas-title" className="ht-title">
                {it ? <>Scopri <span className="ht-title-muted">la tua zona</span></> : <>Discover <span className="ht-title-muted">your area</span></>}
              </h2>
            </div>
            <p className="ht-lead">{it ? "Cinque parti dell'isola, ciascuna con il suo ritmo. Scegli la zona in cui vorresti stare." : "Five parts of the island, each with its own pace. Choose the area where you’d like to stay."}</p>
          </div>
          <div className="ht-areas" role="list">
            {AREAS.map((item) => (
              <div key={item.id} role="listitem" className="ht-area-item">
                <a className="ht-area" href={it ? `${AREA_HREF[item.id]}?lang=it` : AREA_HREF[item.id]}>
                  <img className="ht-area-img" src={item.img} alt={it ? AREA_IT[item.id].name : item.id} loading="lazy" decoding="async" style={item.pos ? { objectPosition: item.pos } : undefined} />
                  <StockMark src={item.img} />
                  <span className="ht-area-shade" aria-hidden="true" />
                  <span className="ht-area-body">
                    <span className="ht-area-text">
                      <span className="ht-area-label" aria-hidden="true">{it ? AREA_IT[item.id].name : item.id}</span>
                      <span className="ht-area-name">{it ? AREA_IT[item.id].name : item.id}</span>
                      <span className="ht-area-desc">{it ? AREA_IT[item.id].text : item.text}</span>
                    </span>
                    <span className="ht-area-arrow" aria-hidden="true"><HIcon name="arrowRight" size={18} /></span>
                  </span>
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="ht-section ht-stay-how" id="how-booking-works" aria-labelledby="ht-how-title">
        <div className="ht-inner">
          <div className="ht-head">
            <div>
              <p className="ht-kicker">{it ? "Richiesta" : "Booking"}</p>
              <h2 id="ht-how-title" className="ht-title">{it ? "Come funziona" : "How booking works"}</h2>
            </div>
          </div>
          <ol className="ht-steps">
            {steps.map((step) => (
              <li className="ht-step" key={step.title}>
                <span className="ht-step-top">
                  <span className="ht-step-badge"><HIcon name={step.icon} size={26} /></span>
                </span>
                <h3 className="ht-step-title">{step.title}</h3>
                <p className="ht-step-text">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <StayRequestOverlay open={open} it={it} snapshot={snapshot} today={today} onClose={() => setOpen(false)} />
    </div>
  );
}
