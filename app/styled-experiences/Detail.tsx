"use client";

import { useState } from "react";
import { openAvailabilityPopup } from "../availability/open";
import { toggleBasket, updateBasket, useBasket } from "../basket/store";
import { GuestSelect, maxGuestsFrom } from "../experience-detail/GuestSelect";
import { useSiteLang } from "../siteLang";
import { BookingCard } from "../experience-detail/BookingCard";
import { BoatStyleDetail } from "../experience-detail/BoatStyleDetail";
import { detailCopy } from "../experience-detail/copy";
import { styledModel } from "../experience-detail/fromStyled";
import type { StyledCard } from "./data";

const FAV_KEY = "sdt-experience-favourites";

function readFavs(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = JSON.parse(window.localStorage.getItem(FAV_KEY) || "[]");
    return Array.isArray(raw) ? raw.filter((id) => typeof id === "string") : [];
  } catch {
    return [];
  }
}

export function Detail({ card }: { card: StyledCard }) {
  const it = useSiteLang() === "it";
  const basket = useBasket();
  const [favs, setFavs] = useState<string[]>(() => readFavs());
  const [copied, setCopied] = useState(false);
  const [date, setDate] = useState("");
  const [people, setPeople] = useState(2);
  const copy = detailCopy(it);
  const id = `${card.group}:${card.slug}`;
  const saved = favs.includes(id);
  const inBasket = basket.some((line) => line.id === id);
  const maxGuests = maxGuestsFrom(card.people ? (it ? card.people.it : card.people.en) : "", 12);
  const guests = Math.min(maxGuests, Math.max(1, people));
  const saveGuests = () => {
    const adding = !inBasket;
    toggleBasket(id);
    if (adding) updateBasket(id, { date, people: guests });
  };

  const title = it ? card.title.it : card.title.en;
  const share = async () => {
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title, text: title, url });
      else {
        await navigator.clipboard.writeText(url);
        setCopied(true);
        window.setTimeout(() => setCopied(false), 2000);
      }
    } catch (error) {
      if (error instanceof Error && error.name === "AbortError") return;
    }
  };

  const model = styledModel(
    card,
    it,
    saved,
    () => {
      setFavs((current) => {
        const next = current.includes(id) ? current.filter((item) => item !== id) : [...current, id];
        try { window.localStorage.setItem(FAV_KEY, JSON.stringify(next)); } catch { /* ignore */ }
        return next;
      });
    },
    share,
    copied ? copy.copied : copy.share,
  );

  return (
    <BoatStyleDetail
      model={model}
      basketOn={inBasket}
      onBasket={saveGuests}
      onCheck={() => {
        if (!inBasket) toggleBasket(id);
        updateBasket(id, { date, people: guests });
        openAvailabilityPopup({
          id,
          title,
          photo: card.image,
          date,
          people: guests,
          maxGuests,
          basketOn: true,
          page: card.href ?? `/${card.group}/${card.slug}`,
        });
      }}
      booking={(
        <BookingCard
          it={it}
          onCheck={() => {
            if (!inBasket) toggleBasket(id);
            updateBasket(id, { date, people: guests });
            openAvailabilityPopup({
              id,
              title,
              photo: card.image,
              date,
              people: guests,
              maxGuests,
              basketOn: true,
              page: card.href ?? `/${card.group}/${card.slug}`,
            });
          }}
          onBasket={saveGuests}
          basketOn={inBasket}
        >
          <div className="ed-book-pair">
            <label className="ed-book-date">{it ? "Data" : "Date"}<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
            <GuestSelect className="ed-book-guests" it={it} value={people} max={maxGuests} onChange={setPeople} />
          </div>
        </BookingCard>
      )}
    />
  );
}
