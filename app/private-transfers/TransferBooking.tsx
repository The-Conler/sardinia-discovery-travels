"use client";

import { UiArrow, UiCheck } from "../UiGlyph";

import { useEffect, useRef, useState } from "react";
import { useSiteLang } from "../siteLang";
import { TRANSFER_COPY, type TransferChip, type TransferMode } from "./copy";
import { toggleBasket, useBasket } from "../basket/store";
import { basketCopy } from "../basket/copy";

export type Place = { label: string; lat: number; lng: number };

const PRESETS: Place[] = [
  { label: "Olbia Costa Smeralda Airport (OLB)", lat: 40.8992, lng: 9.5176 },
  { label: "Alghero Airport (AHO)", lat: 40.6321, lng: 8.2907 },
  { label: "Porto Cervo · Costa Smeralda", lat: 41.135, lng: 9.536 },
  { label: "Porto Torres (ferry port)", lat: 40.8377, lng: 8.402 },
  { label: "Olbia (town / port)", lat: 40.923, lng: 9.498 },
];

const OLBIA = PRESETS[0];
const PORTO_CERVO = PRESETS[2];

function haversineKm(a: Place, b: Place) {
  const R = 6371;
  const toRad = (d: number) => (d * Math.PI) / 180;
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const s = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(a.lat)) * Math.cos(toRad(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(s));
}

function estimateRoute(from: Place | null, to: Place | null) {
  if (!from || !to) return null;
  const km = Math.round(haversineKm(from, to) * 1.35 * 10) / 10;
  const minutes = Math.round((km / 65) * 60) + 6;
  return { km, minutes };
}

const fmtTime = (m: number) => `${Math.floor(m / 60)} h ${m % 60} m`;
const eur = (n: number) => `€${Math.round(n)}`;

const LEAFLET_VERSION = "1.9.4";
function ensureLeaflet() {
  if (typeof document === "undefined") return;
  if (!document.getElementById("leaflet-css")) {
    const css = document.createElement("link");
    css.id = "leaflet-css";
    css.rel = "stylesheet";
    css.href = `https://cdnjs.cloudflare.com/ajax/libs/leaflet/${LEAFLET_VERSION}/leaflet.css`;
    document.head.appendChild(css);
  }
  if ((window as unknown as { L?: unknown }).L || document.getElementById("leaflet-js")) return;
  const js = document.createElement("script");
  js.id = "leaflet-js";
  js.src = `https://cdnjs.cloudflare.com/ajax/libs/leaflet/${LEAFLET_VERSION}/leaflet.js`;
  js.async = true;
  document.head.appendChild(js);
}

function shortPlace(label: string) {
  return label.split("·")[0].split("(")[0].trim();
}

function FieldIcon({ kind }: { kind: "pin" | "calendar" | "clock" | "plane" }) {
  const p = { viewBox: "0 0 24 24", width: 18, height: 18, fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true };
  if (kind === "pin") return <svg {...p}><path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" /><circle cx="12" cy="10" r="3" /></svg>;
  if (kind === "calendar") return <svg {...p}><rect x="3" y="4" width="18" height="18" rx="2" /><path d="M16 2v4M8 2v4M3 10h18" /></svg>;
  if (kind === "clock") return <svg {...p}><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
  return <svg {...p}><path d="M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z" /></svg>;
}

function TransferBasketButton() {
  const lang = useSiteLang();
  const tip = basketCopy(lang);
  const basket = useBasket();
  const inBasket = basket.some((line) => line.id === "transfer:private");
  return (
    <button type="button" className={`xp-card-basket${inBasket ? " is-on" : ""}`} aria-pressed={inBasket} aria-label={inBasket ? tip.addedTip : tip.addTip} onClick={() => toggleBasket("transfer:private")}>
      {inBasket ? <UiCheck /> : "+"}
    </button>
  );
}

