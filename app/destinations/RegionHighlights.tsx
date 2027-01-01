"use client";

import { useMemo, useState } from "react";
import { ExperienceBrowser, type ExperienceCard } from "./north-sardinia/ExperienceBrowser";
import { cardsForRegion, groupsFor } from "./experienceCatalog";
import { useSiteLang } from "../siteLang";
import { MobileOpening, openingMatches } from "../MobileOpening";
import { BoatSearchForm } from "../boat-tours/BoatSearchForm";

const TITLES: Record<string, { en: string; it: string }> = {
  north: { en: "North Sardinia", it: "Nord della Sardegna" },
  south: { en: "South Sardinia", it: "Sud della Sardegna" },
  east: { en: "East Sardinia", it: "Est della Sardegna" },
  west: { en: "West Sardinia", it: "Ovest della Sardegna" },
  interlands: { en: "Interior", it: "Entroterra" },
  islands: { en: "Islands", it: "Isole" },
};

const PLACE: Record<string, { en: string; it: string }> = {
  north: { en: "Gallura and the coast", it: "Gallura e la costa" },
  south: { en: "Cagliari and the south", it: "Cagliari e il sud" },
  east: { en: "Ogliastra and the gulf", it: "Ogliastra e il golfo" },
  west: { en: "Cliffs and open coast", it: "Scogliere e costa aperta" },
  interlands: { en: "Villages inland", it: "Paesi dell'entroterra" },
  islands: { en: "Island crossings", it: "Traversate tra le isole" },
};

function PinIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" />
      <circle cx="12" cy="11" r="2.2" />
    </svg>
  );
}

function SparkIcon() {
  return (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M18.4 5.6l-2.1 2.1M7.7 16.3l-2.1 2.1" />
    </svg>
  );
}

function cardHaystack(card: ExperienceCard) {
  const facts = card.body?.facts?.map((fact) => `${fact.label} ${fact.value}`).join(" ") ?? "";
  return `${card.title} ${card.category} ${card.body?.lead ?? ""} ${facts}`;
}

function guestLimit(card: ExperienceCard) {
  const value = card.body?.facts?.find((fact) => /participant|grupp|group size|persone|ospiti|guests/i.test(fact.label))?.value ?? "";
  const numbers = [...value.matchAll(/\d+/g)].map((match) => Number(match[0]));
  return numbers.length ? Math.max(...numbers) : null;
}

export function RegionHighlights({ region, titleId, photo, photoAlt }: { region: string; titleId: string; photo: string; photoAlt: string }) {
  const lang = useSiteLang();
  const it = lang === "it";
  const highlights = useMemo(() => cardsForRegion(region, lang), [region, lang]);
  const groups = useMemo(() => groupsFor(highlights), [highlights]);
  const title = TITLES[region]?.[lang] ?? region;
  const place = PLACE[region]?.[lang] ?? (lang === "it" ? "Sardegna" : "Sardinia");
  const count = highlights.length;
  const [sheetOpen, setSheetOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [port, setPort] = useState("all");
  const [month, setMonth] = useState("");
  const [guests, setGuests] = useState("2");
  const [applied, setApplied] = useState({ port: "all", guests: "2", active: false });

  const shown = useMemo(() => highlights.filter((card) => {
    if (!openingMatches(cardHaystack(card), query)) return false;
    if (!applied.active) return true;
    if (applied.port !== "all" && !openingMatches(cardHaystack(card), applied.port)) return false;
    const limit = guestLimit(card);
    const wanted = applied.guests === "12+" ? 12 : Number(applied.guests) || 1;
    if (limit != null && limit < wanted) return false;
    return true;
  }), [highlights, query, applied]);

  const heading = (
    <div className="north-discovery-heading dest-hero-copy">
      <p className="dest-hero-badge">{lang === "it" ? "Destinazione" : "Destination"}</p>
      <h1 id={titleId}>{title}</h1>
      <p>{lang === "it" ? "Trova la tua prossima esperienza sull'isola." : "Find your next island experience."}</p>
      <div className="dest-hero-meta">
        <span><PinIcon />{place}</span>
        <span className="dest-hero-rule" aria-hidden="true" />
        <span><SparkIcon />{lang === "it" ? `${count} esperienze` : `${count} experiences`}</span>
      </div>
    </div>
  );

  return (
    <>
      <MobileOpening
        photo={photo}
        photoAlt={photoAlt}
        kicker={it ? "Esplora" : "Explore"}
        title={title}
        prompt={it ? "Dove vuoi andare?" : "Where do you want to go?"}
        searchLabel={it ? `Cerca ${title}` : `Search ${title}`}
        open={sheetOpen}
        onOpen={() => setSheetOpen(true)}
        onClose={() => setSheetOpen(false)}
        sheetLabel={it ? "Cerca" : "Search"}
        closeLabel={it ? "Chiudi" : "Close"}
        results={highlights.map((card) => ({
          id: card.id || card.title,
          title: card.title,
          detail: card.category,
          haystack: cardHaystack(card),
        }))}
        resultsTarget="north-experiences"
        query={query}
        onQuery={setQuery}
        it={it}
        status={{
          count: shown.length,
          active: Boolean(query.trim()) || applied.active,
          onReset: () => {
            setQuery("");
            setPort("all");
            setMonth("");
            setGuests("2");
            setApplied({ port: "all", guests: "2", active: false });
          },
        }}
      >
        <BoatSearchForm
          it={it}
          port={port}
          destination={title}
          month={month}
          guests={guests}
          setPort={setPort}
          setDestination={() => {}}
          setMonth={setMonth}
          setGuests={setGuests}
          lockedDestination={title}
          onSubmit={() => {
            setApplied({ port, guests, active: true });
            setSheetOpen(false);
          }}
        />
      </MobileOpening>
      <ExperienceBrowser experiences={groups} highlights={shown} heading={heading} />
    </>
  );
}
