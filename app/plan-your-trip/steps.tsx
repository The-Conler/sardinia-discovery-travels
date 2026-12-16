"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { EVENTS } from "../events/events";
import {
  ACCESS, AREAS, ARRIVALS, BANDS, CATEGORIES, CHANNELS, CUISINE, DIETS, FLEX_SPAN, GROUPS, INCLUDES,
  LANGS, LEVELS, MODES, OCCASIONS, PACE, STAYS, TRANSFERS, WISHES, label, type Lng,
} from "./options";
import { needsPhysicalLevel, type PlanState } from "./submit";
import { Calendar, Chip, ChoiceCard, Counter, GroupLabel, MonthPicker, PhotoCard, Split, Summary, formatDay, formatMonths, nightsBetween } from "./configurator";
import { isStockPhoto, planStock } from "../stock/slots";

type Patch = (partial: Partial<PlanState>) => void;
type Toggle = (key: "access" | "wishes" | "diets" | "cuisine" | "bands" | "langs" | "areas" | "includes" | "events" | "specs", id: string) => void;

const blank = "—";

function money(amount: string, lang: Lng) {
  const n = Number(amount);
  if (!Number.isFinite(n)) return blank;
  const body = String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "it" ? "." : ",");
  return `€ ${body}`;
}

function joinLabels(ids: string[], items: readonly { id: string; en: string; it: string }[], lang: Lng, empty: string) {
  const names = ids.map((id) => items.find((item) => item.id === id)).filter(Boolean).map((item) => label(item!, lang));
  return names.length ? names.join(", ") : empty;
}

const KICKERS = {
  kind: { en: "Your journey", it: "Il tuo viaggio" },
  dates: { en: "Travel dates", it: "Date di viaggio" },
  travellers: { en: "Your group", it: "Il tuo gruppo" },
  arrival: { en: "Arrival & transfers", it: "Arrivo e transfer" },
  chauffeur: { en: "Chauffeur hire", it: "Noleggio con conducente" },
  stay: { en: "Accommodation", it: "Alloggio" },
  do: { en: "Your interests", it: "I tuoi interessi" },
  how: { en: "Travel preferences", it: "Preferenze di viaggio" },
  food: { en: "Food & dining", it: "Cibo e cucina" },
  budget: { en: "Final details", it: "Dettagli finali" },
} as const;

export function stepKicker(id: keyof typeof KICKERS, lang: Lng) {
  return KICKERS[id][lang];
}

function Head({ kicker, title, sub }: { kicker: string; title: string; sub: string }) {
  return (<><p className="py-kicker">{kicker}</p><h1 className="ct-title">{title}</h1><p className="ct-sub">{sub}</p></>);
}

export function DatesStep({ lang, plan, patch }: { lang: Lng; plan: PlanState; patch: Patch }) {
  const it = lang === "it";
  const single = plan.kind === "experience";
  const none = "—";
  const choose = (id: string) => {
    const next: Partial<PlanState> = { flex: id };
    if (id === "fixed") {
      next.flexWindow = "";
      if (single) { next.arrival = ""; next.departure = ""; next.nights = ""; }
      else next.preferred = "";
    } else if (id === "flex") {
      next.arrival = "";
      next.departure = "";
      next.nights = "";
      if (!plan.preferred && plan.arrival) next.preferred = plan.arrival;
    } else {
      next.preferred = "";
      next.arrival = "";
      next.departure = "";
      next.nights = "";
      next.flexWindow = "";
    }
    patch(next);
  };
  const nights = nightsBetween(plan.arrival, plan.departure);
  const duration = nights === "" ? "" : stayLength(Number(nights), it);
  const cards = [
    { id: "fixed", title: it ? "Date fisse" : "Fixed dates", text: it ? "Ho già una data precisa." : "I already have a precise date." },
    { id: "flex", title: it ? "Date flessibili" : "Flexible dates", text: it ? "Posso anticipare o posticipare." : "I can move it earlier or later." },
    { id: "idea", title: it ? "Solo un'idea" : "Just an idea", text: it ? "Sto ancora valutando il periodo." : "I'm still considering the period." },
  ];
  return (
    <Split
      main={<>
        <Head kicker={stepKicker("dates", lang)} title={it ? "Quando vuoi vivere la tua esperienza?" : "When would you like to have your experience?"} sub={it ? "Scegli una data, un periodo indicativo o lasciati ispirare." : "Choose a date, an approximate period or get inspired."} />
        <div className="py-when">
          <div className="py-cards cols-3">
            {cards.map((card) => <ChoiceCard key={card.id} icon={<DateIcon name={card.id === "idea" ? "compass" : "calendar"} />} title={card.title} text={card.text} selected={plan.flex === card.id} onClick={() => choose(card.id)} />)}
          </div>
          {plan.flex === "flex" && <div className="py-dyn">
            <GroupLabel>{it ? "Quanto puoi spostarti" : "How flexible"}</GroupLabel>
            <div className="py-cards py-flex cols-3">
              {FLEX_SPAN.map((item) => <ChoiceCard key={item.id} title={label(item, lang)} selected={plan.flexWindow === item.id} onClick={() => patch({ flexWindow: item.id })} />)}
            </div>
          </div>}
          <div className="py-when-lower">
            <div className="py-when-cal">
              {plan.flex === "idea"
                ? <MonthPicker lang={lang} value={plan.month} onChange={(month) => patch({ month })} />
                : plan.flex === "fixed" && !single
                  ? <Calendar lang={lang} mode="range" start={plan.arrival} end={plan.departure} onChange={(arrival, departure) => patch({ arrival, departure, nights: nightsBetween(arrival, departure) })} />
                  : <Calendar lang={lang} mode="single" start={plan.preferred} end="" onChange={(preferred) => patch({ preferred })} />}
              {plan.flex === "fixed" && !single && duration ? <p className="py-phone-range">{duration}</p> : null}
            </div>
            <div className="py-date-panel">
              <h2>{it ? "Seleziona le date" : "Select your dates"}</h2>
              <div className="py-date-fields">
                {plan.flex === "fixed" && !single ? <>
                  <div>
                    <span>{it ? "Da" : "From"}</span>
                    <strong>{formatDay(plan.arrival, lang) || none}</strong>
                  </div>
                  <div>
                    <span>{it ? "A" : "To"}</span>
                    <strong>{formatDay(plan.departure, lang) || none}</strong>
                  </div>
                </> : plan.flex === "idea" ? (
                  <div className="is-span">
                    <span>{it ? "Mese" : "Month"}</span>
                    <strong>{formatMonths(plan.month, lang) || none}</strong>
                  </div>
                ) : (
                  <div className="is-span">
                    <span>{it ? "Data" : "Date"}</span>
                    <strong>{formatDay(plan.preferred, lang) || none}</strong>
                  </div>
                )}
              </div>
              <p className="py-date-label">{plan.flex === "fixed" && !single ? (it ? "Durata" : "Duration") : plan.flex === "idea" ? (it ? "Periodo" : "Period") : (it ? "Data scelta" : "Chosen date")}</p>
              <p className={`py-date-pill${(plan.flex === "fixed" && !single ? duration : plan.flex === "idea" ? formatMonths(plan.month, lang) : formatDay(plan.preferred, lang)) ? " is-on" : ""}`}>
                {plan.flex === "fixed" && !single
                  ? (duration || (it ? "Scegli le date" : "Choose your dates"))
                  : plan.flex === "idea"
                    ? (formatMonths(plan.month, lang) || (it ? "Scegli un mese" : "Choose a month"))
                    : (formatDay(plan.preferred, lang) || (it ? "Scegli una data" : "Choose a date"))}
              </p>
              {plan.flex === "flex" && plan.flexWindow ? <p className="py-date-period">{label(FLEX_SPAN.find((item) => item.id === plan.flexWindow)!, lang)}</p> : null}
              <p className="py-date-note">{it ? "Useremo questo periodo per proporti un'esperienza adatta." : "We'll use this to suggest an experience that suits your preferred period."}</p>
            </div>
          </div>
        </div>
      </>}
      side={null}
    />
  );
}

function stayLength(nights: number, it: boolean) {
  if (!Number.isFinite(nights) || nights <= 0) return it ? "1 giorno" : "1 day";
  const days = nights + 1;
  const nightWord = it ? (nights === 1 ? "notte" : "notti") : (nights === 1 ? "night" : "nights");
  const dayWord = it ? (days === 1 ? "giorno" : "giorni") : (days === 1 ? "day" : "days");
  return `${nights} ${nightWord} · ${days} ${dayWord}`;
}

function DateIcon({ name }: { name: "calendar" | "compass" }) {
  const p = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "compass") return <svg {...p}><circle cx="12" cy="12" r="8.5" /><path d="m14.8 9.2-1.3 4.3-4.3 1.3 1.3-4.3z" /></svg>;
  return <svg {...p}><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M8 3.5V7M16 3.5V7M3.5 10h17" /></svg>;
}

