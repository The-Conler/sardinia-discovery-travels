"use client";

import { useState } from "react";
import { askHref } from "../contact/ask";
import { toggleBasket, useBasket } from "../basket/store";
import { useSiteLang } from "../siteLang";
import { BookingCard } from "../experience-detail/BookingCard";
import { ExperienceDetailView } from "../experience-detail/ExperienceDetailView";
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
    <ExperienceDetailView
      model={model}
      basketOn={inBasket}
      onBasket={() => toggleBasket(id)}
      booking={(
        <BookingCard
          it={it}
          onCheck={() => {
            const bits = [title, date, people ? `${people} ${it ? "partecipanti" : "participants"}` : ""].filter(Boolean);
            window.location.href = askHref(card.slug, bits.join(" · "));
          }}
          onBasket={() => toggleBasket(id)}
          basketOn={inBasket}
        >
          <label>{it ? "Data" : "Date"}<input type="date" value={date} onChange={(event) => setDate(event.target.value)} /></label>
          <label>{it ? "Partecipanti" : "Participants"}<input type="number" min={1} max={30} value={people} onChange={(event) => setPeople(Number(event.target.value))} /></label>
        </BookingCard>
      )}
    />
  );
}
