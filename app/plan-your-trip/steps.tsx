"use client";

import { useEffect, useState } from "react";
import { EVENTS } from "../events/events";
import {
  ACCESS, AREAS, ARRIVALS, BANDS, CATEGORIES, CHANNELS, CUISINE, DIETS, FLEX_SPAN, GROUPS, INCLUDES,
  LANGS, LEVELS, MODES, OCCASIONS, PACE, STAYS, TRANSFERS, WISHES, label, type Lng,
} from "./options";
import type { PlanState } from "./submit";
import { Calendar, Chip, ChoiceCard, Counter, GroupLabel, MonthPicker, PhotoCard, Split, Summary, formatDay, formatMonths, nightsBetween } from "./configurator";
import { isStockPhoto, planStock } from "../stock/slots";

type Patch = (partial: Partial<PlanState>) => void;
type Toggle = (key: "access" | "wishes" | "diets" | "cuisine" | "bands" | "langs" | "areas" | "includes" | "events" | "specs", id: string) => void;

const blank = "—";

function money(amount: string, lang: Lng) {
  const n = Number(amount);
  if (!Number.isFinite(n)) return blank;
  if (n >= 5000) return lang === "it" ? "€ 5.000+" : "€ 5,000+";
  const body = String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, lang === "it" ? "." : ",");
  return `€ ${body}`;
}

function joinLabels(ids: string[], items: readonly { id: string; en: string; it: string }[], lang: Lng, empty: string) {
  const names = ids.map((id) => items.find((item) => item.id === id)).filter(Boolean).map((item) => label(item!, lang));
  return names.length ? names.join(", ") : empty;
}

function Head({ title, sub }: { title: string; sub: string }) {
  return (<><h1 className="ct-title">{title}</h1><p className="ct-sub">{sub}</p></>);
}

export function DatesStep({ lang, plan, patch }: { lang: Lng; plan: PlanState; patch: Patch }) {
  const it = lang === "it";
  const single = plan.kind === "experience";
  const kicker = it ? "RIEPILOGO" : "SUMMARY";
  const none = it ? "—" : "—";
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
  const duration = nights
    ? (it ? `${nights} notti · ${Number(nights) + 1} giorni` : `${nights} nights · ${Number(nights) + 1} days`)
    : "";
  const preferred = plan.preferred
    ? formatDay(plan.preferred, lang)
    : plan.arrival && plan.departure
      ? `${formatDay(plan.arrival, lang)} – ${formatDay(plan.departure, lang)}`
      : formatDay(plan.arrival, lang);
  const cards = [
    { id: "fixed", title: it ? "Date fisse" : "Fixed dates", text: it ? "Ho già una data precisa." : "I already have a precise date." },
    { id: "flex", title: it ? "Date flessibili" : "Flexible dates", text: it ? "Posso anticipare o posticipare." : "I can move it earlier or later." },
    { id: "idea", title: it ? "Solo un'idea" : "Just an idea", text: it ? "Sto ancora valutando il periodo." : "I'm still considering the period." },
  ];
  return (
    <Split
      main={<>
        <Head title={it ? "Quando vuoi vivere la tua esperienza?" : "When would you like to have your experience?"} sub={it ? "Scegli una data, un periodo indicativo o lasciati ispirare." : "Choose a date, an approximate period or get inspired."} />
        <div className="py-when">
          <div className="py-cards cols-3">
            {cards.map((card) => <ChoiceCard key={card.id} icon={<DateIcon name={card.id === "idea" ? "compass" : "calendar"} />} title={card.title} text={card.text} selected={plan.flex === card.id} onClick={() => choose(card.id)} />)}
          </div>
          <div className="py-when-lower">
            <div className="py-when-controls">
              {plan.flex === "idea" && <MonthPicker lang={lang} value={plan.month} onChange={(month) => patch({ month })} />}
              {plan.flex === "flex" && <div className="py-dyn">
                <GroupLabel>{it ? "Quanto puoi spostarti" : "How flexible"}</GroupLabel>
                <div className="py-cards py-flex cols-3">
                  {FLEX_SPAN.map((item) => <ChoiceCard key={item.id} title={label(item, lang)} selected={plan.flexWindow === item.id} onClick={() => patch({ flexWindow: item.id })} />)}
                </div>
              </div>}
            </div>
            <div className="py-when-dates">
              {plan.flex !== "idea" && (plan.flex === "fixed" && !single
                ? <Calendar lang={lang} mode="range" start={plan.arrival} end={plan.departure} onChange={(arrival, departure) => patch({ arrival, departure, nights: nightsBetween(arrival, departure) })} />
                : plan.flex !== "idea" ? <Calendar lang={lang} mode="single" start={plan.preferred} end="" onChange={(preferred) => patch({ preferred })} /> : null)}
              <Summary
                className="is-fit"
                kicker={kicker}
                title={it ? "Il periodo del tuo viaggio." : "Your travel period."}
                rows={[
                  { label: it ? "Data preferita" : "Preferred date", value: preferred || none },
                  { label: it ? "Periodo indicativo" : "Approximate period", value: formatMonths(plan.month, lang) || none },
                  { label: it ? "Flessibilità" : "Flexibility", value: [cards.find((card) => card.id === plan.flex)?.title, plan.flexWindow ? label(FLEX_SPAN.find((item) => item.id === plan.flexWindow)!, lang) : ""].filter(Boolean).join(", ") || none },
                  ...(duration ? [{ label: it ? "Durata" : "Duration", value: duration }] : []),
                ]}
                note={it ? "Utilizzeremo queste informazioni per proporti un'esperienza adatta al periodo che preferisci." : "We'll use this to suggest an experience that suits your preferred period."}
              />
            </div>
          </div>
        </div>
      </>}
      side={null}
    />
  );
}