function GroupIcon({ id }: { id: string }) {
  const p = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (id === "couple") return <svg {...p}><circle cx="9" cy="8" r="2" /><circle cx="15.5" cy="8.5" r="1.7" /><path d="M4.5 19c.5-2.6 2.2-4 4.5-4s4 1.4 4.5 4M14 15.2c1.6-.3 3 .6 3.8 2.3" /></svg>;
  if (id === "family") return <svg {...p}><circle cx="8" cy="8" r="1.8" /><circle cx="14" cy="7" r="1.5" /><circle cx="17.5" cy="10" r="1.3" /><path d="M4.2 19c.4-2.2 1.8-3.4 3.8-3.4s3.4 1.2 3.8 3.4M13 16.2c.8-1.2 2-1.8 3.2-1.8 1.4 0 2.6.8 3.2 2.2" /></svg>;
  if (id === "friends") return <svg {...p}><circle cx="7" cy="8" r="1.6" /><circle cx="12" cy="7.2" r="1.6" /><circle cx="17" cy="8" r="1.6" /><path d="M3.8 19c.4-2 1.6-3.2 3.2-3.2s2.8 1.2 3.2 3.2M10 16c.5-1.4 1.6-2.2 3-2.2s2.5.8 3 2.2" /></svg>;
  if (id === "company") return <svg {...p}><rect x="3" y="8" width="18" height="11" rx="2" /><path d="M9 8V6h6v2M8 13h8" /></svg>;
  return <svg {...p}><circle cx="12" cy="8" r="2.4" /><path d="M6.5 19v-1A4.2 4.2 0 0 1 10.7 14h2.6A4.2 4.2 0 0 1 17.5 18v1" /></svg>;
}

function WhoIcon({ name }: { name: "adult" | "child" | "older" | "access" | "family" | "pet" }) {
  const p = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "child") return <svg {...p}><circle cx="12" cy="8" r="2.2" /><path d="M7.5 19.5v-1.2A3.3 3.3 0 0 1 10.8 15h2.4a3.3 3.3 0 0 1 3.3 3.3v1.2" /></svg>;
  if (name === "older") return <svg {...p}><circle cx="12" cy="8" r="2.4" /><path d="M6.5 19.5v-1A4.5 4.5 0 0 1 11 14h2a4.5 4.5 0 0 1 4.5 4.5v1M8 19.5h8" /></svg>;
  if (name === "access") return <svg {...p}><circle cx="12" cy="5.5" r="1.7" /><circle cx="12" cy="14" r="5.2" /><path d="M12 8.8v2.2M9.2 16.2 7 19.2M14.8 16.2 17 19.2" /></svg>;
  if (name === "family") return <svg {...p}><circle cx="9" cy="8" r="2" /><circle cx="16" cy="9" r="1.6" /><path d="M4.8 19v-1A3.4 3.4 0 0 1 8.2 14.6h1.6A3.4 3.4 0 0 1 13.2 18v1M14 14.2h1.2A3.2 3.2 0 0 1 18.4 17.4V19" /></svg>;
  if (name === "pet") return <svg {...p}><circle cx="6.5" cy="9" r="1.5" /><circle cx="10" cy="6.5" r="1.5" /><circle cx="14" cy="6.5" r="1.5" /><circle cx="17.5" cy="9" r="1.5" /><path d="M8.2 14.2c.6-1.6 2-2.6 3.8-2.6s3.2 1 3.8 2.6c.5 1.3.2 3.2-1.4 4.2-1 .6-1.6.8-2.4.8s-1.4-.2-2.4-.8c-1.6-1-1.9-2.9-1.4-4.2Z" /></svg>;
  return <svg {...p}><circle cx="12" cy="8" r="2.6" /><path d="M6 19.5v-1.2A4.2 4.2 0 0 1 10.2 14h3.6A4.2 4.2 0 0 1 18 18.3v1.2" /></svg>;
}

function groupOk(id: string, adults: number, children: number, older: number) {
  const total = adults + children + older;
  if (id === "solo") return total === 1;
  if (id === "couple") return adults === 2 && children === 0 && older === 0;
  return total >= 2;
}

function suggestGroup(plan: PlanState) {
  const { adults, children, older, group } = plan;
  const total = adults + children + older;
  if (group && groupOk(group, adults, children, older) && !(children > 0 && (group === "solo" || group === "couple"))) return group;
  if (total === 1) return "solo";
  if (adults === 2 && children === 0 && older === 0) return "couple";
  if (children > 0 && total >= 2) return "family";
  return groupOk(group, adults, children, older) ? group : "";
}

export function TravellersStep({ lang, plan, patch, toggle }: { lang: Lng; plan: PlanState; patch: Patch; toggle: Toggle }) {
  const it = lang === "it";
  useLayoutEffect(() => {
    const next = suggestGroup(plan);
    if (next !== plan.group) patch({ group: next });
  }, [plan.adults, plan.children, plan.older]);
  const total = plan.adults + plan.children + plan.older;
  const setChildren = (n: number) => patch({ children: n, childAges: Array.from({ length: n }, (_, i) => plan.childAges[i] ?? "") });
  return (
    <Split
      main={<div className="py-who">
        <Head kicker={stepKicker("travellers", lang)} title={it ? "Chi viaggia con te?" : "Who's travelling with you?"} sub={it ? "Aiutaci a conoscere meglio il tuo gruppo di viaggio." : "Help us get to know your travel group."} />
        <div className="py-who-cols">
        <div className="py-who-col">
        <GroupLabel>{it ? "Numero e tipologia di viaggiatori" : "Number and type of travellers"}</GroupLabel>
        <div className="py-counts">
          <div className="py-count"><Counter icon={<WhoIcon name="adult" />} label={it ? "Adulti" : "Adults"} hint={it ? "Dai 18 anni" : "From 18 years"} value={plan.adults} min={1} max={40} onChange={(adults) => patch({ adults })} /></div>
          <div className="py-count"><Counter icon={<WhoIcon name="child" />} label={it ? "Bambini" : "Children"} hint={it ? "Da 0 a 17 anni" : "From 0 to 17 years"} value={plan.children} min={0} max={12} onChange={setChildren} /></div>
          <div className={`py-ages${plan.children > 0 ? " is-open" : ""}`}>
            <div>
              {plan.children > 0 && <>
                <p className="py-ages-label">{it ? "Età dei bambini" : "Children's ages"}</p>
                <div className="py-ages-grid">
                  {plan.childAges.slice(0, plan.children).map((age, i) => (
                    <label key={i}>{it ? `Bambino ${i + 1}` : `Child ${i + 1}`}
                      <select value={age} onChange={(e) => {
                        const childAges = plan.childAges.slice();
                        childAges[i] = e.target.value;
                        patch({ childAges });
                      }}>
                        <option value="">{it ? "Seleziona l'età" : "Select age"}</option>
                        {Array.from({ length: 18 }, (_, n) => <option key={n} value={String(n)}>{n}</option>)}
                      </select>
                    </label>
                  ))}
                </div>
              </>}
            </div>
          </div>
          <div className="py-count"><Counter icon={<WhoIcon name="older" />} label={it ? "Ospiti anziani" : "Older guests"} hint={it ? "Oltre i 65 anni" : "Over 65 years"} value={plan.older} min={0} max={20} onChange={(older) => patch({ older })} /></div>
        </div>
        </div>
        <div className="py-who-col">
        <GroupLabel>{it ? "Tipologia di gruppo" : "Group type"}</GroupLabel>
        <div className="py-cards py-pills cols-5">
          {GROUPS.map((item) => <ChoiceCard key={item.id} icon={<GroupIcon id={item.id} />} title={label(item, lang)} selected={plan.group === item.id} disabled={!groupOk(item.id, plan.adults, plan.children, plan.older)} onClick={() => patch({ group: item.id })} />)}
        </div>
        <GroupLabel>{it ? "Esigenze di viaggio" : "Travel needs"}</GroupLabel>
        <div className="py-cards py-needs">
          {ACCESS.map((item) => <ChoiceCard key={item.id} icon={<WhoIcon name={item.id === "acc_mobility" ? "access" : item.id === "acc_families" ? "family" : item.id === "acc_seniors" ? "older" : "pet"} />} title={label(item, lang)} selected={plan.access.includes(item.id)} multi onClick={() => toggle("access", item.id)} />)}
        </div>
        </div>
        </div>
      </div>}
      side={<Summary
        className="is-who"
        kicker={it ? "RIEPILOGO" : "SUMMARY"}
        title={it ? "Il tuo gruppo di viaggio." : "Your travel group."}
        hero={String(total)}
        heroLabel={it ? "Viaggiatori" : "Travellers"}
        rows={[
          { label: it ? "Adulti" : "Adults", value: String(plan.adults) },
          { label: it ? "Bambini" : "Children", value: String(plan.children) },
          { label: it ? "Ospiti anziani" : "Older guests", value: String(plan.older) },
          { label: it ? "Tipologia" : "Group type", value: plan.group ? label(GROUPS.find((item) => item.id === plan.group)!, lang) : (it ? "Non specificata" : "Not specified") },
          { label: it ? "Esigenze" : "Travel needs", value: joinLabels(plan.access, ACCESS, lang, it ? "Non specificate" : "Not specified") },
        ]}
        note={it ? "Queste informazioni ci aiutano a proporti esperienze adatte a tutti i viaggiatori." : "This helps us suggest experiences that suit every traveller."}
      />}
    />
  );
}

function ArriveIcon({ name }: { name: "plane" | "ferry" | "pin" | "bus" | "return" | "car" | "none" }) {
  const p = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "ferry") return <svg {...p}><path d="M4 15.5 6 10h12l2 5.5" /><path d="M4 18h16M7 10V7h6l3 3" /><path d="M8 18c.6 1 1.4 1 2 0s1.4-1 2 0 1.4 1 2 0 1.4-1 2 0" /></svg>;
  if (name === "pin") return <svg {...p}><path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" /><circle cx="12" cy="11" r="1.8" /></svg>;
  if (name === "bus") return <svg {...p}><rect x="4" y="5" width="16" height="11" rx="2" /><path d="M4 12h16M8 16v2M16 16v2" /><circle cx="8" cy="14" r=".8" /><circle cx="16" cy="14" r=".8" /></svg>;
  if (name === "return") return <svg {...p}><path d="M7 7h9a4 4 0 0 1 0 8H8" /><path d="M10 12 7 15l3 3M17 17H8a4 4 0 0 1 0-8h8" /><path d="m14 6 3 3-3 3" /></svg>;
  if (name === "car") return <svg {...p}><path d="M5 16V11l2-5h10l2 5v5" /><path d="M4 16h16M7 16v2M17 16v2" /><circle cx="8" cy="13.5" r=".8" /><circle cx="16" cy="13.5" r=".8" /></svg>;
  if (name === "none") return <svg {...p}><circle cx="12" cy="12" r="7" /><path d="m8 8 8 8" /></svg>;
  return <svg {...p}><path d="M3 14 12 4l9 10" /><path d="M8 13.5h8M10 13.5 12 18l2-4.5" /></svg>;
}

