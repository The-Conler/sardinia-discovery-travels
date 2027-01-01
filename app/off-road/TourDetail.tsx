"use client";

import { useState } from "react";
import { detailsFor, galleryFor, otherTours } from "./offRoadData";
import type { Tour } from "./offRoadData";
import { useSiteLang } from "../siteLang";
import { toggleBasket, updateBasket, useBasket } from "../basket/store";
import { BookingCard } from "../experience-detail/BookingCard";
import { openAvailabilityPopup } from "../availability/open";
import { BoatStyleDetail } from "../experience-detail/BoatStyleDetail";
import { GuestSelect, maxGuestsFrom } from "../experience-detail/GuestSelect";
import { detailCopy, publicText } from "../experience-detail/copy";
import type { DetailModel } from "../experience-detail/model";
import { TourCard, useSavedTours } from "./TourCard";
import "../boat-tours/boat-experience.css";

export function TourDetail({ tour: t }: { tour: Tour }) {
  const it = useSiteLang() === "it";
  const name = publicText(it && t.nameIt ? t.nameIt : t.name);
  const text = publicText(it && t.textIt ? t.textIt : t.text);
  const meta = publicText(it && t.metaIt ? t.metaIt : t.meta);
  const d = detailsFor(t);
  const gallery = galleryFor(t);
  const others = otherTours(t);
  const { saved, toggle } = useSavedTours();
  const basket = useBasket();
  const [copied, setCopied] = useState(false);
  const [date, setDate] = useState("");
  const [guestCount, setGuestCount] = useState(2);
  const copy = detailCopy(it);
  const inBasket = basket.some((line) => line.id === t.id);
  const maxGuests = maxGuestsFrom(t.facts.find((fact) => fact.icon === "users")?.label, 8);
  const people = Math.min(maxGuests, Math.max(1, guestCount));

  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: name, text: name, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
    }
  };

  const about = [
    t.length ? { label: it ? "Durata" : "Duration", value: t.length } : null,
    { label: it ? "Tipo" : "Type", value: meta },
    t.area ? { label: it ? "Zona" : "Area", value: t.area } : null,
    t.facts.find((fact) => fact.icon === "mountain") ? { label: it ? "Livello" : "Level", value: t.facts.find((fact) => fact.icon === "mountain")!.label } : null,
  ].filter((item): item is { label: string; value: string } => !!item);

  const model: DetailModel = {
    it,
    backHref: "/off-road",
    backLabel: it ? "Off road" : "Off road",
    crumbs: [{ href: "/", label: "Home" }, { href: "/off-road", label: "Off road" }, { label: name }],
    badges: [meta, t.kind].filter(Boolean),
    title: name,
    lead: text,
    meta: about,
    photos: gallery.map((shot) => ({ src: shot.src, alt: shot.alt || name })),
    about,
    highlights: d.stops.map((stop) => stop.title),
    overview: text ? [text] : [],
    specs: about,
    included: d.included.map((item) => item.title),
    excluded: [],
    overviewTitle: it ? "Panoramica" : "Overview",
    steps: d.stops.map((stop) => ({ title: stop.title, text: stop.text })),
    extras: [],
    departure: d.meeting,
    bring: d.bring ? [d.bring] : [],
    know: [d.rules, t.area, t.length].filter((item): item is string => !!item).map(publicText),
    priceLine: t.price,
    saved: saved.has(t.id),
    onSave: () => toggle(t.id),
    onShare: share,
    shareLabel: copied ? copy.copied : copy.share,
  };

  const saveGuests = () => {
    const adding = !inBasket;
    toggleBasket(t.id);
    if (adding) updateBasket(t.id, { date, people });
  };
  const requestTour = () => {
    if (!inBasket) toggleBasket(t.id);
    updateBasket(t.id, { date, people });
    openAvailabilityPopup({
      id: t.id,
      title: name,
      photo: gallery[0]?.src || t.img,
      price: t.price,
      date,
      people,
      maxGuests,
      basketOn: true,
      page: `/off-road/${t.id}`,
    });
  };

  return (
    <>
      <BoatStyleDetail
        model={model}
        basketOn={inBasket}
        onBasket={saveGuests}
        onCheck={requestTour}
        booking={(
          <BookingCard
            it={it}
            priceLine={t.price}
            onCheck={requestTour}
            onBasket={saveGuests}
            basketOn={inBasket}
          >
            <div className="ed-book-pair">
              <label className="ed-book-date">{it ? "Data" : "Date"}<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
              <GuestSelect className="ed-book-guests" it={it} value={guestCount} max={maxGuests} onChange={setGuestCount} />
            </div>
          </BookingCard>
        )}
      />
      <div className="ht-page or-page ort-rest">
        {others.length ? (
          <section className="ht-section" aria-labelledby="ort-more">
            <div className="ht-inner">
              <h2 id="ort-more" className="ht-title">{it ? "Altri tour" : "Other tours"}</h2>
              <div className="or-bgrid">
                {others.map((o) => (
                  <TourCard key={o.id} tour={o} saved={saved.has(o.id)} onToggle={toggle} />
                ))}
              </div>
            </div>
          </section>
        ) : null}
      </div>
    </>
  );
}