function DateIcon({ name }: { name: "calendar" | "compass" }) {
  const p = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "compass") return <svg {...p}><circle cx="12" cy="12" r="8.5" /><path d="m14.8 9.2-1.3 4.3-4.3 1.3 1.3-4.3z" /></svg>;
  return <svg {...p}><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M8 3.5V7M16 3.5V7M3.5 10h17" /></svg>;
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
  useEffect(() => {
    const next = suggestGroup(plan);
    if (next !== plan.group) patch({ group: next });
  }, [plan.adults, plan.children, plan.older]);
  const total = plan.adults + plan.children + plan.older;
  const setChildren = (n: number) => patch({ children: n, childAges: Array.from({ length: n }, (_, i) => plan.childAges[i] ?? "") });
  return (
    <Split
      main={<div className="py-who">
        <Head title={it ? "Chi viaggia con te?" : "Who's travelling with you?"} sub={it ? "Aiutaci a conoscere meglio il tuo gruppo di viaggio." : "Help us get to know your travel group."} />
        <GroupLabel>{it ? "Numero e tipologia di viaggiatori" : "Number and type of travellers"}</GroupLabel>
        <div className="py-count">
          <Counter icon={<WhoIcon name="adult" />} label={it ? "Adulti" : "Adults"} hint={it ? "Dai 18 anni" : "From 18 years"} value={plan.adults} min={1} max={40} onChange={(adults) => patch({ adults })} />
          <Counter icon={<WhoIcon name="child" />} label={it ? "Bambini" : "Children"} hint={it ? "Da 0 a 17 anni" : "From 0 to 17 years"} value={plan.children} min={0} max={12} onChange={setChildren} />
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
          <Counter icon={<WhoIcon name="older" />} label={it ? "Ospiti anziani" : "Older guests"} hint={it ? "Oltre i 65 anni" : "Over 65 years"} value={plan.older} min={0} max={20} onChange={(older) => patch({ older })} />
        </div>
        <GroupLabel>{it ? "Tipologia di gruppo" : "Group type"}</GroupLabel>
        <div className="py-cards py-pills cols-5">
          {GROUPS.map((item) => <ChoiceCard key={item.id} title={label(item, lang)} selected={plan.group === item.id} disabled={!groupOk(item.id, plan.adults, plan.children, plan.older)} onClick={() => patch({ group: item.id })} />)}
        </div>
        <GroupLabel>{it ? "Esigenze di viaggio" : "Travel needs"}</GroupLabel>
        <div className="py-cards py-needs cols-2">
          {ACCESS.map((item) => <ChoiceCard key={item.id} icon={<WhoIcon name={item.id === "acc_mobility" ? "access" : item.id === "acc_families" ? "family" : item.id === "acc_seniors" ? "older" : "pet"} />} title={label(item, lang)} selected={plan.access.includes(item.id)} multi onClick={() => toggle("access", item.id)} />)}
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
        <Head title={it ? "Arrivo" : "Arrival"} sub={it ? "Dove arrivi, e se ti serve un transfer." : "Where you land, and whether you need a transfer."} />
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
              {TRANSFERS.map((item) => <ChoiceCard key={item.id} icon={<ArriveIcon name={item.id === "trasferimento_singolo" ? "bus" : item.id === "andata_ritorno" ? "return" : item.id === "noleggio_conducente" ? "car" : "none"} />} title={label(item, lang)} selected={plan.transfer === item.id} onClick={() => patch({ transfer: item.id })} />)}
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

function StayIcon({ id }: { id: string }) {
  const p = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (id === "none") return <svg {...p}><circle cx="12" cy="12" r="7" /><path d="m8 8 8 8" /></svg>;
  if (id === "st_hotel") return <svg {...p}><rect x="4" y="3" width="16" height="18" rx="1" /><path d="M8 7h2M14 7h2M8 11h2M14 11h2M8 15h2M14 15h2M10 21v-3h4v3" /></svg>;
  if (id === "st_resort") return <svg {...p}><path d="M12 13v8M12 5v8" /><path d="M4 13a8 8 0 0 1 16 0" /></svg>;
  if (id === "st_guesthouse") return <svg {...p}><path d="M4 11 12 4l8 7" /><path d="M7 10.5V20h10v-9.5" /><path d="M11 20v-4h2v4" /></svg>;
  if (id === "st_bb") return <svg {...p}><path d="M6 8h10v5a4 4 0 0 1-4 4H10a4 4 0 0 1-4-4V8Z" /><path d="M16 9h2a2 2 0 0 1 0 4h-2M8 20h8" /></svg>;
  if (id === "st_agriturismo") return <svg {...p}><path d="M12 21V11" /><path d="M12 14C9 13 7 10 7 7c3 0 5 2 5 5" /><path d="M12 12c3-1 6-1 8-4-3 1-5 3-5 6" /></svg>;
  if (id === "st_casavacanze") return <svg {...p}><path d="M3 20V10l5-4 5 4v10" /><path d="M13 20V12l4-3 4 3v8" /><path d="M6 20v-3h2v3" /></svg>;
  if (id === "hs_pool") return <svg {...p}><path d="M4 16c1.5-1.2 2.5-1.2 4 0s2.5 1.2 4 0 2.5-1.2 4 0 2.5 1.2 4 0" /></svg>;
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
        <Head title={it ? "Alloggio" : "Stay"} sub={it ? "Che tipo di soggiorno preferisci." : "What kind of stay you prefer."} />
        <div className="py-stay-cols">
          <div className="py-stay-col">
            <GroupLabel>{it ? "Tipo di alloggio" : "Accommodation type"}</GroupLabel>
            <div className="py-cards py-stay-types">
              {types.map((item) => <ChoiceCard key={item.id} icon={<StayIcon id={item.id} />} title={label(item, lang)} selected={plan.stay === item.id} onClick={() => chooseStay(item.id)} />)}
            </div>
            <div className="py-stay-none">
              <ChoiceCard icon={<StayIcon id="none" />} title={label(none, lang)} selected={plan.stay === "none"} onClick={() => chooseStay("none")} />
            </div>
          </div>
          <div className="py-stay-col">
            {needsRooms && <>
              <GroupLabel>{it ? "Camere" : "Rooms"}</GroupLabel>
              <div className="py-count">
                <Counter icon={<StayIcon id="rooms" />} label={it ? "Camere necessarie" : "Rooms needed"} value={Number(plan.rooms) || 1} min={1} max={20} onChange={(n) => patch({ rooms: String(n) })} />
              </div>
              <GroupLabel>{it ? "Preferenze di alloggio" : "Accommodation preferences"}</GroupLabel>
              <div className="py-cards py-stay-prefs">
                {WISHES.map((item) => <ChoiceCard key={item.id} title={label(item, lang)} selected={plan.wishes.includes(item.id)} multi onClick={() => toggle("wishes", item.id)} />)}
              </div>
            </>}
            {plan.stay ? <Summary className="is-fit" kicker={it ? "RIEPILOGO" : "SUMMARY"} title={it ? "Il tuo alloggio." : "Your stay."} rows={[
              { label: it ? "Tipo" : "Type", value: label(STAYS.find((item) => item.id === plan.stay)!, lang) },
              { label: it ? "Camere" : "Rooms", value: needsRooms ? (plan.rooms || "1") : blank },
              { label: it ? "Preferenze" : "Preferences", value: needsRooms ? joinLabels(plan.wishes, WISHES, lang, blank) : blank },
            ]} /> : null}
          </div>
        </div>
      </div>}
      side={null}
    />
  );
}