/** Full holiday and weekend only. Remove this component and the "arrival" id to drop the step. */
const ARRIVAL_CODE: Record<string, string> = { sv_olb: "OLB", sv_aho: "AHO", sv_cag: "CAG" };

export function ArrivalStep({ lang, plan, patch }: { lang: Lng; plan: PlanState; patch: Patch }) {
  const it = lang === "it";
  return (
    <Split
      main={<div className="py-arrive">
        <Head kicker={stepKicker("arrival", lang)} title={it ? "Arrivo" : "Arrival"} sub={it ? "Dove arrivi, e se ti serve un transfer." : "Where you land, and whether you need a transfer."} />
        <div className="py-arrive-cols">
          <div className="py-arrive-col">
            <GroupLabel>{it ? "Punto di arrivo" : "Arrival point"}</GroupLabel>
            <div className="py-cards py-arrive-points">
              {ARRIVALS.map((item) => <ChoiceCard key={item.id} code={ARRIVAL_CODE[item.id]} icon={<ArriveIcon name={item.id === "sv_ports" ? "ferry" : item.id === "here" ? "pin" : "plane"} />} title={label(item, lang)} selected={plan.arrivalPoint === item.id} onClick={() => patch({ arrivalPoint: item.id })} />)}
            </div>
          </div>
          <div className="py-arrive-col">
            <GroupLabel>Transfer</GroupLabel>
            <div className="py-cards py-arrive-go">
              {TRANSFERS.map((item) => {
                const icon = item.id === "trasferimento_singolo" ? "bus" : item.id === "andata_ritorno" ? "return" : "car";
                const text = item.id === "trasferimento_singolo"
                  ? (it ? "Un solo trasferimento dal punto di arrivo all'alloggio." : "A single transfer from your arrival point to your accommodation.")
                  : item.id === "andata_ritorno"
                    ? (it ? "Un trasferimento all'alloggio e ritorno in aeroporto o porto." : "A transfer to your accommodation and back to the airport or port.")
                    : item.id === "noleggio_conducente"
                      ? (it ? "Un autista privato a disposizione per muoversi sull'isola." : "A private driver at your disposal for flexible travel around the island.")
                      : (it ? "Noleggia un'auto per esplorare l'isola in autonomia." : "Rent a car and explore the island at your own pace.");
                return <ChoiceCard key={item.id} icon={<ArriveIcon name={icon} />} title={label(item, lang)} text={text} selected={plan.transfer === item.id} onClick={() => patch({ transfer: item.id })} />;
              })}
            </div>
            <Summary className="is-fit" kicker={it ? "RIEPILOGO" : "SUMMARY"} title={it ? "Il tuo arrivo." : "Your arrival."} rows={[
              { label: it ? "Punto di arrivo" : "Arrival point", value: plan.arrivalPoint ? label(ARRIVALS.find((item) => item.id === plan.arrivalPoint)!, lang) : blank },
              { label: "Transfer", value: plan.transfer ? label(TRANSFERS.find((item) => item.id === plan.transfer)!, lang) : blank },
            ]} />
          </div>
        </div>
      </div>}
      side={null}
    />
  );
}

/** Airports and ferry ports from the private-transfer booking. */
const CHAUFFEUR_AIRPORTS = [
  "Olbia Costa Smeralda Airport (OLB)",
  "Alghero-Fertilia Airport (AHO)",
  "Cagliari Elmas Airport (CAG)",
  "Olbia Isola Bianca (ferry port)",
  "Golfo Aranci (ferry port)",
  "Porto Torres (ferry port)",
  "Cagliari (ferry port)",
  "Santa Teresa Gallura (ferry port)",
  "Arbatax / Tortolì (ferry port)",
];

const DRIVE = {
  en: {
    title: "Ride details",
    sub: "A private driver at your disposal for flexible travel around the island.",
    trip: "Trip",
    oneway: "One-way",
    return: "Return",
    pickupType: "Pickup type",
    airport: "Airport",
    hotel: "Hotel",
    other: "Other",
    pickupDate: "Pickup date",
    pickupTime: "Pickup time",
    returnDate: "Return date",
    returnTime: "Return time",
    airportPickup: "Airport / ferry port pickup",
    hotelPickup: "Hotel pickup",
    pickup: "Pickup location",
    dropoff: "Drop-off location",
    airportPh: "Select airport or ferry port…",
    hotelPh: "Search your hotel or resort…",
    addressPh: "Search any address in Sardinia…",
    adults: "Adults",
    children: "Children",
    extras: "Extras",
    seatInfant: "Child seat (0–1 yr)",
    seatToddler: "Child seat (3+ yr)",
    booster: "Booster seat",
    bike: "Bike box",
    summary: "Your chauffeur hire.",
  },
  it: {
    title: "Dettagli della corsa",
    sub: "Un autista privato a disposizione per muoversi sull'isola.",
    trip: "Tratta",
    oneway: "Solo andata",
    return: "Andata e ritorno",
    pickupType: "Tipo di pickup",
    airport: "Aeroporto",
    hotel: "Hotel",
    other: "Altro",
    pickupDate: "Data di pickup",
    pickupTime: "Ora di pickup",
    returnDate: "Data di ritorno",
    returnTime: "Ora di ritorno",
    airportPickup: "Pickup aeroporto / porto traghetti",
    hotelPickup: "Pickup hotel",
    pickup: "Luogo di pickup",
    dropoff: "Luogo di destinazione",
    airportPh: "Seleziona aeroporto o porto traghetti…",
    hotelPh: "Cerca il tuo hotel o resort…",
    addressPh: "Cerca un indirizzo in Sardegna…",
    adults: "Adulti",
    children: "Bambini",
    extras: "Extra",
    seatInfant: "Seggiolino (0–1 anno)",
    seatToddler: "Seggiolino (3+ anni)",
    booster: "Rialzo",
    bike: "Box per bici",
    summary: "Il tuo noleggio con conducente.",
  },
} as const;