export function TransferBooking({ mockupHeader = false }: { mockupHeader?: boolean }) {
  const lang = useSiteLang();
  const t = TRANSFER_COPY[lang];
  const [mode, setMode] = useState<TransferMode>("single");
  const [from, setFrom] = useState<Place | null>(OLBIA);
  const [to, setTo] = useState<Place | null>(PORTO_CERVO);
  const [date, setDate] = useState("");
  const [time, setTime] = useState("12:00");
  const [adults, setAdults] = useState(2);
  const [children, setChildren] = useState(0);
  const [luggage, setLuggage] = useState(2);
  const [tripType, setTripType] = useState<"oneway" | "return">("oneway");
  const [returnDate, setReturnDate] = useState("");
  const [returnTime, setReturnTime] = useState("12:00");
  const [hours, setHours] = useState(4);
  const [itinerary, setItinerary] = useState("");
  const [stay, setStay] = useState<Place | null>(PORTO_CERVO);
  const [arrival, setArrival] = useState("");
  const [departure, setDeparture] = useState("");
  const [chips, setChips] = useState<Record<TransferChip, boolean>>({ meet: true, track: true, seat: false, return: false });
  const [contact, setContact] = useState({ name: "", email: "", phone: "", flight: "", notes: "" });
  const [notice, setNotice] = useState("");
  const [contactOpen, setContactOpen] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const [route, setRoute] = useState<{ km: number; minutes: number } | null>(null);
  const geomRef = useRef<unknown>(null);
  const mapRef = useRef<HTMLDivElement>(null);
  const mapObj = useRef<{ remove: () => void } | null>(null);
  const layersRef = useRef<unknown[]>([]);

  const routeFrom = mode === "stay" ? stay : from;
  const routeTo = mode === "stay" ? null : to;

  useEffect(() => {
    let cancelled = false;
    if (!routeFrom || !routeTo || (routeFrom.lat === routeTo.lat && routeFrom.lng === routeTo.lng)) {
      setRoute(null);
      geomRef.current = null;
      return;
    }
    fetch(`https://router.project-osrm.org/route/v1/driving/${routeFrom.lng},${routeFrom.lat};${routeTo.lng},${routeTo.lat}?overview=full&geometries=geojson`)
      .then((r) => r.json())
      .then((d) => {
        if (cancelled) return;
        const rt = d?.routes?.[0];
        if (rt) {
          geomRef.current = rt.geometry;
          setRoute({ km: Math.round(rt.distance / 100) / 10, minutes: Math.round(rt.duration / 60) });
        } else {
          geomRef.current = null;
          setRoute(estimateRoute(routeFrom, routeTo));
        }
      })
      .catch(() => {
        if (!cancelled) {
          geomRef.current = null;
          setRoute(estimateRoute(routeFrom, routeTo));
        }
      });
    return () => {
      cancelled = true;
    };
  }, [routeFrom, routeTo]);

  useEffect(() => {
    ensureLeaflet();
    let raf = 0;
    const draw = () => {
      const L = (window as unknown as { L?: any }).L;
      const cssReady = (document.getElementById("leaflet-css") as HTMLLinkElement | null)?.sheet;
      if (!L || !cssReady || !mapRef.current) {
        raf = requestAnimationFrame(draw);
        return;
      }
      if (!mapObj.current) {
        mapObj.current = L.map(mapRef.current, { zoomControl: false, attributionControl: true, scrollWheelZoom: false }).setView([40.98, 9.45], 9);
        L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Base/MapServer/tile/{z}/{y}/{x}", {
          maxZoom: 16,
          attribution: "Tiles &copy; Esri",
        }).addTo(mapObj.current);
        L.tileLayer("https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Dark_Gray_Reference/MapServer/tile/{z}/{y}/{x}", {
          maxZoom: 16,
          attribution: "",
        }).addTo(mapObj.current);
      }
      const map = mapObj.current as any;
      setTimeout(() => map.invalidateSize(), 0);
      layersRef.current.forEach((layer) => map.removeLayer(layer));
      layersRef.current = [];
      const pin = (place: Place, letter: string) => {
        const name = shortPlace(place.label).replace(/[&<>"']/g, "");
        const zoom = Number(getComputedStyle(document.documentElement).getPropertyValue("--site-zoom")) || 1;
        const unit = 1 / zoom;
        return L.marker([place.lat, place.lng], {
          icon: L.divIcon({
            className: "pt-pin",
            html: `<span class="pt-pin-letter">${letter}</span><span class="pt-pin-name">${name}</span>`,
            iconSize: [168 * unit, 28 * unit],
            iconAnchor: [14 * unit, 14 * unit],
          }),
        }).addTo(map);
      };
      if (routeFrom) layersRef.current.push(pin(routeFrom, "A"));
      if (routeTo) layersRef.current.push(pin(routeTo, "B"));
      if (routeFrom && routeTo && geomRef.current) {
        const line = L.geoJSON(geomRef.current, { style: { color: "#11b6bb", weight: 3, opacity: 0.95 } }).addTo(map);
        layersRef.current.push(line);
        map.fitBounds(line.getBounds(), { padding: [36, 36] });
      } else if (routeFrom && routeTo) {
        map.fitBounds(L.latLngBounds([routeFrom.lat, routeFrom.lng], [routeTo.lat, routeTo.lng]), { padding: [42, 42] });
      } else if (routeFrom) {
        map.setView([routeFrom.lat, routeFrom.lng], 11);
      } else {
        map.setView([40.98, 9.45], 9);
      }
    };
    draw();
    const onResize = () => {
      const map = mapObj.current as { invalidateSize?: () => void } | null;
      map?.invalidateSize?.();
    };
    window.addEventListener("resize", onResize);
    return () => {
      if (raf) cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
    };
  }, [mode, routeFrom, routeTo, route]);

  useEffect(() => {
    return () => {
      mapObj.current?.remove();
      mapObj.current = null;
    };
  }, []);

  const stayDays = arrival && departure ? Math.max(1, Math.round((Date.parse(departure) - Date.parse(arrival)) / 86400000)) : 0;
  const routeFare = route ? (tripType === "return" && mode === "single" ? 1.9 : 1) * Math.max(100, 100 + 1.3 * route.km) : null;
  const dayFare = mode === "days" ? Math.max(3, hours) * 90 : null;
  const stayFare = mode === "stay" && stayDays ? stayDays * 420 : null;
  const fare = mode === "single" ? routeFare : mode === "days" ? dayFare : stayFare;

  const routeLabel =
    mode === "single"
      ? `${from ? shortPlace(from.label) : "—"} → ${to ? shortPlace(to.label) : "—"}`
      : mode === "days"
        ? `${t.modes.find((item) => item.id === mode)?.label ?? ""}${from ? ` · ${shortPlace(from.label)}` : ""}`
        : stay
          ? shortPlace(stay.label)
          : "—";

  const routeReady =
    mode === "single"
      ? !!from && !!to && !!date && (tripType === "oneway" || !!returnDate)
      : mode === "days"
        ? !!from && !!date && hours > 0
        : !!stay && !!arrival && !!departure;

  const toggleChip = (id: TransferChip) => {
    if (id === "return") {
      const next = tripType === "oneway" ? "return" : "oneway";
      setTripType(next);
      setChips((prev) => ({ ...prev, return: next === "return" }));
      return;
    }
    setChips((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const requestQuote = () => {
    if (!routeReady) {
      setNotice(t.needRoute);
      return;
    }
    setNotice("");
    setContactOpen(true);
    window.setTimeout(() => document.getElementById("pt-contact")?.scrollIntoView({ behavior: "smooth", block: "center" }), 80);
  };

  const sendRequest = () => {
    if (!contact.name.trim() || !contact.email.trim()) {
      setNotice(t.needContact);
      return;
    }
    setNotice("");
    setSubmitted(true);
  };

  if (submitted) {
    return (
      <div className="pt-done" id="booking">
        <h2>{t.sentTitle}</h2>
        <p>{t.sentBody}</p>
        <button type="button" className="pt-cream" onClick={() => setSubmitted(false)}>
          {t.another}
        </button>
      </div>
    );
  }

  return (
    <section className="pt-plan" id="booking" aria-labelledby="pt-plan-title">
      {mockupHeader ? (
        <div className="ht-head">
          <div>
            <p className="ht-kicker">{t.planEyebrow}</p>
            <h2 id="pt-plan-title" className="ht-title">{t.planEyebrow}</h2>
          </div>
          <p className="ht-lead">{lang === "it" ? "Scegli partenza, destinazione e data, poi richiedi un preventivo fisso." : "Choose pickup, destination and date, then request a fixed quote."}</p>
        </div>
      ) : (
        <div className="pt-plan-head">
          <p className="pt-kicker">{t.planEyebrow}</p>
          <h2 id="pt-plan-title">
            {t.planTitleBefore} <em>{t.planTitleAccent}</em>
            {t.planTitleAfter}
          </h2>
        </div>
      )}

      <div className="pt-planner">
        <div className="pt-planner-form">
          <div className="pt-mode-tabs" role="tablist" aria-label={t.planEyebrow}>
            {t.modes.map((item) => (
              <button
                key={item.id}
                type="button"
                role="tab"
                aria-selected={mode === item.id}
                className={mode === item.id ? "is-on" : undefined}
                onClick={() => {
                  setMode(item.id);
                  if (item.id !== "single") {
                    setTripType("oneway");
                    setChips((prev) => ({ ...prev, return: false }));
                  }
                }}
              >
                {item.label}
              </button>
            ))}
          </div>

          {mode !== "stay" ? (
            <div className="pt-route-fields">
              <label className="pt-line">
                <span>{t.pickup}</span>
                <AddressInput placeholder={t.pickup} value={from} onSelect={setFrom} icon="pin" />
              </label>
              {mode === "single" ? (
                <label className="pt-line">
                  <span>{t.dropoff}</span>
                  <AddressInput placeholder={t.dropoff} value={to} onSelect={setTo} icon="pin" />
                </label>
              ) : (
                <label className="pt-line">
                  <span>{t.itinerary}</span>
                  <span className="pt-field">
                    <input value={itinerary} onChange={(e) => setItinerary(e.target.value)} placeholder={t.itineraryPh} />
                  </span>
                </label>
              )}
            </div>
          ) : (
            <label className="pt-line">
              <span>{t.stayArea}</span>
              <AddressInput placeholder={t.stayArea} value={stay} onSelect={setStay} icon="pin" />
            </label>
          )}

          <div className="pt-meta-fields">
            {mode === "stay" ? (
              <>
                <label className="pt-line">
                  <span>{t.arrival}</span>
                  <span className="pt-field">
                    <FieldIcon kind="calendar" />
                    <input type="date" value={arrival} onChange={(e) => setArrival(e.target.value)} />
                  </span>
                </label>
                <label className="pt-line">
                  <span>{t.departure}</span>
                  <span className="pt-field">
                    <FieldIcon kind="calendar" />
                    <input type="date" value={departure} onChange={(e) => setDeparture(e.target.value)} />
                  </span>
                </label>
              </>
            ) : (
              <>
                <label className="pt-line">
                  <span>{t.date}</span>
                  <span className="pt-field">
                    <FieldIcon kind="calendar" />
                    <input type="date" value={date} onChange={(e) => setDate(e.target.value)} />
                  </span>
                </label>
                <label className="pt-line">
                  <span>{t.time}</span>
                  <span className="pt-field">
                    <FieldIcon kind="clock" />
                    <input type="time" value={time} onChange={(e) => setTime(e.target.value)} />
                  </span>
                </label>
              </>
            )}
          </div>

          {mode === "days" ? (
            <div className="pt-line pt-hours">
              <span>{t.hours}</span>
              <Stepper label={t.hours} value={hours} min={3} onChange={setHours} hideLabel />
            </div>
          ) : null}

          {mode === "single" ? (
            <label className="pt-line">
              <span>
                {t.flight} <em>{t.optional}</em>
              </span>
              <span className="pt-field">
                <FieldIcon kind="plane" />
                <input value={contact.flight} onChange={(e) => setContact({ ...contact, flight: e.target.value })} />
              </span>
            </label>
          ) : null}

          {mode === "single" && tripType === "return" ? (
            <div className="pt-meta-fields">
              <label className="pt-line">
                <span>{t.returnDate}</span>
                <span className="pt-field">
                  <FieldIcon kind="calendar" />
                  <input type="date" value={returnDate} onChange={(e) => setReturnDate(e.target.value)} />
                </span>
              </label>
              <label className="pt-line">
                <span>{t.returnTime}</span>
                <span className="pt-field">
                  <FieldIcon kind="clock" />
                  <input type="time" value={returnTime} onChange={(e) => setReturnTime(e.target.value)} />
                </span>
              </label>
            </div>
          ) : null}

          <div className="pt-counts">
            <Stepper label={t.adults} value={adults} min={1} onChange={setAdults} />
            <Stepper label={t.children} value={children} min={0} onChange={setChildren} />
            <Stepper label={t.luggage} value={luggage} min={0} onChange={setLuggage} />
          </div>

          <div className="pt-included">
            <p>{t.included}</p>
            <ul>
              {t.chips.filter((chip) => chip.id === "meet" || chip.id === "track").map((chip) => (
                <li key={chip.id}>
                  <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M20 7 10 17l-5-5" /></svg>
                  {chip.label}
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-optional">
            <p>{t.optionalRequests}</p>
            <div className="pt-chips">
              {t.chips.map((chip) => {
                if (chip.id === "meet" || chip.id === "track") return null;
                if (chip.id === "return" && mode !== "single") return null;
                const on = chip.id === "return" ? tripType === "return" : chips[chip.id];
                return (
                  <button key={chip.id} type="button" className={on ? "is-on" : undefined} aria-pressed={on} onClick={() => toggleChip(chip.id)}>
                    {chip.label}
                  </button>
                );
              })}
            </div>
          </div>

          {notice && !contactOpen ? <p className="pt-notice">{notice}</p> : null}

          <div className={`pt-contact-reveal${contactOpen ? " is-open" : ""}`} id="pt-contact" aria-hidden={!contactOpen}>
            <div className="pt-contact-reveal-inner">
              <div className="pt-contact-panel">
                <p className="pt-contact-summary">
                  {routeLabel}
                  {fare != null ? ` · ${eur(fare)}` : ""}
                </p>
                <h3>{t.contactTitle}</h3>
                <div className="pt-contact">
                  <label className="pt-line">
                    <span>{t.name}</span>
                    <span className="pt-field">
                      <input value={contact.name} onChange={(e) => setContact({ ...contact, name: e.target.value })} autoComplete="name" />
                    </span>
                  </label>
                  <label className="pt-line">
                    <span>{t.email}</span>
                    <span className="pt-field">
                      <input type="email" value={contact.email} onChange={(e) => setContact({ ...contact, email: e.target.value })} autoComplete="email" />
                    </span>
                  </label>
                  <label className="pt-line">
                    <span>{t.phone}</span>
                    <span className="pt-field">
                      <input type="tel" value={contact.phone} onChange={(e) => setContact({ ...contact, phone: e.target.value })} autoComplete="tel" />
                    </span>
                  </label>
                  <label className="pt-line pt-line-wide">
                    <span>{t.notes}</span>
                    <span className="pt-field">
                      <input value={contact.notes} onChange={(e) => setContact({ ...contact, notes: e.target.value })} placeholder={t.notesPh} />
                    </span>
                  </label>
                </div>
                {notice && contactOpen ? <p className="pt-notice">{notice}</p> : null}
                <button type="button" className="pt-cream" onClick={sendRequest}>
                  {t.send} <UiArrow />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-map-wrap">
          <div className="pt-map-stage">
            <p className="pt-map-badge is-route">{routeLabel}</p>
            {route ? <p className="pt-map-badge is-meta">{route.km} km · ~{route.minutes} min</p> : null}
            <div className="pt-map" ref={mapRef} aria-label={mode === "stay" ? t.mapCaptionStay : t.mapCaption} />
          </div>
          <div className="pt-fare">
            <div className="pt-fare-route">
              <span>{mode === "single" ? t.route : t.service}</span>
              <strong>{routeLabel}</strong>
              <small>
                {mode === "single" && route ? `${route.km} km · ${fmtTime(route.minutes)} · ` : null}
                {t.vehicle}
              </small>
            </div>
            <div className="pt-fare-price">
              <span>{t.fare}</span>
              <strong>{fare != null ? eur(fare) : "—"}</strong>
              <em>{t.fareNote}</em>
            </div>
            <div className="pt-fare-action">
              <button type="button" className="pt-cream pt-fare-cta" onClick={requestQuote}>
                {t.quote} <UiArrow />
              </button>
              <TransferBasketButton />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function AddressInput({
  placeholder,
  value,
  onSelect,
  options,
  className,
  icon,
}: {
  placeholder: string;
  value: Place | null;
  onSelect: (p: Place | null) => void;
  options?: Place[];
  className?: string;
  icon?: "pin";
}) {
  const [q, setQ] = useState(value?.label || "");
  const [items, setItems] = useState<Place[]>([]);
  const [open, setOpen] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    setQ(value?.label || "");
  }, [value]);

  const restricted = Array.isArray(options);
  const runSearch = (text: string) => {
    setQ(text);
    onSelect(null);
    if (timer.current) clearTimeout(timer.current);
    if (restricted) {
      const needle = text.trim().toLowerCase();
      setItems(needle ? options!.filter((o) => o.label.toLowerCase().includes(needle)) : options!);
      setOpen(true);
      return;
    }
    if (text.trim().length < 3) {
      setItems(PRESETS);
      setOpen(true);
      return;
    }
    timer.current = setTimeout(async () => {
      try {
        const r = await fetch(
          `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=6&countrycodes=it&viewbox=8.0,41.4,9.95,38.8&bounded=1&q=${encodeURIComponent(text)}`,
          { headers: { "Accept-Language": "en" } },
        );
        const d = await r.json();
        setItems(
          (Array.isArray(d) ? d : []).map((x: { display_name: string; lat: string; lon: string }) => ({
            label: x.display_name.split(",").slice(0, 3).join(",").trim(),
            lat: +x.lat,
            lng: +x.lon,
          })),
        );
        setOpen(true);
      } catch {
        setItems([]);
      }
    }, 350);
  };
  const pick = (place: Place) => {
    onSelect(place);
    setQ(place.label);
    setOpen(false);
  };
  return (
    <div className={className ? `pt-ac ${className}` : "pt-ac"}>
      {icon ? <FieldIcon kind={icon} /> : null}
      <input
        value={q}
        placeholder={placeholder}
        onChange={(e) => runSearch(e.target.value)}
        onFocus={() => {
          setItems((prev) => (prev.length ? prev : restricted ? options! : PRESETS));
          setOpen(true);
        }}
        onBlur={() => setTimeout(() => setOpen(false), 160)}
      />
      {open && items.length > 0 ? (
        <ul className="pt-ac-list">
          {items.map((item, i) => (
            <li key={`${item.label}-${i}`}>
              <button type="button" onMouseDown={(e) => e.preventDefault()} onClick={() => pick(item)}>
                {item.label}
              </button>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function Stepper({
  label,
  value,
  min,
  onChange,
  hideLabel,
}: {
  label: string;
  value: number;
  min: number;
  onChange: (n: number) => void;
  hideLabel?: boolean;
}) {
  return (
    <div className="pt-stepper">
      {hideLabel ? null : <span>{label}</span>}
      <div className="pt-stepper-ctrl">
        <button type="button" onClick={() => onChange(Math.max(min, value - 1))} aria-label={`${label} −`}>
          −
        </button>
        <strong>{value}</strong>
        <button type="button" onClick={() => onChange(value + 1)} aria-label={`${label} +`}>
          +
        </button>
      </div>
    </div>
  );
}
