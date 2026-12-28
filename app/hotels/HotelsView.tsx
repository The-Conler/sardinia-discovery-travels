"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import type { FormEvent, ReactNode } from "react";
import { HIcon } from "./icons";
import { Stepper, scrollToEl } from "./ui";
import { AREAS, AMENITY_LABEL, STAY_TYPES, STAYS } from "./hotelsData";
import type { Area, StayType } from "./hotelsData";
import { StockMark } from "../stock/StockLabel";
import { HotelRequestForm } from "./HotelRequestForm";
import type { SearchSnapshot } from "./HotelRequestForm";
import { toggleBasket, useBasket } from "../basket/store";
import { basketCopy } from "../basket/copy";
import { useSiteLang } from "../siteLang";
import { CardExploreButton } from "../CardExplore";
import { MobileOpening, OpeningStatusBar, openingMatches } from "../MobileOpening";
import { OpeningIcon } from "../openingIcons";

const typeOne = (t: StayType) => STAY_TYPES.find((s) => s.id === t)?.one ?? t;
const where = (a: Area) => (a === "Inland" ? "inland" : `in the ${a}`);



function Kicker({ children }: { children: ReactNode }) {
  return <p className="ht-kicker">{children}</p>;
}

export function HotelsView() {
  // Search panel (draft) and the filters applied to the stay cards.
  const lang = useSiteLang();
  const basket = useBasket();
  const tip = basketCopy(lang);
  const inBasket = new Set(basket.map((line) => line.id));
  const [area, setArea] = useState<Area | "">("");
  const [type, setType] = useState<StayType | "">("");
  const [checkIn, setCheckIn] = useState("");
  const [checkOut, setCheckOut] = useState("");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [rooms, setRooms] = useState(1);
  const [applied, setApplied] = useState<{ area: Area | ""; type: StayType | "" }>({ area: "", type: "" });
  const [sheetOpen, setSheetOpen] = useState(false);
  const [query, setQuery] = useState("");
  const it = lang === "it";
  const [snapshot, setSnapshot] = useState<SearchSnapshot | null>(null);
  const [guestsOpen, setGuestsOpen] = useState(false);
  const [saved, setSaved] = useState<Set<string>>(() => new Set());
  const [today, setToday] = useState("");

  const guestsRef = useRef<HTMLDivElement>(null);
  const staysRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const d = new Date();
    setToday(new Date(d.getTime() - d.getTimezoneOffset() * 60000).toISOString().slice(0, 10));
  }, []);

  // Close the guests panel on outside click or Escape.
  useEffect(() => {
    if (!guestsOpen) return;
    const onDown = (e: MouseEvent) => {
      if (guestsRef.current && !guestsRef.current.contains(e.target as Node)) setGuestsOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setGuestsOpen(false);
    };
    document.addEventListener("mousedown", onDown);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      document.removeEventListener("keydown", onKey);
    };
  }, [guestsOpen]);

  const guestsSummary = `${adults} ${adults === 1 ? "adult" : "adults"}${children ? `, ${children} ${children === 1 ? "child" : "children"}` : ""}, ${rooms} ${rooms === 1 ? "room" : "rooms"}`;

  const visible = useMemo(
    () => STAYS.filter((s) => (!applied.area || s.area === applied.area) && (!applied.type || s.type === applied.type) && openingMatches(`${s.name} ${s.area} ${s.type} ${s.text}`, query)),
    [applied, query],
  );

  const runSearch = (e?: FormEvent) => {
    e?.preventDefault();
    setGuestsOpen(false);
    setApplied({ area, type });
    setSnapshot({ area, type, checkIn, checkOut, adults, children, rooms, at: Date.now() });
    requestAnimationFrame(() => scrollToEl(staysRef.current));
  };

  const pickArea = (a: Area) => {
    const next = applied.area === a ? "" : a;
    setArea(next);
    setApplied((p) => ({ ...p, area: next }));
    setSnapshot({ area: next, type, checkIn, checkOut, adults, children, rooms, at: Date.now() });
    if (next) requestAnimationFrame(() => scrollToEl(staysRef.current));
  };

  const clearFilters = () => {
    setArea("");
    setType("");
    setApplied({ area: "", type: "" });
  };

  const staysTitle = applied.type
    ? applied.area
      ? `${applied.type} ${where(applied.area)}`
      : applied.type
    : applied.area
      ? `Stays ${where(applied.area)}`
      : "Places to stay";

  const toggleSaved = (id: string) =>
    setSaved((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="ht-page">
      {/* 1. Hero with the search panel */}
      <section className="ht-hero" aria-labelledby="ht-hero-title">
        <MobileOpening
          photo="/hotels/hero-beach-terrace.webp"
          photoAlt=""
          kicker={it ? "Hotel e soggiorni" : "Hotels and stays"}
          title={it ? "Trova un soggiorno" : "Find a stay"}
          prompt={it ? "Dove vuoi soggiornare?" : "Where do you want to stay?"}
          searchLabel={it ? "Cerca soggiorni" : "Search stays"}
          chipsHeading={it ? "Tipo" : "Type"}
          chips={STAY_TYPES.map((item) => ({ id: item.id, label: item.id, icon: <OpeningIcon id={item.id} /> }))}
          activeChip={type || "all"}
          onChip={(id) => {
            const next = type === id ? "" : id as StayType;
            setType(next);
            setApplied((prev) => ({ ...prev, type: next }));
          }}
          open={sheetOpen}
          onOpen={() => setSheetOpen(true)}
          onClose={() => setSheetOpen(false)}
          sheetLabel={it ? "Cerca" : "Search"}
          closeLabel={it ? "Chiudi" : "Close"}
          results={STAYS.map((stay) => ({
            id: stay.id,
            title: stay.name,
            detail: `${stay.type} · ${stay.area}`,
            haystack: `${stay.text} ${stay.area} ${stay.type}`,
          }))}
          resultsTarget="stays"
          query={query}
          onQuery={setQuery}
          it={it}
          heroSearch={{
            summary: [
              area || (it ? "Qualsiasi zona" : "Any area"),
              checkIn || (it ? "Qualsiasi data" : "Any dates"),
              adults === 1 ? (it ? "1 ospite" : "1 guest") : (it ? `${adults} ospiti` : `${adults} guests`),
            ].join(" · "),
            onSearch: () => runSearch(),
            searchLabel: it ? "Cerca soggiorni" : "Search stays",
            fields: [
              { id: "location", label: it ? "Zona" : "Area", valueLabel: area || (it ? "Qualsiasi zona" : "Any area"), icon: "pin", value: area, onChange: (value) => setArea(value as Area | ""), options: [{ value: "", label: it ? "Qualsiasi zona" : "Any area" }, ...AREAS.map((item) => ({ value: item.id, label: item.id }))] },
              { id: "experience", label: it ? "Tipo" : "Type", valueLabel: type || (it ? "Tutti i soggiorni" : "All stays"), icon: "binoculars", value: type, onChange: (value) => setType(value as StayType | ""), options: [{ value: "", label: it ? "Tutti i soggiorni" : "All stays" }, ...STAY_TYPES.map((item) => ({ value: item.id, label: item.id }))] },
              { id: "checkin", label: it ? "Check-in" : "Check in", valueLabel: checkIn || (it ? "Scegli date" : "Select dates"), icon: "calendar", date: { value: checkIn, min: today || undefined, onChange: (value) => { setCheckIn(value); if (checkOut && value && checkOut <= value) setCheckOut(""); } } },
              { id: "checkout", label: it ? "Check-out" : "Check out", valueLabel: checkOut || (it ? "Scegli date" : "Select dates"), icon: "calendar", date: { value: checkOut, min: checkIn || today || undefined, onChange: setCheckOut } },
              { id: "guests", label: it ? "Ospiti" : "Guests", valueLabel: adults === 1 ? (it ? "1 ospite" : "1 guest") : (it ? `${adults} ospiti` : `${adults} guests`), icon: "people", stepper: { value: adults, min: 1, max: 12, display: adults === 1 ? (it ? "1 ospite" : "1 guest") : (it ? `${adults} ospiti` : `${adults} guests`), onChange: setAdults } },
            ],
          }}
          status={{
            count: visible.length,
            active: Boolean(query.trim()) || Boolean(applied.area || applied.type),
            onReset: () => { setQuery(""); clearFilters(); },
          }}
        >
          <form className="ht-search" role="search" aria-label="Search stays" onSubmit={(event) => { setSheetOpen(false); runSearch(event); }}>
            <div className="ht-search-fields">
              <label className="ht-sf">
                <span className="ht-sf-label">{it ? "Zona" : "Area"}</span>
                <span className="ht-sf-box">
                  <HIcon name="pin" size={20} />
                  <select value={area} onChange={(e) => setArea(e.target.value as Area | "")} aria-label="Area">
                    <option value="">{it ? "Qualsiasi zona" : "Any area"}</option>
                    {AREAS.map((a) => (
                      <option key={a.id} value={a.id}>{a.id}</option>
                    ))}
                  </select>
                </span>
              </label>
              <div className="ht-sf">
                <span className="ht-sf-label">{it ? "Check-in e check-out" : "Check in and check out"}</span>
                <span className="ht-sf-box ht-sf-dates">
                  <HIcon name="calendar" size={20} />
                  <input type="date" aria-label="Check in" value={checkIn} min={today || undefined} onChange={(e) => { setCheckIn(e.target.value); if (checkOut && e.target.value && checkOut <= e.target.value) setCheckOut(""); }} />
                  <input type="date" aria-label="Check out" value={checkOut} min={checkIn || today || undefined} onChange={(e) => setCheckOut(e.target.value)} />
                </span>
              </div>
            </div>
            <button type="submit" className="boat-book-search">{it ? "Cerca" : "Search"}</button>
          </form>
        </MobileOpening>
        <div className="ht-hero-media" aria-hidden="true">
          <img src="/hotels/hero-beach-terrace.webp" alt="Beach terrace above the sea in Sardinia" decoding="async" fetchPriority="high" />
          <StockMark src="/hotels/hero-beach-terrace.webp" corner="right" />
          <div className="ht-hero-shade" />
        </div>
        <div className="ht-hero-inner">
          <div className="ht-hero-copy">
            <Kicker>Hotels and stays</Kicker>
            <h1 id="ht-hero-title" className="ht-title ht-title--xl">
              Find a place to stay in Sardinia
            </h1>
            <p className="ht-lead ht-hero-lead">
              Hotels, villas, apartments and farm stays in every part of the island. Choose an area and your dates, and we check what is free for you.
            </p>
          </div>

          <form className="ht-search" role="search" aria-label="Search stays" onSubmit={runSearch}>
            <div className="ht-search-fields">
              <label className="ht-sf">
                <span className="ht-sf-label">Area</span>
                <span className="ht-sf-box">
                  <HIcon name="pin" size={20} />
                  <select value={area} onChange={(e) => setArea(e.target.value as Area | "")} aria-label="Area">
                    <option value="">Any area</option>
                    {AREAS.map((a) => (
                      <option key={a.id} value={a.id}>
                        {a.id}
                      </option>
                    ))}
                  </select>
                  <span className="ht-sf-chev"><HIcon name="chevronDown" size={18} /></span>
                </span>
              </label>

              <div className="ht-sf" role="group" aria-labelledby="ht-dates-label">
                <span className="ht-sf-label" id="ht-dates-label">Check in and check out</span>
                <span className="ht-sf-box ht-sf-dates">
                  <HIcon name="calendar" size={20} />
                  <input
                    type="date"
                    aria-label="Check in"
                    value={checkIn}
                    min={today || undefined}
                    onChange={(e) => {
                      setCheckIn(e.target.value);
                      if (checkOut && e.target.value && checkOut <= e.target.value) setCheckOut("");
                    }}
                  />
                  <span className="ht-sf-sep" aria-hidden="true">to</span>
                  <input type="date" aria-label="Check out" value={checkOut} min={checkIn || today || undefined} onChange={(e) => setCheckOut(e.target.value)} />
                </span>
              </div>

              <div className="ht-sf ht-sf--guests" ref={guestsRef}>
                <span className="ht-sf-label" id="ht-guests-label">Guests and rooms</span>
                <button
                  type="button"
                  className="ht-sf-box ht-sf-btn"
                  aria-haspopup="dialog"
                  aria-expanded={guestsOpen}
                  aria-labelledby="ht-guests-label ht-guests-value"
                  onClick={() => setGuestsOpen((o) => !o)}
                >
                  <HIcon name="users" size={20} />
                  <span id="ht-guests-value" className="ht-sf-value">{guestsSummary}</span>
                  <span className="ht-sf-chev"><HIcon name="chevronDown" size={18} /></span>
                </button>
                {guestsOpen && (
                  <div className="ht-guests" role="dialog" aria-label="Guests and rooms">
                    <div className="ct-steppers">
                      <Stepper label="Adults" sub="13 and older" value={adults} min={1} max={16} onChange={setAdults} />
                      <Stepper label="Children" sub="Up to 12" value={children} min={0} max={10} onChange={setChildren} />
                      <Stepper label="Rooms" value={rooms} min={1} max={8} onChange={setRooms} />
                    </div>
                    <button type="button" className="ht-guests-done" onClick={() => setGuestsOpen(false)}>
                      Done
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="ht-search-foot">
              <div className="ht-filter" role="group" aria-label="Type of stay">
                <span className="ht-filter-label" aria-hidden="true">Filter</span>
                {STAY_TYPES.map((t) => (
                  <button
                    key={t.id}
                    type="button"
                    className={`ht-fpill${type === t.id ? " is-on" : ""}`}
                    aria-pressed={type === t.id}
                    onClick={() => setType((cur) => (cur === t.id ? "" : t.id))}
                  >
                    {t.id}
                  </button>
                ))}
              </div>
              <button type="submit" className="button-02 ht-search-btn">
                <span className="inner"><HIcon name="search" size={18} /> Search</span>
                <span className="circle" aria-hidden="true"><span>→</span></span>
              </button>
            </div>
          </form>
        </div>
      </section>

      {/* 2. Areas */}
      <section className="ht-section" id="areas" aria-labelledby="ht-areas-title">
        <div className="ht-inner">
          <div className="ht-head">
            <div>
              <Kicker>Areas</Kicker>
              <h2 id="ht-areas-title" className="ht-title">
                Discover <span className="ht-title-muted">your area</span>
              </h2>
            </div>
            <p className="ht-lead">Five parts of the island, each with its own pace. Choose one to see the stays there.</p>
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
                  <img className="ht-area-img" src={a.img} alt={`${a.id} Sardinia`} loading="lazy" decoding="async" style={a.pos ? { objectPosition: a.pos } : undefined} />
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

      {/* 3. Stays grid (example content, see hotelsData.ts) */}
      <OpeningStatusBar it={it} count={visible.length} active={Boolean(query.trim()) || Boolean(applied.area || applied.type)} onReset={() => { setQuery(""); clearFilters(); }} />
      <section className="ht-section ht-stays" id="stays" ref={staysRef} aria-labelledby="ht-stays-title">
        <div className="ht-inner">
          <div className="ht-head ht-head--stays">
            <div>
              <h2 id="ht-stays-title" className="ht-title">{staysTitle}</h2>
            </div>
            {(applied.area || applied.type) && (
              <button type="button" className="ht-clear" onClick={clearFilters}>
                Clear filters
              </button>
            )}
          </div>
        </div>

        {visible.length ? (
          <div className="ht-stay-grid" role="list" aria-label={staysTitle}>
            {visible.map((s) => (
              <article className="ht-card xp-card" role="listitem" key={s.id} aria-label={s.name}>
                <div className="xp-card-photo">
                  <img className="ht-card-img" src={s.img} alt={s.name} loading="lazy" decoding="async" draggable={false} style={s.pos ? { objectPosition: s.pos } : undefined} />
                  <StockMark src={s.img} />
                </div>
                <div className="xp-card-blur" aria-hidden="true" />
                <div className="xp-card-shade" aria-hidden="true" />
                <div className="ht-card-top xp-card-top">
                  <span className="xp-card-badge">{typeOne(s.type)}</span>
                  <button
                    type="button"
                    className={`ht-heart xp-card-save${saved.has(s.id) ? " is-on" : ""}`}
                    aria-pressed={saved.has(s.id)}
                    aria-label={`Save ${s.name}`}
                    onClick={() => toggleSaved(s.id)}
                  >
                    <HIcon name="heart" size={18} />
                  </button>
                </div>
                <div className="ht-card-body xp-card-body">
                  <h3 className="ht-card-title">{s.name}</h3>
                  <p className="ht-card-text xp-card-desc">{s.text}</p>
                  <div className="xp-card-meta">
                    <span><HIcon name="pin" size={16} />{typeOne(s.type)}, {s.area}</span>
                    {s.amenities.slice(0, 2).map((a) => (
                      <span key={a}><HIcon name={a} size={16} />{AMENITY_LABEL[a]}</span>
                    ))}
                  </div>
                  <div className="xp-card-cta">
                    <CardExploreButton onClick={() => scrollToEl(document.getElementById("request"))}>
                      {lang === "it" ? "Richiedi soggiorno" : "Request stay"}
                    </CardExploreButton>
                    <button
                      type="button"
                      className={`xp-card-basket${inBasket.has(`hotel:${s.id}`) ? " is-on" : ""}`}
                      aria-pressed={inBasket.has(`hotel:${s.id}`)}
                      aria-label={inBasket.has(`hotel:${s.id}`) ? tip.addedTip : tip.addTip}
                      onClick={() => toggleBasket(`hotel:${s.id}`)}
                    >
                      {inBasket.has(`hotel:${s.id}`) ? (
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                      ) : (
                        <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                      )}
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="ht-inner">
            <div className="ht-empty">
              <p>No example stays match these filters yet. Send us a request and we look for real options for you.</p>
              <div className="ht-empty-actions">
                <button type="button" className="ht-clear" onClick={clearFilters}>
                  Clear filters
                </button>
                <button type="button" className="ht-clear ht-clear--solid" onClick={() => scrollToEl(document.getElementById("request"))}>
                  Request a stay
                </button>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* 4. How booking works */}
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
              { icon: "bed", title: "Choose a stay", text: "Pick a stay you like, or tell us the area, dates and budget you have in mind." },
              { icon: "calendarCheck", title: "We check availability", text: "We contact the places that fit and come back with real prices for your dates." },
              { icon: "checkCircle", title: "You confirm", text: "You choose the option you want, and we book it and send you every detail." },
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

      {/* 5. Request form */}
      <HotelRequestForm snapshot={snapshot} today={today} />
    </div>
  );
}