export function ChauffeurStep({ lang, plan, patch }: { lang: Lng; plan: PlanState; patch: Patch }) {
  const copy = DRIVE[lang];
  const it = lang === "it";
  const ret = plan.chauffeurTrip === "return";
  const pickupLabel = plan.chauffeurPickup === "airport" ? copy.airportPickup : plan.chauffeurPickup === "hotel" ? copy.hotelPickup : copy.pickup;
  const pickupPh = plan.chauffeurPickup === "airport" ? copy.airportPh : plan.chauffeurPickup === "hotel" ? copy.hotelPh : copy.addressPh;
  const setPickup = (id: "airport" | "hotel" | "other") => patch({ chauffeurPickup: id, chauffeurFrom: "" });
  const extras = [
    [plan.chauffeurSeatInfant, copy.seatInfant],
    [plan.chauffeurSeatToddler, copy.seatToddler],
    [plan.chauffeurBooster, copy.booster],
    [plan.chauffeurBike, copy.bike],
  ].filter(([n]) => Number(n) > 0).map(([n, name]) => `${name} × ${n}`);
  const tripLabel = plan.chauffeurTrip === "return" ? copy.return : plan.chauffeurTrip === "oneway" ? copy.oneway : blank;
  const typeLabel = plan.chauffeurPickup === "airport" ? copy.airport : plan.chauffeurPickup === "hotel" ? copy.hotel : plan.chauffeurPickup === "other" ? copy.other : blank;
  return (
    <Split
      main={<div className="py-drive">
        <Head kicker={stepKicker("chauffeur", lang)} title={copy.title} sub={copy.sub} />
        <div className="py-drive-cols">
          <div className="py-drive-col">
            <GroupLabel>{copy.trip}</GroupLabel>
            <div className="py-cards py-drive-picks" role="radiogroup" aria-label={copy.trip}>
              <ChoiceCard icon={<ArriveIcon name="bus" />} title={copy.oneway} selected={plan.chauffeurTrip === "oneway"} onClick={() => patch({ chauffeurTrip: "oneway" })} />
              <ChoiceCard icon={<ArriveIcon name="return" />} title={copy.return} selected={plan.chauffeurTrip === "return"} onClick={() => patch({ chauffeurTrip: "return" })} />
            </div>
            <GroupLabel>{copy.pickupType}</GroupLabel>
            <div className="py-cards py-drive-picks is-3" role="radiogroup" aria-label={copy.pickupType}>
              <ChoiceCard icon={<ArriveIcon name="plane" />} title={copy.airport} selected={plan.chauffeurPickup === "airport"} onClick={() => setPickup("airport")} />
              <ChoiceCard icon={<StayIcon id="st_hotel" />} title={copy.hotel} selected={plan.chauffeurPickup === "hotel"} onClick={() => setPickup("hotel")} />
              <ChoiceCard icon={<ArriveIcon name="pin" />} title={copy.other} selected={plan.chauffeurPickup === "other"} onClick={() => setPickup("other")} />
            </div>
            <div className="py-fields">
              <label className="py-field"><span>{copy.pickupDate}</span><span className="py-field-box"><input type="date" value={plan.chauffeurDate} onChange={(e) => patch({ chauffeurDate: e.target.value })} /></span></label>
              <label className="py-field"><span>{copy.pickupTime}</span><span className="py-field-box"><input type="time" value={plan.chauffeurTime} onChange={(e) => patch({ chauffeurTime: e.target.value })} /></span></label>
              {ret && <>
                <label className="py-field"><span>{copy.returnDate}</span><span className="py-field-box"><input type="date" value={plan.chauffeurReturnDate} onChange={(e) => patch({ chauffeurReturnDate: e.target.value })} /></span></label>
                <label className="py-field"><span>{copy.returnTime}</span><span className="py-field-box"><input type="time" value={plan.chauffeurReturnTime} onChange={(e) => patch({ chauffeurReturnTime: e.target.value })} /></span></label>
              </>}
            </div>
            <label className="py-field"><span>{pickupLabel}</span><span className="py-field-box">
              {plan.chauffeurPickup === "airport" ? (
                <select value={plan.chauffeurFrom} onChange={(e) => patch({ chauffeurFrom: e.target.value })}>
                  <option value="">{copy.airportPh}</option>
                  {CHAUFFEUR_AIRPORTS.map((name) => <option key={name} value={name}>{name}</option>)}
                </select>
              ) : (
                <input value={plan.chauffeurFrom} placeholder={pickupPh} autoComplete="off" onChange={(e) => patch({ chauffeurFrom: e.target.value })} />
              )}
            </span></label>
            <label className="py-field"><span>{copy.dropoff}</span><span className="py-field-box"><input value={plan.chauffeurTo} placeholder={copy.addressPh} autoComplete="off" onChange={(e) => patch({ chauffeurTo: e.target.value })} /></span></label>
            <div className="py-drive-counts is-pair">
              <div className="py-count"><Counter label={copy.adults} value={plan.chauffeurAdults} min={1} max={30} onChange={(n) => patch({ chauffeurAdults: n })} /></div>
              <div className="py-count"><Counter label={copy.children} value={plan.chauffeurChildren} min={0} max={30} onChange={(n) => patch({ chauffeurChildren: n })} /></div>
            </div>
          </div>
          <div className="py-drive-col">
            <GroupLabel>{copy.extras}</GroupLabel>
            <div className="py-drive-counts">
              <div className="py-count"><Counter label={copy.seatInfant} value={plan.chauffeurSeatInfant} min={0} max={30} onChange={(n) => patch({ chauffeurSeatInfant: n })} /></div>
              <div className="py-count"><Counter label={copy.seatToddler} value={plan.chauffeurSeatToddler} min={0} max={30} onChange={(n) => patch({ chauffeurSeatToddler: n })} /></div>
              <div className="py-count"><Counter label={copy.booster} value={plan.chauffeurBooster} min={0} max={30} onChange={(n) => patch({ chauffeurBooster: n })} /></div>
              <div className="py-count"><Counter label={copy.bike} value={plan.chauffeurBike} min={0} max={30} onChange={(n) => patch({ chauffeurBike: n })} /></div>
            </div>
            <Summary className="is-fit" kicker={it ? "RIEPILOGO" : "SUMMARY"} title={copy.summary} rows={[
              { label: copy.trip, value: tripLabel },
              { label: copy.pickupType, value: typeLabel },
              { label: copy.pickupDate, value: plan.chauffeurDate ? formatDay(plan.chauffeurDate, lang) : blank },
              { label: copy.pickupTime, value: plan.chauffeurTime || blank },
              ...(ret ? [
                { label: copy.returnDate, value: plan.chauffeurReturnDate ? formatDay(plan.chauffeurReturnDate, lang) : blank },
                { label: copy.returnTime, value: plan.chauffeurReturnTime || blank },
              ] : []),
              { label: copy.pickup, value: plan.chauffeurFrom.trim() || blank },
              { label: copy.dropoff, value: plan.chauffeurTo.trim() || blank },
              { label: copy.adults, value: String(plan.chauffeurAdults) },
              { label: copy.children, value: String(plan.chauffeurChildren) },
              { label: copy.extras, value: extras.length ? extras.join(", ") : blank },
            ]} />
          </div>
        </div>
      </div>}
      side={null}
    />
  );
}

function StayIcon({ id }: { id: string }) {
  const p = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (id === "none") return <svg {...p}><circle cx="12" cy="12" r="7" /><path d="m8 8 8 8" /></svg>;
  if (id === "st_hotel") return <svg {...p}><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3" /></svg>;
  if (id === "st_resort") return <svg {...p}><path d="M12 13v8M12 5v8" /><path d="M4 13a8 8 0 0 1 16 0" /></svg>;
  if (id === "st_guesthouse") return <svg {...p}><path d="M4 11 12 4l8 7" /><path d="M7 10.5V20h10v-9.5" /><path d="M11 20v-4h2v4" /></svg>;
  if (id === "st_bb") return <svg {...p}><path d="M6 8h10v5a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V8Z" /><path d="M16 9h2a2 2 0 0 1 0 4h-2M8 20h8" /></svg>;
  if (id === "st_agriturismo") return <svg {...p}><path d="M12 21V11" /><path d="M12 14C9 13 7 10 7 7c3 0 5 2 5 5" /><path d="M12 12c3-1 6-1 8-4-3 1-5 3-5 6" /></svg>;
  if (id === "st_casavacanze") return <svg {...p}><path d="M3 20V10l5-4 5 4v10" /><path d="M13 20V12l4-3 4 3v8" /><path d="M6 20v-3h2v3" /></svg>;
  if (id === "hs_breakfast") return <svg {...p}><path d="M6 9h10v4a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V9Z" /><path d="M16 10h2.2a1.8 1.8 0 0 1 0 3.6H16M8 20h8" /></svg>;
  if (id === "hs_restaurant") return <svg {...p}><path d="M7 4v7a2 2 0 0 0 2 2h0a2 2 0 0 0 2-2V4M9 4v16M16 4v16M16 4c2 1.2 3 3 3 5s-1 3.2-3 4" /></svg>;
  if (id === "hs_pool") return <svg {...p}><path d="M4 16c1.5-1.2 2.5-1.2 4 0s2.5 1.2 4 0 2.5-1.2 4 0 2.5 1.2 4 0" /></svg>;
  if (id === "hs_parking") return <svg {...p}><rect x="4" y="4" width="16" height="16" rx="2" /><path d="M9 17V7h4.2a3 3 0 0 1 0 6H9" /></svg>;
  if (id === "hs_spa") return <svg {...p}><path d="M12 20c4-3 6-6 6-9a6 6 0 0 0-12 0c0 3 2 6 6 9Z" /><path d="M12 11v4" /></svg>;
  if (id === "hs_access") return <svg {...p}><circle cx="12" cy="5" r="1.6" /><circle cx="12" cy="14" r="5" /><path d="M12 9v2.2M9.2 16.4 7 19M14.8 16.4 17 19" /></svg>;
  if (id === "hs_wifi") return <svg {...p}><path d="M5 10a10 10 0 0 1 14 0M8 13a6 6 0 0 1 8 0" /><circle cx="12" cy="17" r="1" /></svg>;
  if (id === "hs_pets") return <svg {...p}><circle cx="6.5" cy="9" r="1.4" /><circle cx="10" cy="6.5" r="1.4" /><circle cx="14" cy="6.5" r="1.4" /><circle cx="17.5" cy="9" r="1.4" /><path d="M8.2 14c.6-1.5 2-2.4 3.8-2.4s3.2.9 3.8 2.4c.4 1.2.2 2.8-1.3 3.8-1 .6-1.6.8-2.5.8s-1.5-.2-2.5-.8c-1.5-1-1.7-2.6-1.3-3.8Z" /></svg>;
  if (id === "rooms") return <svg {...p}><rect x="4" y="8" width="16" height="11" rx="1.5" /><path d="M4 13h16M8 8V6h8v2" /></svg>;
  return <svg {...p}><path d="M4 11 12 4l8 7" /><path d="M7 10.5V19h10v-8.5" /></svg>;
}

