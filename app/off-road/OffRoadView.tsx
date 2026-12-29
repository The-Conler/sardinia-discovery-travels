"use client";

// Off road page. Same layout, components and motion as the hotels page
// (app/hotels/HotelsView.tsx), adapted to 4x4 tours.
import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { HIcon } from "../hotels/icons";
import { scrollToEl } from "../hotels/ui";
import { AREAS, INCLUDED, PHOTO_CREDITS, TOUR_GROUPS, TOUR_KINDS, TOURS } from "./offRoadData";
import type { Area, TourGroup, TourKind } from "./offRoadData";
import { StockMark } from "../stock/StockLabel";
import { OffRoadRequestForm } from "./OffRoadRequestForm";
import { TourCard, useSavedTours } from "./TourCard";
import type { SearchSnapshot } from "./OffRoadRequestForm";
import { MobileOpening, OpeningStatusBar, openingMatches } from "../MobileOpening";
import { OpeningIcon } from "../openingIcons";
import { useSiteLang } from "../siteLang";
import { HeroSearchMobile } from "../HeroSearchMobile";

function Kicker({ children }: { children: ReactNode }) {
  return <p className="ht-kicker">{children}</p>;
}

export function OffRoadView() {
  const [area, setArea] = useState<Area | "">("");
  const [kind, setKind] = useState<TourKind | "">("");
  const [date, setDate] = useState("");
  const [adults, setAdults] = useState(2);
  const [children] = useState(0);
  const [applied, setApplied] = useState<{ area: Area | ""; kind: TourKind | "" }>({ area: "", kind: "" });
  const [group, setGroup] = useState<TourGroup | "">("");
  const [snapshot, setSnapshot] = useState<SearchSnapshot | null>(null);
  const { saved, toggle: toggleSaved } = useSavedTours();
  const [today, setToday] = useState("");
  const [sheetOpen, setSheetOpen] = useState(false);
  const [query, setQuery] = useState("");
  const it = useSiteLang() === "it";

  const toursRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const d = new Date();
    setToday(new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);

  const visible = useMemo(
    () => TOURS.filter((t) => (!group || t.group === group) && (!applied.area || t.area === applied.area) && (!applied.kind || t.kind === applied.kind) && openingMatches(`${t.name} ${t.nameIt ?? ""} ${t.area} ${t.group} ${t.kind} ${t.text}`, query)),
    [applied, group, query],
  );

  const runSearch = (e?: FormEvent) => {
    e?.preventDefault();
    setApplied({ area, kind });
    setSnapshot({ area, kind, date, adults, children, tour: "", at: Date.now() });
    requestAnimationFrame(() => scrollToEl(toursRef.current));
  };

  const scrollToTours = () => {
    const el = toursRef.current;
    if (!el) return;
    const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo: (target: Element, smooth: boolean, position: string) => void } | undefined } }).ScrollSmoother?.get?.();
    if (smoother) smoother.scrollTo(el, true, "top 120px");
    else el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const runDesktopSearch = () => {
    if (date && today && date < today) return false;
    setApplied({ area, kind });
    setSnapshot({ area, kind, date, adults, children, tour: "", at: Date.now() });
    requestAnimationFrame(scrollToTours);
  };

  const guestLabel = adults === 1 ? (it ? "1 ospite" : "1 guest") : (it ? `${adults} ospiti` : `${adults} guests`);
  const dateLabel = date
    ? new Date(`${date}T00:00:00`).toLocaleDateString(it ? "it-IT" : "en-GB", { day: "numeric", month: "short", year: "numeric" })
    : (it ? "Qualsiasi data" : "Any dates");
  const heroSummary = [
    applied.area || (it ? "Off road" : "Off road"),
    date ? dateLabel : (it ? "Qualsiasi data" : "Any dates"),
    guestLabel,
  ].join(" · ");

  const pickArea = (a: Area) => {
    const next = applied.area === a ? "" : a;
    setArea(next);
    setApplied((p) => ({ ...p, area: next }));
    setSnapshot({ area: next, kind, date, adults, children, tour: "", at: Date.now() });
    if (next) requestAnimationFrame(() => scrollToEl(toursRef.current));
  };

  const clearFilters = () => {
    setGroup("");
    setArea("");
    setKind("");
    setApplied({ area: "", kind: "" });
  };

  const toursTitle = group && !applied.kind && !applied.area
    ? group
    : applied.kind
    ? applied.area
      ? `${applied.kind} tours in ${applied.area}`
      : `${applied.kind} tours`
    : applied.area
      ? `Tours in ${applied.area}`
      : "Off road tours";

  return (
    <div className="ht-page or-page">
      {/* 1. Hero with the search panel */}
      <section className="ht-hero or-open" aria-label="Off road">
        <h1 id="ht-hero-title" className="sr-only">Off road</h1>
        <MobileOpening
          photo="/off-road/hero-supramonte-track.webp"
          photoAlt=""
          kicker={it ? "Esplora" : "Explore"}
          title="Off road"
          prompt={it ? "Dove vuoi guidare?" : "Where do you want to drive?"}
          searchLabel={it ? "Cerca tour off road" : "Search off road tours"}
          chipsHeading={it ? "Tipo" : "Type"}
          chips={TOUR_KINDS.map((item) => ({ id: item, label: item, icon: <OpeningIcon id={item} /> }))}
          activeChip={kind || "all"}
          onChip={(id) => {
            const next = kind === id ? "" : id as TourKind;
            setKind(next);
            setApplied((prev) => ({ ...prev, kind: next }));
          }}
          open={sheetOpen}
          onOpen={() => setSheetOpen(true)}
          onClose={() => setSheetOpen(false)}
          sheetLabel={it ? "Cerca" : "Search"}
          closeLabel={it ? "Chiudi" : "Close"}
          results={TOURS.map((tour) => ({
            id: tour.id,
            title: it && tour.nameIt ? tour.nameIt : tour.name,
            detail: [tour.area, tour.kind].filter(Boolean).join(" · "),
            href: `/off-road/${tour.id}`,
            haystack: `${tour.name} ${tour.group} ${tour.text}`,
          }))}
          resultsTarget="tours"
          query={query}
          onQuery={setQuery}
          it={it}
          status={{
            count: visible.length,
            active: Boolean(query.trim()) || Boolean(applied.area || applied.kind || group),
            onReset: () => { setQuery(""); clearFilters(); },
          }}
        >
          <form className="boat-book" aria-label="Search off road tours" onSubmit={(event) => { setSheetOpen(false); runSearch(event); }}>
            <label className="boat-book-field">
              <span>
                <small>{it ? "Località" : "Location"}</small>
                <select className="boat-book-value" value={area} onChange={(e) => setArea(e.target.value as Area | "")} aria-label="Location">
                  <option value="">{it ? "Tutte le località" : "All locations"}</option>
                  {AREAS.map((a) => <option key={a.id} value={a.id}>{a.id}</option>)}
                </select>
              </span>
            </label>
            <label className="boat-book-field">
              <span>
                <small>{it ? "Date" : "Dates"}</small>
                <input className="boat-book-value" type="date" aria-label="Dates" value={date} min={today || undefined} onChange={(e) => setDate(e.target.value)} />
              </span>
            </label>
            <label className="boat-book-field">
              <span>
                <small>{it ? "Ospiti" : "Guests"}</small>
                <select className="boat-book-value" value={String(adults)} onChange={(e) => setAdults(Number(e.target.value))} aria-label="Guests">
                  {Array.from({ length: 12 }, (_, index) => String(index + 1)).map((value) => (
                    <option key={value} value={value}>{value}</option>
                  ))}
                </select>
              </span>
            </label>
            <button className="boat-book-search" type="submit">{it ? "Cerca" : "Search"}</button>
          </form>
        </MobileOpening>
        <div className="ht-hero-media">
          <img src="/off-road/hero-supramonte-track.webp" alt="Off road track in the Supramonte, Sardinia" decoding="async" fetchPriority="high" />
          <StockMark src="/off-road/hero-supramonte-track.webp" corner="right" />
          <div className="ht-hero-shade" />
        </div>
        <form className="boat-book" aria-label="Search off road tours" onSubmit={runSearch}>
          <label className="boat-book-field">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" /><circle cx="12" cy="11" r="2.2" /></svg>
            <span>
              <small>Location</small>
              <select className="boat-book-value" value={area} onChange={(e) => setArea(e.target.value as Area | "")} aria-label="Location">
                <option value="">All locations</option>
                {AREAS.map((a) => <option key={a.id} value={a.id}>{a.id}</option>)}
              </select>
            </span>
          </label>
          <label className="boat-book-field">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10z" /><circle cx="12" cy="11" r="2.2" /></svg>
            <span>
              <small>Experience</small>
              <select className="boat-book-value" value="Off road" aria-label="Experience" onChange={() => {}}>
                <option>Off road</option>
              </select>
            </span>
          </label>
          <label className="boat-book-field">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3.5v3M16 3.5v3M4 10h16" /></svg>
            <span>
              <small>Dates</small>
              <input className="boat-book-value" type="date" aria-label="Dates" value={date} min={today || undefined} onChange={(e) => setDate(e.target.value)} />
            </span>
          </label>
          <label className="boat-book-field">
            <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="9" cy="8" r="2.4" /><circle cx="16" cy="9" r="2" /><path d="M4.8 18.5c.6-2.6 2.5-4 4.2-4s3.6 1.4 4.2 4" /><path d="M13.2 14.6c1.5-.3 3.2.5 4 2.9" /></svg>
            <span>
              <small>Guests</small>
              <select className="boat-book-value" value={String(adults)} onChange={(e) => setAdults(Number(e.target.value))} aria-label="Guests">
                {Array.from({ length: 12 }, (_, index) => String(index + 1)).map((value) => (
                  <option key={value} value={value}>{value === "1" ? "1 guest" : `${value} guests`}</option>
                ))}
              </select>
            </span>
          </label>
          <button className="boat-book-search" type="submit">Search</button>
        </form>
        <div className="or-desk-hero">
          <div className="or-desk-copy">
            <p className="or-desk-badge">Off road</p>
            <h1 className="or-desk-title">{it ? "Esplora Off road" : "Explore Off road"}</h1>
            <HeroSearchMobile
              desktopBar
              it={it}
              title={it ? "Trova esperienze" : "Find experiences"}
              summary={heroSummary}
              searchLabel={it ? "Cerca esperienze" : "Search experiences"}
              onSearch={runDesktopSearch}
              fields={[
                {
                  id: "location",
                  label: it ? "Località" : "Location",
                  valueLabel: area || (it ? "Tutte le località" : "All locations"),
                  icon: "pin",
                  value: area,
                  onChange: (value) => setArea(value as Area | ""),
                  options: [{ value: "", label: it ? "Tutte le località" : "All locations" }, ...AREAS.map((item) => ({ value: item.id, label: item.id }))],
                },
                {
                  id: "experience",
                  label: it ? "Esperienza" : "Experience",
                  valueLabel: kind || "Off road",
                  icon: "binoculars",
                  value: kind,
                  onChange: (value) => setKind(value as TourKind | ""),
                  options: [{ value: "", label: "Off road" }, ...TOUR_KINDS.map((item) => ({ value: item, label: it ? (item === "Half day" ? "Mezza giornata" : "Giornata intera") : item }))],
                },
                {
                  id: "dates",
                  label: it ? "Date" : "Dates",
                  valueLabel: date ? dateLabel : (it ? "Scegli date" : "Select dates"),
                  icon: "calendar",
                  date: { value: date, min: today || undefined, onChange: setDate },
                },
                {
                  id: "guests",
                  label: it ? "Ospiti" : "Guests",
                  valueLabel: guestLabel,
                  icon: "people",
                  stepper: { value: adults, min: 1, max: 12, display: guestLabel, onChange: setAdults },
                },
              ]}
            />
          </div>
        </div>
      </section>

      {/* Areas */}
      <section className="ht-section" id="areas" aria-labelledby="ht-areas-title">
        <div className="ht-inner">
          <div className="ht-head">
            <div>
              <Kicker>Areas</Kicker>
              <h2 id="ht-areas-title" className="ht-title">
                Where the <span className="ht-title-muted">tracks go</span>
              </h2>
            </div>
            <p className="ht-lead">Four parts of the island with mountain roads and open ground. Choose one to see the tours there.</p>
          </div>
          <div className="ht-areas" role="list">
            {AREAS.map((a) => (
              <div key={a.id} role="listitem" className="ht-area-item">
                <button
                  type="button"
                  className={`ht-area${applied.area === a.id ? " is-on" : ""}`}
                  aria-pressed={applied.area === a.id}
                  onClick={() => pickArea(a.id)}
                >
                  <img className="ht-area-img" src={a.img} alt="Sardinia travel photo" loading="lazy" decoding="async" style={a.pos ? { objectPosition: a.pos } : undefined} />
                  <StockMark src={a.img} />
                  <span className="ht-area-shade" aria-hidden="true" />
                  <span className="ht-area-body">
                    <span className="ht-area-text">
                      <span className="ht-area-label" aria-hidden="true">{a.id}</span>
                      <span className="ht-area-name">{a.id}</span>
                      <span className="ht-area-desc">{a.text}</span>
                    </span>
                    <span className="ht-area-arrow" aria-hidden="true">
                      <HIcon name="arrowRight" size={18} />
                    </span>
                  </span>
                </button>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Tours grid */}
      <OpeningStatusBar it={it} count={visible.length} active={Boolean(query.trim()) || Boolean(applied.area || applied.kind || group)} onReset={() => { setQuery(""); clearFilters(); }} />
      <section className="ht-section ht-stays or-tours" id="tours" ref={toursRef} aria-labelledby="ht-stays-title">
        <div className="ht-inner">
          <div className="ht-head ht-head--stays">
            <div>
              <h2 id="ht-stays-title" className="ht-title">{toursTitle}</h2>
              <div className="ht-filter or-groups" role="group" aria-label="Type of tour">
                {TOUR_KINDS.map((k) => (
                  <button
                    key={k}
                    type="button"
                    className={`ht-fpill${kind === k ? " is-on" : ""}`}
                    aria-pressed={kind === k}
                    onClick={() => {
                      const next = kind === k ? "" : k;
                      setKind(next);
                      if (window.matchMedia("(min-width: 768px)").matches) setApplied((prev) => ({ ...prev, kind: next }));
                    }}
                  >
                    {k}
                  </button>
                ))}
                {(["", ...TOUR_GROUPS] as (TourGroup | "")[]).map((g) => (
                  <button
                    key={g || "all"}
                    type="button"
                    className={`ht-fpill${group === g ? " is-on" : ""}`}
                    aria-pressed={group === g}
                    onClick={() => setGroup(g)}
                  >
                    {g || "All"}
                  </button>
                ))}
              </div>
            </div>
            {(applied.area || applied.kind || group) && (
              <button type="button" className="ht-clear" onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </div>
        </div>

        {visible.length ? (
          <div className="or-tour-grid" role="list" aria-label={toursTitle}>
            {visible.map((t) => (
              <TourCard key={t.id} tour={t} saved={saved.has(t.id)} onToggle={toggleSaved} />
            ))}
          </div>
        ) : (
          <div className="ht-inner">
            <div className="ht-empty">
              <p>No tours match these filters yet. Send us a request and we plan a route for you.</p>
              <div className="ht-empty-actions">
                <button type="button" className="ht-clear" onClick={clearFilters}>
                  Clear filters
                </button>
                <button type="button" className="ht-clear ht-clear--solid" onClick={() => scrollToEl(document.getElementById("request"))}>
                  Request a tour
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* What is included */}
      <section className="ht-section" id="included" aria-labelledby="or-included-title">
        <div className="ht-inner">
          <div className="ht-head">
            <div>
              <Kicker>On the tour</Kicker>
              <h2 id="or-included-title" className="ht-title">What is included</h2>
            </div>
            <p className="ht-lead">What our current 4x4 tours list. For a tailored tour we agree everything with you before you book.</p>
          </div>
          <ol className="ht-steps">
            {INCLUDED.map((s) => (
              <li className="ht-step" key={s.title}>
                <span className="ht-step-top">
                  <span className="ht-step-badge"><HIcon name={s.icon} size={26} /></span>
                </span>
                <h3 className="ht-step-title">{s.title}</h3>
                <p className="ht-step-text">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* How booking works */}
      <section className="ht-section" id="how-booking-works" aria-labelledby="ht-how-title">
        <div className="ht-inner">
          <div className="ht-head">
            <div>
              <Kicker>Booking</Kicker>
              <h2 id="ht-how-title" className="ht-title">How booking works</h2>
            </div>
          </div>
          <ol className="ht-steps">
            {[
              { icon: "car", title: "Choose a tour", text: "Pick a tour you like, or tell us the area, the date and the kind of day you want." },
              { icon: "calendarCheck", title: "We check the date", text: "We check the day with the guide and come back with the details and the price." },
              { icon: "checkCircle", title: "You confirm", text: "You choose, we book it and send you the meeting point and every detail." },
            ].map((s) => (
              <li className="ht-step" key={s.title}>
                <span className="ht-step-top">
                  <span className="ht-step-badge"><HIcon name={s.icon} size={26} /></span>
                </span>
                <h3 className="ht-step-title">{s.title}</h3>
                <p className="ht-step-text">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 6. Request form */}
      <OffRoadRequestForm snapshot={snapshot} today={today} />

      {/* Photo credits (Wikimedia Commons licences ask for attribution) */}
      <section className="or-credits" aria-label="Photo credits">
        <div className="ht-inner">
          <div className="acc or-credits-acc">
            <input className="acc-toggle" id="or-photo-credits" type="checkbox" />
            <label className="acc-q" htmlFor="or-photo-credits">Photo credits <i className="acc-icon is-plus" aria-hidden="true" /></label>
            <div className="acc-a">
              <div className="acc-in">
                <ul className="acc-body">
                  {PHOTO_CREDITS.map((c) => (
                    <li key={c.file}>
                      {c.file}: <a href={c.url} target="_blank" rel="noreferrer noopener">{c.title}</a>, {c.author}, {c.license}, via Wikimedia Commons
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