function DoIcon({ name }: { name: string }) {
  const p = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  if (name === "enogastronomia") return <svg {...p}><path d="M8 3v8a3 3 0 0 0 3 3v7M8 3h3M16 3c1.8 2 2.5 4 2.5 6.5S17.5 14 16 14v7" /></svg>;
  if (name === "cultura") return <svg {...p}><path d="M4 10h16M6 10V7l6-3 6 3v3M6 10v8M10 10v8M14 10v8M18 10v8M4 18h16" /></svg>;
  if (name === "natura") return <svg {...p}><path d="m4 18 5-8 3 4 2-3 6 7H4Z" /></svg>;
  if (name === "mare") return <svg {...p}><path d="M4 16c1.5-1.2 2.5-1.2 4 0s2.5 1.2 4 0 2.5-1.2 4 0 2.5 1.2 4 0" /><path d="M12 14V5l5 3" /></svg>;
  if (name === "benessere") return <svg {...p}><circle cx="12" cy="6" r="2" /><path d="M8 20c.4-3 1.6-5 4-5s3.6 2 4 5M8 12h8" /></svg>;
  if (name === "blue") return <svg {...p}><path d="M12 20s6-3.4 6-8a6 6 0 0 0-12 0c0 4.6 6 8 6 8Z" /></svg>;
  if (name === "guide") return <svg {...p}><circle cx="9" cy="8" r="2" /><circle cx="16" cy="9" r="1.6" /><path d="M4.5 19c.6-2.6 2.4-4 4.5-4s3.9 1.4 4.5 4" /></svg>;
  if (name === "trasporti") return <svg {...p}><path d="M5 16V11l2-5h10l2 5v5M4 16h16" /><circle cx="8" cy="16" r="1.2" /><circle cx="16" cy="16" r="1.2" /></svg>;
  if (name === "sport") return <svg {...p}><circle cx="6.5" cy="15" r="2.2" /><circle cx="17.5" cy="15" r="2.2" /><path d="M8.5 15h7l1.2-4H14l-1-2h-2" /></svg>;
  if (name === "events") return <svg {...p}><rect x="4" y="5" width="16" height="14" rx="2" /><path d="M8 3.5V7M16 3.5V7M4 10h16" /></svg>;
  return <svg {...p}><path d="M8 8h8l-1 12H9L8 8Z" /><path d="M9 8a3 3 0 0 1 6 0" /></svg>;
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

export function DoStep({ lang, plan, patch, toggle, toggleCategory }: {
  lang: Lng; plan: PlanState; patch: Patch; toggle: Toggle; toggleCategory: (id: string) => void;
}) {
  const it = lang === "it";
  const [focus, setFocus] = useState("");
  const [eventsOpen, setEventsOpen] = useState(plan.events.length > 0);
  const cat = CATEGORIES.find((item) => item.id === focus);
  const chips = cat ? cat.items : focus === "events" && (eventsOpen || plan.events.length > 0)
    ? EVENTS.map((event) => ({ id: event.id, en: event.en.name, it: event.it.name }))
    : [];
  const onCard = (id: string) => {
    const on = selected(id);
    if (focus === id && on) {
      if (id === "blue") patch({ blueZone: false });
      else if (id === "events") { setEventsOpen(false); patch({ events: [] }); }
      else toggleCategory(id);
      const rest = plan.categories.filter((item) => item !== id);
      setFocus(id === "events" || id === "blue" ? (rest[rest.length - 1] || "") : (rest[rest.length - 1] || ""));
      return;
    }
    setFocus(id);
    if (on) return;
    if (id === "blue") patch({ blueZone: true });
    else if (id === "events") setEventsOpen(true);
    else toggleCategory(id);
  };
  const selected = (id: string) => id === "blue" ? plan.blueZone : id === "events" ? eventsOpen || plan.events.length > 0 : plan.categories.includes(id);
  const interestNames = DO_CARDS.map((card) => {
    if (!selected(card.id)) return "";
    const source = card.id === "blue" ? { en: "The Blue Zone", it: "La Blue Zone" } : card.id === "events" ? { en: "Top Events", it: "Top Eventi" } : CATEGORIES.find((item) => item.id === card.id);
    return source ? label(source, lang) : "";
  }).filter(Boolean);
  const detailNames = [
    ...plan.specs.map((id) => CATEGORIES.flatMap((cat) => cat.items).find((item) => item.id === id)).filter(Boolean).map((item) => label(item!, lang)),
    ...plan.events.map((id) => EVENTS.find((event) => event.id === id)).filter(Boolean).map((event) => label({ en: event!.en.name, it: event!.it.name }, lang)),
  ];
  const focusName = focus === "blue" ? (it ? "La Blue Zone" : "The Blue Zone") : focus === "events" ? (it ? "Top Eventi" : "Top Events") : cat ? label(cat, lang) : "";
  const optionOn = (id: string) => focus === "events" ? plan.events.includes(id) : plan.specs.includes(id);
  return (
    <Split
      main={<div className="py-do">
        <Head title={it ? "Cosa vuoi fare?" : "What do you want to do?"} sub={it ? "Scopri le esperienze che ti interessano." : "Discover the experiences that interest you."} />
        <div className="py-do-cols">
          <div className="py-do-main">
            <GroupLabel>{it ? "Esplora per categoria" : "Explore by category"}</GroupLabel>
            <div className="py-photos">
              {DO_CARDS.map((card) => {
                const source = card.id === "blue" ? { en: "The Blue Zone", it: "La Blue Zone" } : card.id === "events" ? { en: "Top Events", it: "Top Eventi" } : CATEGORIES.find((item) => item.id === card.id);
                if (!source) return null;
                const standIn = card.image ? "" : planStock(card.id) ?? "";
                return <PhotoCard key={card.id} title={label(source, lang)} image={card.image || standIn} stock={isStockPhoto(card.image || standIn)} selected={selected(card.id)} active={focus === card.id} onClick={() => onCard(card.id)} />;
              })}
            </div>
          </div>
          <div className="py-do-side">
            <div className="py-do-panel">
              {focusName ? <>
                <p className="py-do-kicker">{it ? "Categoria selezionata" : "Selected category"}</p>
                <h2>{focusName}</h2>
                <p>{it ? "Personalizza la tua esperienza." : "Personalise your experience."}</p>
                {chips.length > 0 && <div className="py-do-opts">
                  {chips.map((item) => <ChoiceCard key={item.id} title={label(item, lang)} selected={optionOn(item.id)} multi onClick={() => toggle(focus === "events" ? "events" : "specs", item.id)} />)}
                </div>}
              </> : <p className="py-do-empty">{it ? "Scegli una categoria per vedere le opzioni." : "Pick a category to see its options."}</p>}
            </div>
            <GroupLabel>{it ? "Zone della Sardegna" : "Areas of Sardinia"}</GroupLabel>
            <div className="py-do-areas">
              {AREAS.filter((item) => item.id !== "none").map((item) => <ChoiceCard key={item.id} title={label(item, lang)} selected={plan.areas.includes(item.id)} multi onClick={() => toggle("areas", item.id)} />)}
            </div>
            <Summary className="is-fit" kicker={it ? "RIEPILOGO" : "SUMMARY"} title={it ? "I tuoi interessi." : "Your interests."} rows={[
              { label: it ? "Categorie" : "Categories", value: interestNames.join(", ") || blank },
              { label: it ? "Esperienze" : "Experiences", value: detailNames.join(", ") || blank },
              { label: it ? "Zone" : "Areas", value: joinLabels(plan.areas, AREAS, lang, blank) },
            ]} />
          </div>
        </div>
      </div>}
      side={null}
    />
  );
}

const HOW = [
  { id: "mode", icon: "people" },
  { id: "time", icon: "calendar" },
  { id: "level", icon: "bars" },
  { id: "langs", icon: "globe" },
  { id: "pace", icon: "waves" },
] as const;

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

function HowIcon({ name }: { name: typeof HOW[number]["icon"] }) {
  const p = { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const, "aria-hidden": true as const };
  if (name === "people") return <svg {...p}><circle cx="9" cy="8" r="2" /><circle cx="16" cy="9" r="1.6" /><path d="M4.5 19c.6-2.6 2.4-4 4.5-4s3.9 1.4 4.5 4" /></svg>;
  if (name === "calendar") return <svg {...p}><rect x="4" y="5" width="16" height="15" rx="2" /><path d="M8 3.5V7M16 3.5V7M4 10h16" /></svg>;
  if (name === "bars") return <svg {...p}><path d="M5 19V11M10 19V7M15 19V13M20 19V5" /></svg>;
  if (name === "globe") return <svg {...p}><circle cx="12" cy="12" r="8" /><path d="M4 12h16M12 4c2.5 2.6 2.5 13.4 0 16M12 4c-2.5 2.6-2.5 13.4 0 16" /></svg>;
  return <svg {...p}><path d="M3 15c2-2 4-2 6 0s4 2 6 0 4-2 6 0M3 10c2-2 4-2 6 0s4 2 6 0 4-2 6 0" /></svg>;
}

export function HowStep({ lang, plan, patch, toggle }: { lang: Lng; plan: PlanState; patch: Patch; toggle: Toggle }) {
  const it = lang === "it";
  const [active, setActive] = useState(0);
  const line = (en: string, italian: string) => (it ? italian : en);
  const questions = [
    {
      id: "mode", label: it ? "Tipo di esperienza" : "Experience type", title: it ? "Tipo di esperienza" : "Experience type",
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
      id: "time", label: it ? "Fascia oraria" : "Time of day", title: it ? "Fascia oraria" : "Time of day",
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
      id: "level", label: it ? "Livello fisico" : "Physical level", title: it ? "Livello fisico" : "Physical level",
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
      id: "langs", label: it ? "Lingue della guida" : "Guide languages", title: it ? "Lingue della guida" : "Guide languages",
      hint: it ? "Lingue in cui la guida può accompagnarti." : "Languages your guide can use.",
      done: plan.langs.length > 0, multi: true,
      options: LANGS.map((item) => ({ id: item.id, title: label(item, lang) })),
      selected: plan.langs,
      pick: (id: string) => toggle("langs", id),
    },
    {
      id: "pace", label: it ? "Ritmo di viaggio" : "Travel pace", title: it ? "Ritmo di viaggio" : "Travel pace",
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
  ];
  const q = questions[active];
  return (
    <div className="py-how">
      <Head title={it ? "Come preferisci viaggiare?" : "How would you like to travel?"} sub={it ? "Raccontaci come ti piacerebbe vivere la tua esperienza in Sardegna." : "Tell us how you would like to experience Sardinia."} />
      <div className="py-how-grid">
        <div className="py-how-nav" role="tablist">
          {questions.map((item, index) => {
            const value = item.options.filter((option) => item.selected.includes(option.id)).map((option) => option.title).join(", ");
            return (
              <button key={item.id} type="button" role="tab" aria-selected={index === active} className={`py-how-row${index === active ? " is-on" : ""}`} onClick={() => setActive(index)}>
                <HowIcon name={HOW[index].icon} />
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
          <div className={`py-cards py-how-opts${q.options.some((option) => "text" in option && option.text) ? " is-rich" : " is-plain"}`}>
            {q.options.map((option) => (
              <ChoiceCard key={option.id} icon={<HowOptIcon id={option.id} />} title={option.title} text={"text" in option ? option.text : undefined} selected={q.selected.includes(option.id)} multi={q.multi} onClick={() => {
                q.pick(option.id);
                if (!q.multi) setActive(Math.min(active + 1, questions.length - 1));
              }} />
            ))}
          </div>
        </div>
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
        <Head title={it ? "Preferenze alimentari" : "Food preferences"} sub={it ? "Raccontaci i tuoi gusti e le tue eventuali esigenze alimentari." : "Tell us your tastes and any dietary needs."} />
        <div className="py-food-cols">
          <div className="py-food-col">
            <GroupLabel>{it ? "Esigenze alimentari" : "Dietary requirements"}</GroupLabel>
            <p className="py-food-hint">{it ? "Indica eventuali esigenze alimentari." : "Select any dietary needs."}</p>
            <div className="py-cards py-food-diets">
              {DIETS.map((item) => <ChoiceCard key={item.id} icon={<FoodIcon id={item.id} />} title={label(item, lang)} selected={plan.diets.includes(item.id)} multi onClick={() => toggle("diets", item.id)} />)}
            </div>
            <GroupLabel>{it ? "Allergie alimentari" : "Food allergies"}</GroupLabel>
            <textarea className="py-notes py-food-allergy" rows={4} value={plan.allergies} placeholder={it ? "Indica eventuali allergie alimentari" : "Please specify any food allergies..."} onChange={(e) => patch({ allergies: e.target.value })} />
            <p className="py-food-hint">{it ? "Lascia vuoto se non hai nulla da indicare." : "Leave blank if you have nothing to specify."}</p>
          </div>
          <div className="py-food-col">
            <GroupLabel>{it ? "Cucina preferita" : "Preferred cuisine"}</GroupLabel>
            <p className="py-food-hint">{it ? "Cosa ti piacerebbe vivere?" : "What would you like to experience?"}</p>
            <div className="py-cards py-food-cuisine">
              {CUISINE.map((item) => <ChoiceCard key={item.id} icon={<FoodIcon id={item.id} />} title={label(item, lang)} selected={plan.cuisine.includes(item.id)} multi onClick={() => toggle("cuisine", item.id)} />)}
            </div>
          </div>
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

export function BudgetStep({ lang, plan, patch, toggle }: { lang: Lng; plan: PlanState; patch: Patch; toggle: Toggle }) {
  const it = lang === "it";
  useEffect(() => {
    const scope = plan.budgetScope === "person" || plan.budgetScope === "per_experience"
      ? plan.budgetScope
      : plan.kind === "experience" ? "per_experience" : "person";
    const digits = Number(String(plan.budget).replace(/[^\d]/g, ""));
    const snapped = digits >= 250 && digits <= 5000 ? String(Math.round(digits / 50) * 50) : "1500";
    if (scope !== plan.budgetScope || snapped !== plan.budget) patch({ budgetScope: scope, budget: snapped });
  }, []);
  const amount = Number(plan.budget) || 1500;
  const [draft, setDraft] = useState<string | null>(null);
  const basis = plan.budgetScope === "per_experience" ? (it ? "a esperienza" : "per experience") : (it ? "a persona" : "per person");
  const bases = [
    { id: "person", title: it ? "A persona" : "Per person" },
    { id: "per_experience", title: it ? "A esperienza" : "Per experience" },
  ];
  const commitAmount = (raw: string) => {
    const digits = Number(String(raw).replace(/[^\d]/g, ""));
    const clamped = Number.isFinite(digits) ? Math.min(5000, Math.max(250, digits || 250)) : amount;
    patch({ budget: String(Math.round(clamped / 50) * 50) });
    setDraft(null);
  };
  return (
    <Split
      main={<div className="py-budget">
        <Head title={it ? "Budget e contatto" : "Budget and contact"} sub={it ? "Condividi le ultime informazioni per ricevere una proposta su misura." : "Share the last details to receive a tailor-made proposal."} />
        <div className="py-budget-cols">
          <div className="py-budget-col">
            <div className="py-budget-box">
              <div className="py-seg" role="radiogroup" aria-label="Budget">
                {bases.map((item) => <button key={item.id} type="button" role="radio" aria-checked={plan.budgetScope === item.id} className={plan.budgetScope === item.id ? "is-on" : ""} onClick={() => patch({ budgetScope: item.id })}>{item.title}</button>)}
              </div>
              <label className="py-budget-figure">
                <span>{it ? "Importo indicativo (EUR)" : "Indicative amount (EUR)"}</span>
                <input inputMode="numeric" value={draft ?? String(amount)} aria-label={it ? "Importo indicativo (EUR)" : "Indicative amount (EUR)"} onFocus={() => setDraft(String(amount))} onChange={(e) => setDraft(e.target.value.replace(/[^\d]/g, ""))} onBlur={() => commitAmount(draft ?? String(amount))} onKeyDown={(e) => { if (e.key === "Enter") (e.target as HTMLInputElement).blur(); }} />
              </label>
              <div className="py-slider" style={{ ["--pct" as string]: `${Math.min(100, Math.max(0, ((amount - 250) / 4750) * 100))}%` }}>
                <input type="range" min={250} max={5000} step={50} value={Math.min(5000, Math.max(250, amount))} aria-valuetext={money(String(amount), lang)} onChange={(e) => { setDraft(null); patch({ budget: e.target.value }); }} />
                <span className="py-slider-ends"><em>€ 250</em><em>{it ? "€ 5.000+" : "€ 5,000+"}</em></span>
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
            <GroupLabel>{it ? "Altre note" : "Other notes"}</GroupLabel>
            <textarea className="py-notes" rows={4} value={plan.notes} placeholder={it ? "Raccontaci eventuali esigenze, interessi o richieste particolari…" : "Tell us about any needs, interests or special requests…"} onChange={(e) => patch({ notes: e.target.value })} />
          </div>
          <div className="py-budget-col">
            <GroupLabel>{it ? "I tuoi contatti" : "Your contact details"}</GroupLabel>
            <div className="py-fields">
              <label className="py-field"><span>{it ? "Nome" : "Name"}</span><span className="py-field-box"><BudgetIcon id="name" /><input autoComplete="name" value={plan.name} onChange={(e) => patch({ name: e.target.value })} /></span></label>
              <label className="py-field"><span>Email</span><span className="py-field-box"><BudgetIcon id="email" /><input type="email" autoComplete="email" value={plan.email} onChange={(e) => patch({ email: e.target.value })} /></span></label>
              <label className="py-field"><span>{it ? "Telefono / WhatsApp" : "Phone / WhatsApp"}</span><span className="py-field-box"><BudgetIcon id="phone" /><input type="tel" autoComplete="tel" value={plan.phone} onChange={(e) => patch({ phone: e.target.value })} /></span></label>
              <label className="py-field"><span>{it ? "Paese" : "Country"}</span><span className="py-field-box"><BudgetIcon id="country" /><input autoComplete="country-name" value={plan.country} onChange={(e) => patch({ country: e.target.value })} /></span></label>
            </div>
            <GroupLabel>{it ? "Canale di contatto preferito" : "Preferred contact channel"}</GroupLabel>
            <div className="py-cards py-budget-channels">
              {CHANNELS.map((item) => <ChoiceCard key={item.id} title={label(item, lang)} selected={plan.channel === item.id} onClick={() => patch({ channel: item.id })} />)}
            </div>
            <label className="py-check">
              <input type="checkbox" checked={plan.privacy} onChange={(e) => patch({ privacy: e.target.checked })} />
              <span>{it
                ? "Ho letto l'informativa privacy e acconsento al trattamento dei miei dati personali per preparare questa richiesta di viaggio (Regolamento UE 2016/679)."
                : "I have read the privacy notice and agree to the processing of my personal data to prepare this trip request (EU Regulation 2016/679)."}</span>
            </label>
            <Summary className="is-band" kicker={it ? "RIEPILOGO" : "SUMMARY"} title="" rows={[
              { label: "Budget", value: `${money(String(amount), lang)} ${basis}` },
              { label: it ? "Cosa comprende" : "What it includes", value: joinLabels(plan.includes, INCLUDES, lang, blank) },
              { label: it ? "Occasione" : "Occasion", value: plan.occasion ? label(OCCASIONS.find((item) => item.id === plan.occasion)!, lang) : blank },
              { label: it ? "Contatto preferito" : "Preferred contact", value: plan.channel ? label(CHANNELS.find((item) => item.id === plan.channel)!, lang) : blank },
            ]} note={it ? "Ti risponderemo con una proposta personalizzata, senza impegno." : "We'll reply with a personalised proposal, no obligation."} />
          </div>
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
  if (id === "phone" || id === "whatsapp") return <svg {...p}><path d="M8 4h3l1 4-2 1a12 12 0 0 0 5 5l1-2 4 1v3a2 2 0 0 1-2 2A14 14 0 0 1 6 6a2 2 0 0 1 2-2Z" /></svg>;
  if (id === "name") return <svg {...p}><circle cx="12" cy="8" r="2.6" /><path d="M6 19v-1.2A4.2 4.2 0 0 1 10.2 14h3.6A4.2 4.2 0 0 1 18 17.8V19" /></svg>;
  if (id === "country") return <svg {...p}><path d="M12 21s6-5.2 6-10a6 6 0 1 0-12 0c0 4.8 6 10 6 10Z" /><circle cx="12" cy="11" r="1.6" /></svg>;
  if (id === "coins") return <svg {...p}><ellipse cx="12" cy="7" rx="7" ry="2.4" /><path d="M5 7v4c0 1.3 3.1 2.4 7 2.4s7-1.1 7-2.4V7" /><path d="M5 11v4c0 1.3 3.1 2.4 7 2.4s7-1.1 7-2.4v-4" /></svg>;
  if (id === "gift") return <svg {...p}><rect x="4" y="10" width="16" height="9" rx="1.5" /><path d="M4 14h16M12 10v9M12 10c-2-3-5-3-5 0h5c2-3 5-3 5 0h-5" /></svg>;
  if (id === "cal") return <svg {...p}><rect x="3.5" y="5" width="17" height="15" rx="2" /><path d="M8 3.5V7M16 3.5V7M3.5 10h17" /></svg>;
  if (id === "chat") return <svg {...p}><path d="M6 17.5 4 20v-4.2A7.5 7.5 0 1 1 12 19.5H6Z" /></svg>;
  return <svg {...p}><circle cx="12" cy="8" r="2.6" /><path d="M6 19v-1.2A4.2 4.2 0 0 1 10.2 14h3.6A4.2 4.2 0 0 1 18 17.8V19" /></svg>;
}