/** Full holiday and weekend only. Remove this component and the "stay" id to drop the step. */
export function StayStep({ lang, plan, patch, toggle }: { lang: Lng; plan: PlanState; patch: Patch; toggle: Toggle }) {
  const it = lang === "it";
  const types = STAYS.filter((item) => item.id !== "none");
  const none = STAYS.find((item) => item.id === "none")!;
  const needsRooms = Boolean(plan.stay && plan.stay !== "none");
  const chooseStay = (id: string) => patch(id !== "none" && !plan.rooms ? { stay: id, rooms: "1" } : { stay: id });
  return (
    <Split
      main={<div className="py-stay">
        <Head kicker={stepKicker("stay", lang)} title={it ? "Alloggio" : "Stay"} sub={it ? "Che tipo di soggiorno preferisci." : "What kind of stay you prefer."} />
        <div className={`py-stay-board${needsRooms ? " has-rooms" : ""}`}>
          <div className="py-stay-head">
            <GroupLabel>{it ? "Tipo di alloggio" : "Accommodation type"}</GroupLabel>
          </div>
          <div className="py-stay-head py-stay-rooms-head">
            {needsRooms && <>
              <GroupLabel>{it ? "Camere" : "Rooms"}</GroupLabel>
              <div className="py-count">
                <Counter icon={<StayIcon id="rooms" />} label={it ? "Camere necessarie" : "Rooms needed"} value={Number(plan.rooms) || 1} min={1} max={20} onChange={(n) => patch({ rooms: String(n) })} />
              </div>
              <GroupLabel>{it ? "Preferenze di alloggio" : "Accommodation preferences"}</GroupLabel>
            </>}
          </div>
          <div className="py-cards py-stay-types" role="radiogroup" aria-label={it ? "Tipo di alloggio" : "Accommodation type"}>
            {types.map((item) => <ChoiceCard key={item.id} icon={<StayIcon id={item.id} />} title={label(item, lang)} selected={plan.stay === item.id} onClick={() => chooseStay(item.id)} />)}
            <div className="py-stay-none">
              <ChoiceCard icon={<StayIcon id="none" />} title={label(none, lang)} selected={plan.stay === "none"} onClick={() => chooseStay("none")} />
            </div>
          </div>
          <div className="py-cards py-stay-prefs" role="group" aria-label={it ? "Preferenze di alloggio" : "Accommodation preferences"}>
            {needsRooms && WISHES.map((item) => <ChoiceCard key={item.id} icon={<StayIcon id={item.id} />} title={label(item, lang)} selected={plan.wishes.includes(item.id)} multi onClick={() => toggle("wishes", item.id)} />)}
          </div>
        </div>
        {plan.stay ? <Summary className="is-fit" kicker={it ? "RIEPILOGO" : "SUMMARY"} title={it ? "Il tuo alloggio." : "Your stay."} rows={[
          { label: it ? "Tipo" : "Type", value: label(STAYS.find((item) => item.id === plan.stay)!, lang) },
          { label: it ? "Camere" : "Rooms", value: needsRooms ? (plan.rooms || "1") : blank },
          { label: it ? "Preferenze" : "Preferences", value: needsRooms ? joinLabels(plan.wishes, WISHES, lang, blank) : blank },
        ]} /> : null}
      </div>}
      side={null}
    />
  );
}

const DO_CARDS = [
  { id: "artigianato", image: "/about/gruppo-folk.webp" },
  { id: "enogastronomia", image: "/destinations/north/ns-wine.webp" },
  { id: "cultura", image: "/about/tile-culture-traditions.webp" },
  { id: "natura", image: "/off-road/area-supramonte.webp" },
  { id: "mare", image: "/experiences/boat-maddalena-1.webp" },
  { id: "benessere", image: "" },
  { id: "blue", image: "/explore/blue-zone.png" },
  { id: "guide", image: "" },
  { id: "trasporti", image: "/destinations/north/ns-transfer.webp" },
  { id: "sport", image: "/destinations/north/ns-quad.webp" },
  { id: "events", image: "/pacchetti/carnevale-mamoiada.webp" },
];

function doName(id: string, lang: Lng) {
  if (id === "blue") return lang === "it" ? "La Blue Zone" : "The Blue Zone";
  if (id === "events") return lang === "it" ? "Top Eventi" : "Top Events";
  const cat = CATEGORIES.find((item) => item.id === id);
  return cat ? label(cat, lang) : "";
}

function doOptions(id: string) {
  if (id === "events") return EVENTS.map((event) => ({ id: event.id, en: event.en.name, it: event.it.name }));
  if (id === "blue") return [];
  return CATEGORIES.find((item) => item.id === id)?.items ?? [];
}

export function DoStep({ lang, plan, patch, toggle, toggleCategory, eventsGate }: {
  lang: Lng; plan: PlanState; patch: Patch; toggle: Toggle; toggleCategory: (id: string) => void;
  eventsGate?: (open: boolean) => void;
}) {
  const it = lang === "it";
  const [eventsOpen, setEventsOpen] = useState(plan.events.length > 0);
  const [open, setOpen] = useState("");
  const personalRef = useRef<HTMLDivElement>(null);
  useEffect(() => { eventsGate?.(eventsOpen); }, [eventsGate, eventsOpen]);
  useEffect(() => {
    if (!open) return;
    const node = personalRef.current;
    const scroller = node?.closest(".ct-wizard");
    if (!node || !scroller) return;
    const top = node.getBoundingClientRect().top - scroller.getBoundingClientRect().top + scroller.scrollTop;
    scroller.scrollTo({ top: Math.max(0, top - 12) });
  }, [open]);
  const selected = (id: string) => id === "blue" ? plan.blueZone : id === "events" ? eventsOpen || plan.events.length > 0 : plan.categories.includes(id);
  const onCard = (id: string) => {
    if (selected(id)) {
      if (id === "blue") patch({ blueZone: false });
      else if (id === "events") { setEventsOpen(false); patch({ events: [] }); }
      else toggleCategory(id);
      if (open === id) setOpen("");
      return;
    }
    if (id === "blue") patch({ blueZone: true });
    else if (id === "events") setEventsOpen(true);
    else toggleCategory(id);
    if (doOptions(id).length) setOpen(id);
  };
  const countFor = (id: string) => {
    if (id === "events") return plan.events.length;
    const ids = new Set(doOptions(id).map((item) => item.id));
    return plan.specs.filter((item) => ids.has(item)).length;
  };
  const openOptions = open ? doOptions(open) : [];
  const openCount = open ? countFor(open) : 0;
  const optionOn = (id: string) => open === "events" ? plan.events.includes(id) : plan.specs.includes(id);
  const overlay = open && openOptions.length > 12 ? (
    <div className="py-do-overlay" role="dialog" aria-modal="true" aria-label={doName(open, lang)}>
      <div className="py-do-sheet">
        <div className="py-do-sheet-head">
          <div>
            <h2>{doName(open, lang)}</h2>
            <p>{it ? "Personalizza la tua esperienza." : "Personalise your experience."}</p>
          </div>
          <button type="button" className="py-do-x" onClick={() => setOpen("")}>{it ? "Chiudi" : "Close"}</button>
        </div>
        {openOptions.length > 0 && (
          <div className="py-do-opts">
            {openOptions.map((item) => (
              <ChoiceCard key={item.id} title={label(item, lang)} selected={optionOn(item.id)} multi onClick={() => toggle(open === "events" ? "events" : "specs", item.id)} />
            ))}
          </div>
        )}
        <div className="py-do-sheet-foot">
          <span>{openCount}</span>
          <button type="button" className="py-do-done" onClick={() => setOpen("")}>{it ? "Fatto" : "Done"}</button>
        </div>
      </div>
    </div>
  ) : null;
  return (
    <Split
      main={<div className="py-do">
        <Head kicker={stepKicker("do", lang)} title={it ? "Cosa vuoi fare?" : "What do you want to do?"} sub={it ? "Scopri le esperienze che ti interessano." : "Discover the experiences that interest you."} />
        <div className="py-photos">
          {DO_CARDS.map((card) => {
            const standIn = card.image ? "" : planStock(card.id) ?? "";
            return <PhotoCard key={card.id} className={card.id === "events" ? "is-span" : undefined} title={doName(card.id, lang)} image={card.image || standIn} stock={isStockPhoto(card.image || standIn)} selected={selected(card.id)} onClick={() => onCard(card.id)} />;
          })}
        </div>
        <div ref={personalRef} className={`py-do-personal${open && openOptions.length > 0 && openOptions.length <= 12 ? " is-open" : ""}`}>
          {open && openOptions.length > 0 && openOptions.length <= 12 && <>
            <GroupLabel>{doName(open, lang)}</GroupLabel>
            <p className="py-food-hint">{it ? "Scegli le esperienze che ti interessano." : "Choose the experiences that interest you."}</p>
            <div className="py-do-inline">
              {openOptions.map((item) => <ChoiceCard key={item.id} title={label(item, lang)} selected={optionOn(item.id)} multi onClick={() => toggle(open === "events" ? "events" : "specs", item.id)} />)}
            </div>
          </>}
          <GroupLabel>{it ? "Zone della Sardegna" : "Areas of Sardinia"}</GroupLabel>
          <div className="py-do-areas">
            {AREAS.filter((item) => item.id !== "none").map((item) => <ChoiceCard key={item.id} title={label(item, lang)} selected={plan.areas.includes(item.id)} multi onClick={() => toggle("areas", item.id)} />)}
          </div>
        </div>
        {overlay && typeof document !== "undefined" ? createPortal(overlay, document.body) : null}
      </div>}
      side={null}
    />
  );
}

type HowIconName = "people" | "calendar" | "bars" | "globe" | "waves";

function HowOptIcon({ id }: { id: string }) {
  const p = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (id === "privata") return <svg {...p}><circle cx="12" cy="8" r="2.4" /><path d="M6.5 19v-1.2A4 4 0 0 1 10.5 14h3A4 4 0 0 1 17.5 17.8V19" /></svg>;
  if (id === "condivisa") return <svg {...p}><circle cx="9" cy="8" r="2" /><circle cx="16" cy="9" r="1.6" /><path d="M4.5 19c.6-2.4 2.2-3.8 4.5-3.8s3.9 1.4 4.5 3.8" /></svg>;
  if (id === "entrambe") return <svg {...p}><circle cx="8" cy="9" r="2" /><circle cx="16" cy="9" r="2" /><path d="M4 19c.4-2.2 1.8-3.5 4-3.5M20 19c-.4-2.2-1.8-3.5-4-3.5" /></svg>;
  if (id === "band_morning") return <svg {...p}><circle cx="12" cy="12" r="3.2" /><path d="M12 4v2M12 18v2M4 12H6M18 12h2M6.4 6.4l1.4 1.4M16.2 16.2l1.4 1.4M17.6 6.4l-1.4 1.4M7.8 16.2 6.4 17.6" /></svg>;
  if (id === "band_afternoon") return <svg {...p}><circle cx="14" cy="10" r="3" /><path d="M4 18h16" /></svg>;
  if (id === "band_evening") return <svg {...p}><path d="M15 5.2A6.5 6.5 0 1 0 18.8 16 5.2 5.2 0 0 1 15 5.2Z" /></svg>;
  if (id === "band_full") return <svg {...p}><circle cx="12" cy="12" r="7" /><path d="M12 8v4l2.5 1.5" /></svg>;
  if (id === "diff_easy") return <svg {...p}><circle cx="12" cy="6" r="1.8" /><path d="M9 20c.3-2.4 1.2-4 3-4s2.7 1.6 3 4M8 12h8" /></svg>;
  if (id === "diff_medium") return <svg {...p}><path d="m4 18 6-9 3 4 7-9" /></svg>;
  if (id === "diff_hard") return <svg {...p}><path d="m3 19 5-7 3 3 4-6 6 10H3Z" /></svg>;
  if (id === "relaxed") return <svg {...p}><path d="M4 15c2-2 3-2 5 0s3 2 5 0 3-2 5 0" /></svg>;
  if (id === "balanced") return <svg {...p}><path d="M4 12h16M8 8l4 4 4-4M8 16l4-4 4 4" /></svg>;
  if (id === "full") return <svg {...p}><path d="M5 16 12 5l7 11M8 16h8" /></svg>;
  return <svg {...p}><circle cx="12" cy="12" r="8" /><path d="M4 12h16M12 4c2.2 2.4 2.2 13.6 0 16M12 4c-2.2 2.4-2.2 13.6 0 16" /></svg>;
}

function HowIcon({ name }: { name: HowIconName }) {
  const p = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "people") return <svg {...p}><circle cx="9" cy="8" r="2" /><circle cx="16" cy="9" r="1.6" /><path d="M4.5 19c.6-2.6 2.4-4 4.5-4s3.9 1.4 4.5 4" /></svg>;
  if (name === "calendar") return <svg {...p}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3.5V7M16 3.5V7M4 10h16" /></svg>;
  if (name === "bars") return <svg {...p}><path d="M5 19V11M10 19V7M15 19V13M20 19V5" /></svg>;
  if (name === "globe") return <svg {...p}><circle cx="12" cy="12" r="8" /><path d="M4 12h16M12 4c2.5 2.6 2.5 13.4 0 16M12 4c-2.5 2.6-2.5 13.4 0 16" /></svg>;
  return <svg {...p}><path d="M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 10c2-2 4-2 6 0s4 2 6 0 4-2 6 0" /></svg>;
}

export function HowStep({ lang, plan, patch, toggle, howIndex, onHowIndex }: { lang: Lng; plan: PlanState; patch: Patch; toggle: Toggle; howIndex: number; onHowIndex: (index: number) => void }) {
  const it = lang === "it";
  const line = (en: string, italian: string) => (it ? italian : en);
  const questions = [
    {
      id: "mode", icon: "people" as const, label: it ? "Tipo di esperienza" : "Experience type", title: it ? "Tipo di esperienza" : "Experience type",
      hint: it ? "Scegli la modalità di viaggio che preferisci." : "Choose the way of travelling you prefer.",
      done: !!plan.mode, multi: false,
      options: MODES.map((item) => ({
        id: item.id, title: label(item, lang),
        text: item.id === "privata" ? line("An experience just for you and your group.", "Un'esperienza esclusiva, solo per te e il tuo gruppo.")
          : item.id === "condivisa" ? line("Share the experience with other travellers, in small groups.", "Condividi l'esperienza con altri viaggiatori, in piccoli gruppi.")
          : line("Consider both private and shared options.", "Valuta sia opzioni private che condivise."),
      })),
      selected: plan.mode ? [plan.mode] : [],
      pick: (id: string) => patch({ mode: id }),
    },
    {
      id: "time", icon: "calendar" as const, label: it ? "Fascia oraria" : "Time of day", title: it ? "Fascia oraria" : "Time of day",
      hint: it ? "Quando preferisci uscire." : "When you prefer to be out.",
      done: plan.bands.length > 0, multi: true,
      options: BANDS.map((item) => ({
        id: item.id, title: label(item, lang),
        text: item.id === "band_morning" ? line("The first part of the day.", "La prima parte della giornata.")
          : item.id === "band_afternoon" ? line("After midday.", "Dopo mezzogiorno.")
          : item.id === "band_evening" ? line("The later part of the day.", "Verso sera.")
          : line("From morning to evening.", "Dalla mattina alla sera."),
      })),
      selected: plan.bands,
      pick: (id: string) => toggle("bands", id),
    },
    {
      id: "level", icon: "bars" as const, label: it ? "Livello fisico" : "Physical level", title: it ? "Livello fisico" : "Physical level",
      hint: it ? "Quanto sforzo vuoi." : "How much effort you want.",
      done: !!plan.level, multi: false,
      options: LEVELS.map((item) => ({
        id: item.id, title: label(item, lang),
        text: item.id === "diff_easy" ? line("Little physical effort.", "Poco sforzo fisico.")
          : item.id === "diff_medium" ? line("Some physical effort.", "Un certo sforzo fisico.")
          : line("A demanding effort.", "Uno sforzo impegnativo."),
      })),
      selected: plan.level ? [plan.level] : [],
      pick: (id: string) => patch({ level: id }),
    },
    {
      id: "langs", icon: "globe" as const, label: it ? "Lingue della guida" : "Guide languages", title: it ? "Lingue della guida" : "Guide languages",
      hint: it ? "Lingue in cui la guida può accompagnarti." : "Languages your guide can use.",
      done: plan.langs.length > 0, multi: true,
      options: LANGS.map((item) => ({ id: item.id, title: label(item, lang) })),
      selected: plan.langs,
      pick: (id: string) => toggle("langs", id),
    },
    {
      id: "pace", icon: "waves" as const, label: it ? "Ritmo di viaggio" : "Travel pace", title: it ? "Ritmo di viaggio" : "Travel pace",
      hint: it ? "Il ritmo delle giornate." : "The rhythm of the days.",
      done: !!plan.pace, multi: false,
      options: PACE.map((item) => ({
        id: item.id, title: label(item, lang),
        text: item.id === "relaxed" ? line("A quiet rhythm.", "Un ritmo tranquillo.")
          : item.id === "balanced" ? line("A middle rhythm.", "Un ritmo medio.")
          : line("A full rhythm.", "Un ritmo intenso."),
      })),
      selected: plan.pace ? [plan.pace] : [],
      pick: (id: string) => patch({ pace: id }),
    },
  ].filter((item) => item.id !== "level" || needsPhysicalLevel(plan));
  const active = Math.min(Math.max(0, howIndex), Math.max(0, questions.length - 1));
  const q = questions[active];
  return (
    <div className="py-how">
      <Head kicker={stepKicker("how", lang)} title={it ? "Come preferisci viaggiare?" : "How would you like to travel?"} sub={it ? "Raccontaci come ti piacerebbe vivere la tua esperienza in Sardegna." : "Tell us how you would like to experience Sardinia."} />
      <div className="py-how-grid">
        <div className="py-how-nav" role="tablist">
          {questions.map((item, index) => {
            const value = item.options.filter((option) => item.selected.includes(option.id)).map((option) => option.title).join(", ");
            return (
              <button key={item.id} type="button" role="tab" aria-selected={index === active} className={`py-how-row${index === active ? " is-on" : ""}`} onClick={() => onHowIndex(index)}>
                <HowIcon name={item.icon} />
                <span className="py-how-copy">
                  <strong>{item.label}</strong>
                  <small className={value ? "is-set" : ""}>{value || "\u00a0"}</small>
                </span>
                <svg className="py-how-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 6l6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
            );
          })}
        </div>
        <div className="py-how-panel" role="tabpanel">
          <p>{q.hint}</p>
          <div className={`py-cards py-how-opts${q.id === "mode" ? " is-photo" : q.options.some((option) => "text" in option && option.text) ? " is-rich" : " is-plain"}`}>
            {q.options.map((option) => q.id === "mode" ? (
              <PhotoCard key={option.id} icon={<HowOptIcon id={option.id} />} title={option.title} text={"text" in option ? option.text : undefined} image={option.id === "privata" ? "/images/stock/experiences/trekking.webp" : option.id === "condivisa" ? "/images/stock/experiences/kayak.webp" : "/locations/castelsardo.webp"} stock={false} selected={q.selected.includes(option.id)} onClick={() => { q.pick(option.id); onHowIndex(Math.min(active + 1, questions.length - 1)); }} />
            ) : (
              <ChoiceCard key={option.id} icon={<HowOptIcon id={option.id} />} title={option.title} text={"text" in option ? option.text : undefined} selected={q.selected.includes(option.id)} multi={q.multi} onClick={() => {
                q.pick(option.id);
                if (!q.multi) onHowIndex(Math.min(active + 1, questions.length - 1));
              }} />
            ))}
          </div>
        </div>
      </div>
      <div className="py-how-acc">
        {questions.map((item, index) => {
          const open = active === index;
          return (
            <section key={item.id} className={open ? "is-open" : ""}>
              <button type="button" className="py-how-acc-head" aria-expanded={open} onClick={() => onHowIndex(index)}>
                <HowIcon name={item.icon} />
                <strong>{item.label}</strong>
                <svg className="py-how-chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </button>
              {open ? <div className="py-how-acc-body">
                {item.options.map((option) => (
                  <ChoiceCard key={option.id} icon={<HowOptIcon id={option.id} />} title={option.title} text={"text" in option ? option.text : undefined} selected={item.selected.includes(option.id)} multi={item.multi} onClick={() => item.pick(option.id)} />
                ))}
              </div> : null}
            </section>
          );
        })}
      </div>
    </div>
  );
}

function FoodIcon({ id }: { id: string }) {
  const p = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (id === "search") return <svg {...p}><circle cx="11" cy="11" r="6" /><path d="m20 20-3.5-3.5" /></svg>;
  if (id === "diet_vegan") return <svg {...p}><path d="M12 21c4-4 6-8 6-12a6 6 0 0 0-12 0c0 4 2 8 6 12Z" /><path d="M12 21V9" /></svg>;
  if (id === "diet_gf") return <svg {...p}><path d="M12 3v18M8 7c2 1 4 1 8 0M7 12c2 1 5 1 10 0M8 17c2 1 4 1 8 0" /><path d="m5 5 14 14" /></svg>;
  if (id === "diet_lf") return <svg {...p}><path d="M9 3h4l1 6a4 4 0 0 1-8 0L9 3Z" /><path d="M8 14v6M16 14v6" /></svg>;
  if (id === "cu_sarda") return <svg {...p}><path d="M4 10h16v2a6 6 0 0 1-6 6h-4a6 6 0 0 1-6-6v-2Z" /><path d="M8 10V7h8v3" /></svg>;
  if (id === "cu_mare") return <svg {...p}><path d="M4 14c2-3 4-3 6 0s4 3 6 0 4-3 4 0" /><path d="M7 14c1-2 2.5-4 5-4 2 0 3 1 4 2" /></svg>;
  if (id === "cu_terra") return <svg {...p}><path d="M6 15c2-4 4-6 6-6s4 2 6 6" /><path d="M5 15h14v3H5z" /></svg>;
  if (id === "cu_pizzeria") return <svg {...p}><path d="M12 4 4 19h16L12 4Z" /><circle cx="12" cy="13" r="1" /><circle cx="10" cy="16" r=".8" /></svg>;
  if (id === "cu_gourmet") return <svg {...p}><path d="M8 4v8a3 3 0 0 0 3 3h2a3 3 0 0 0 3-3V4M8 8h8M12 15v5" /></svg>;
  if (id === "cu_veg") return <svg {...p}><path d="M6 18c4-1 6-4 7-8 2 1 4 1 5-1-3 0-6 1-8 4-1 2-2 4-4 5Z" /></svg>;
  return <svg {...p}><path d="M6 4c2 4 2 8 0 12M10 4c2 4 2 8 0 12M14 4v12" /></svg>;
}

export function FoodStep({ lang, plan, patch, toggle }: { lang: Lng; plan: PlanState; patch: Patch; toggle: Toggle }) {
  const it = lang === "it";
  const empty = it ? "Non specificate" : "Not specified";
  return (
    <Split
      main={<div className="py-food">
        <Head kicker={stepKicker("food", lang)} title={it ? "Preferenze alimentari" : "Food preferences"} sub={it ? "Raccontaci i tuoi gusti e le tue eventuali esigenze alimentari." : "Tell us your tastes and any dietary needs."} />
        <div className="py-food-cols">
          <div className="py-food-col">
            <GroupLabel>{it ? "Esigenze alimentari" : "Dietary requirements"}</GroupLabel>
            <p className="py-food-hint">{it ? "Indica eventuali esigenze alimentari." : "Select any dietary needs."}</p>
            <div className="py-cards py-food-diets">
              {DIETS.map((item) => <ChoiceCard key={item.id} icon={<FoodIcon id={item.id} />} title={label(item, lang)} selected={plan.diets.includes(item.id)} multi onClick={() => toggle("diets", item.id)} />)}
            </div>
          </div>
          <div className="py-food-col">
            <GroupLabel>{it ? "Cucina preferita" : "Preferred cuisine"}</GroupLabel>
            <p className="py-food-hint">{it ? "Cosa ti piacerebbe vivere?" : "What would you like to experience?"}</p>
            <div className="py-cards py-food-cuisine">
              {CUISINE.map((item) => <ChoiceCard key={item.id} icon={<FoodIcon id={item.id} />} title={label(item, lang)} selected={plan.cuisine.includes(item.id)} multi onClick={() => toggle("cuisine", item.id)} />)}
            </div>
          </div>
        </div>
        <div className="py-food-allergy-block">
          <GroupLabel>{it ? "Allergie alimentari" : "Food allergies"}</GroupLabel>
          <textarea className="py-notes py-food-allergy" rows={2} value={plan.allergies} placeholder={it ? "Indica eventuali allergie alimentari" : "Please specify any food allergies..."} onChange={(e) => patch({ allergies: e.target.value })} />
          <p className="py-food-hint">{it ? "Facoltativo." : "Optional."}</p>
        </div>
        <Summary className="is-band" kicker={it ? "LE TUE PREFERENZE" : "YOUR PREFERENCES"} title="" rows={[
          { label: it ? "Esigenze alimentari" : "Dietary needs", value: joinLabels(plan.diets, DIETS, lang, empty) },
          { label: it ? "Allergie" : "Allergies", value: plan.allergies.trim() || empty },
          { label: it ? "Cucina preferita" : "Preferred cuisine", value: joinLabels(plan.cuisine, CUISINE, lang, empty) },
        ]} />
      </div>}
      side={null}
    />
  );
}

const SLIDER_MIN = 250;
const SLIDER_MAX = 30000;
const SLIDER_STEP = 50;

export function BudgetStep({ lang, plan, patch, toggle }: { lang: Lng; plan: PlanState; patch: Patch; toggle: Toggle }) {
  const it = lang === "it";
  const [entry, setEntry] = useState<"slider" | "type">("slider");
  const [draft, setDraft] = useState<string | null>(null);
  useEffect(() => {
    const digits = Number(String(plan.budget).replace(/[^\d]/g, ""));
    const next = String(plan.budget).trim() && Number.isFinite(digits)
      ? String(Math.min(SLIDER_MAX, Math.max(0, Math.round(digits))))
      : "1500";
    if (next !== plan.budget || plan.budgetScope) patch({ budget: next, budgetScope: "" });
  }, []);
  const amount = Number(plan.budget);
  const shown = Number.isFinite(amount) ? amount : 1500;
  const totalLabel = it ? "Budget totale per l'intero viaggio." : "Total budget for the whole trip.";
  const useSlider = () => {
    const snapped = Math.min(SLIDER_MAX, Math.max(SLIDER_MIN, Math.round(shown / SLIDER_STEP) * SLIDER_STEP));
    setDraft(null);
    patch({ budget: String(snapped), budgetScope: "" });
    setEntry("slider");
  };
  const commitTyped = (raw: string) => {
    const digits = Number(String(raw).replace(/[^\d]/g, ""));
    const clamped = Number.isFinite(digits) ? Math.min(SLIDER_MAX, Math.max(0, Math.round(digits))) : 0;
    patch({ budget: String(clamped), budgetScope: "" });
    setDraft(null);
  };
  return (
    <Split
      main={<div className="py-budget">
        <Head kicker={stepKicker("budget", lang)} title={it ? "Budget e contatto" : "Budget and contact"} sub={it ? "Condividi le ultime informazioni per ricevere una proposta su misura." : "Share the last details to receive a tailor-made proposal."} />
        <div className="py-budget-grid">
          <div className="py-budget-stack">
            <section className="py-bcard">
              <div className="py-bhead">
                <span className="py-bicon" aria-hidden="true"><BudgetIcon id="coins" /><svg className="py-phone-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><rect x="3" y="6" width="18" height="13" rx="2" /><path d="M3 10h18" /><circle cx="16.5" cy="14.5" r="1" /></svg></span>
                <div>
                  <h2>{it ? "Il tuo budget" : "Your budget"}</h2>
                  <p>{totalLabel}</p>
                </div>
                <div className="py-seg" role="radiogroup" aria-label={it ? "Come indicare il budget" : "How to enter the budget"}>
                  <button type="button" role="radio" aria-checked={entry === "slider"} className={entry === "slider" ? "is-on" : ""} onClick={useSlider}>{it ? "Usa il cursore" : "Use slider"}</button>
                  <button type="button" role="radio" aria-checked={entry === "type"} className={entry === "type" ? "is-on" : ""} onClick={() => { setDraft(null); setEntry("type"); }}>{it ? "Scrivi un importo" : "Type an amount"}</button>
                </div>
              </div>
              {entry === "slider" ? <>
                <p className="py-budget-figure" aria-live="polite"><strong>{money(String(shown), lang)}</strong></p>
                <div className="py-slider" style={{ ["--pct" as string]: `${Math.min(100, Math.max(0, ((Math.min(SLIDER_MAX, Math.max(SLIDER_MIN, shown)) - SLIDER_MIN) / (SLIDER_MAX - SLIDER_MIN)) * 100))}%` }}>
                  <input type="range" min={SLIDER_MIN} max={SLIDER_MAX} step={SLIDER_STEP} value={Math.min(SLIDER_MAX, Math.max(SLIDER_MIN, shown))} aria-label={totalLabel} aria-valuetext={money(String(shown), lang)} onChange={(e) => { setDraft(null); patch({ budget: e.target.value, budgetScope: "" }); }} />
                  <span className="py-slider-ends"><em>€ 250</em><em>{it ? "€ 30.000" : "€ 30,000"}</em></span>
                </div>
              </> : (
                <label className="py-budget-type">
                  <span aria-hidden="true">€</span>
                  <input inputMode="numeric" min={0} max={SLIDER_MAX} aria-label={totalLabel} value={draft ?? String(shown)} onFocus={() => setDraft(String(shown))} onChange={(e) => setDraft(e.target.value.replace(/[^\d]/g, ""))} onBlur={() => commitTyped(draft ?? String(shown))} onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }} />
                </label>
              )}
            </section>
            <section className="py-bcard">
              <div className="py-bhead">
                <span className="py-bicon" aria-hidden="true"><BudgetIcon id="trip" /><svg className="py-phone-ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="3" /><path d="M12 3.2v2.2M12 18.6v2.2M3.2 12h2.2M18.6 12h2.2M5.8 5.8l1.6 1.6M16.6 16.6l1.6 1.6M18.2 5.8l-1.6 1.6M7.4 16.6l-1.6 1.6" /></svg></span>
                <div>
                  <h2>{it ? "Dettagli del viaggio" : "Trip details"}</h2>
                  <p>{it ? "Aiutaci a personalizzare la proposta." : "Help us customise the proposal."}</p>
                </div>
              </div>
              <GroupLabel>{it ? "Cosa comprende" : "What it includes"}</GroupLabel>
              <div className="py-cards py-budget-includes">
                {INCLUDES.map((item) => <ChoiceCard key={item.id} icon={<BudgetIcon id={item.id} />} title={label(item, lang)} selected={plan.includes.includes(item.id)} multi onClick={() => toggle("includes", item.id)} />)}
              </div>
              <GroupLabel>{it ? "Occasione" : "Occasion"}</GroupLabel>
              <div className="py-cards py-budget-occasions">
                {OCCASIONS.map((item) => <ChoiceCard key={item.id} title={label(item, lang)} selected={plan.occasion === item.id} onClick={() => patch({ occasion: item.id })} />)}
              </div>
              <label className="py-occasion">
                <select value={plan.occasion} aria-label={it ? "Occasione" : "Occasion"} onChange={(e) => patch({ occasion: e.target.value })}>
                  <option value="" disabled hidden></option>
                  {OCCASIONS.map((item) => <option key={item.id} value={item.id}>{label(item, lang)}</option>)}
                </select>
              </label>
              <GroupLabel>{it ? "Altre note" : "Other notes"}</GroupLabel>
              <textarea className="py-notes" rows={2} value={plan.notes} placeholder={it ? "Aggiungi altri dettagli, preferenze o richieste particolari…" : "Add any other details, preferences or special requests…"} onChange={(e) => patch({ notes: e.target.value })} />
            </section>
          </div>
          <section className="py-bcard py-bcard-contact">
            <div className="py-bhead">
              <span className="py-bicon" aria-hidden="true"><BudgetIcon id="name" /></span>
              <div>
                <h2>{it ? "I tuoi contatti" : "Your contact details"}</h2>
                <p>{it ? "Così possiamo inviarti una proposta su misura." : "So we can send you a tailor-made proposal."}</p>
              </div>
            </div>
            <div className="py-fields">
              <label className="py-field"><span>{it ? "Nome" : "Name"}</span><span className="py-field-box"><BudgetIcon id="name" /><input autoComplete="name" placeholder={it ? "Il tuo nome e cognome" : "Your full name"} value={plan.name} onChange={(e) => patch({ name: e.target.value })} /></span></label>
              <label className="py-field"><span>Email</span><span className="py-field-box"><BudgetIcon id="email" /><input type="email" autoComplete="email" placeholder={it ? "Il tuo indirizzo email" : "Your email address"} value={plan.email} onChange={(e) => patch({ email: e.target.value })} /></span></label>
              <label className="py-field"><span>{it ? "Telefono / WhatsApp" : "Phone / WhatsApp"}</span><span className="py-field-box"><BudgetIcon id="phone" /><input type="tel" autoComplete="tel" placeholder={it ? "Il tuo numero di telefono" : "Your phone number"} value={plan.phone} onChange={(e) => patch({ phone: e.target.value })} /></span></label>
              <label className="py-field"><span>{it ? "Paese" : "Country"}</span><span className="py-field-box"><BudgetIcon id="country" /><input autoComplete="country-name" placeholder={it ? "Il tuo paese" : "Your country"} value={plan.country} onChange={(e) => patch({ country: e.target.value })} /></span></label>
            </div>
            <GroupLabel>{it ? "Canale di contatto preferito" : "Preferred contact channel"}</GroupLabel>
            <div className="py-cards py-budget-channels">
              {CHANNELS.map((item) => <ChoiceCard key={item.id} icon={<BudgetIcon id={item.id} />} title={label(item, lang)} selected={plan.channel === item.id} onClick={() => patch({ channel: item.id })} />)}
            </div>
            <label className="py-check">
              <input type="checkbox" checked={plan.privacy} onChange={(e) => patch({ privacy: e.target.checked })} />
              <span>{it
                ? <>Ho letto l'<em>informativa privacy</em> e acconsento al trattamento dei miei dati personali per preparare questa richiesta di viaggio (Regolamento UE 2016/679).</>
                : <>I have read the <em>privacy notice</em> and agree to the processing of my personal data to prepare this trip request (EU Regulation 2016/679).</>}</span>
            </label>
            <Summary className="is-band" kicker={it ? "RIEPILOGO" : "SUMMARY"} title="" rows={[
              { label: totalLabel, value: money(String(shown), lang) },
              { label: it ? "Cosa comprende" : "What it includes", value: joinLabels(plan.includes, INCLUDES, lang, blank) },
              { label: it ? "Occasione" : "Occasion", value: plan.occasion ? label(OCCASIONS.find((item) => item.id === plan.occasion)!, lang) : blank },
              { label: it ? "Contatto preferito" : "Preferred contact", value: plan.channel ? label(CHANNELS.find((item) => item.id === plan.channel)!, lang) : blank },
            ]} note={it ? "Ti risponderemo con una proposta personalizzata, senza impegno." : "We'll reply with a personalised proposal, no obligation."} />
          </section>
        </div>
      </div>}
      side={null}
    />
  );
}

function BudgetIcon({ id }: { id: string }) {
  const p = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (id === "per_experience") return <svg {...p}><circle cx="12" cy="12" r="8" /><path d="m14.5 9.5-5 5M9.5 9.5h5v5" /></svg>;
  if (id === "stay") return <svg {...p}><path d="M4 11 12 4l8 7" /><path d="M7 10.5V19h10v-8.5" /></svg>;
  if (id === "experiences") return <svg {...p}><circle cx="12" cy="12" r="8" /><path d="m14.8 9.2-1.3 4.3-4.3 1.3 1.3-4.3z" /></svg>;
  if (id === "transport") return <svg {...p}><rect x="4" y="6" width="16" height="10" rx="2" /><path d="M4 11h16" /></svg>;
  if (id === "honeymoon") return <svg {...p}><path d="M12 19s-6-3.6-6-8a3.4 3.4 0 0 1 6-2 3.4 3.4 0 0 1 6 2c0 4.4-6 8-6 8Z" /></svg>;
  if (id === "birthday") return <svg {...p}><rect x="4" y="10" width="16" height="9" rx="1.5" /><path d="M4 14h16M12 10V6M12 6c.8-1.2 2-1.2 2 0" /></svg>;
  if (id === "anniversary") return <svg {...p}><path d="M8 14 12 4l4 10M7 18h10" /></svg>;
  if (id === "business") return <svg {...p}><rect x="3" y="8" width="18" height="11" rx="2" /><path d="M9 8V6h6v2" /></svg>;
  if (id === "none") return <svg {...p}><circle cx="12" cy="12" r="7" /><path d="m8 8 8 8" /></svg>;
  if (id === "email") return <svg {...p}><rect x="3.5" y="6" width="17" height="12" rx="2" /><path d="m4 7 8 6 8-6" /></svg>;
  if (id === "whatsapp") return <svg {...p}><path d="M7.2 17.6 6 20.2l2.5-1.1A7.2 7.2 0 1 0 7.2 17.6Z" /></svg>;
  if (id === "phone") return <svg {...p}><path d="M8 4h3l1 4-2 1a12 12 0 0 0 5 5l1-2 4 1v3a2 2 0 0 1-2 2A14 14 0 0 1 6 6a2 2 0 0 1 2-2Z" /></svg>;
  if (id === "trip") return <svg {...p}><rect x="6" y="3.5" width="12" height="17" rx="2" /><path d="M9 8h6M9 12h6M9 16h4" /></svg>;
  if (id === "name") return <svg {...p}><circle cx="12" cy="8" r="2.6" /><path d="M6 19v-1.2A4.2 4.2 0 0 1 10.2 14h3.6A4.2 4.2 0 0 1 18 17.8V19" /></svg>;
  if (id === "country") return <svg {...p}><path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" /><circle cx="12" cy="11" r="1.6" /></svg>;
  if (id === "coins") return <svg {...p}><ellipse cx="12" cy="7" rx="7" ry="2.4" /><path d="M5 7v4c0 1.3 3.1 2.4 7 2.4s7-1.1 7-2.4V7" /><path d="M5 11v4c0 1.3 3.1 2.4 7 2.4s7-1.1 7-2.4v-4" /></svg>;
  if (id === "gift") return <svg {...p}><rect x="4" y="10" width="16" height="9" rx="1.5" /><path d="M4 14h16M12 10v9M12 10c-2-3-5-3-5 0h5c2-3 5-3 5 0h-5" /></svg>;
  if (id === "cal") return <svg {...p}><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M8 3.5V7M16 3.5V7M3.5 10h17" /></svg>;
  if (id === "chat") return <svg {...p}><path d="M6 17.5 4 20v-4.2A7.5 7.5 0 1 1 12 19.5H6Z" /></svg>;
  return <svg {...p}><circle cx="12" cy="8" r="2.6" /><path d="M6 19v-1.2A4.2 4.2 0 0 1 10.2 14h3.6A4.2 4.2 0 0 1 18 17.8V19" /></svg>;
}

