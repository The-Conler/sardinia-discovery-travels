"use client";

import { useMemo, useState } from "react";
import { importedExperienceCard } from "../importedTours";
import { useSiteLang } from "../../siteLang";
import { readBasket, toggleBasket, updateBasket, useBasket } from "../../basket/store";
import { openAvailabilityPopup } from "../../availability/open";
import { openPlanTripPopup } from "../../availability/open";
import { maxGuestsFrom } from "../../experience-detail/guestCap";
import { detailCopy, publicText } from "../../experience-detail/copy";
import { itineraryStopView } from "../../itineraryTime";

const SLUG = "capo-caccia-catamaran-half-day";

type Shot = { src: string; alt: string };

function plain(value: string, it: boolean) {
  const text = publicText(value);
  return it ? text.replace(/[\u2013\u2014]/g, "-") : text;
}

function slotsFrom(value: string, it: boolean) {
  return value
    .split(",")
    .map((part) => plain(part.trim(), it))
    .filter(Boolean);
}

function slotLabel(slot: string, it: boolean) {
  const hour = Number(slot.match(/(\d{1,2})/)?.[1] || 0);
  if (hour < 12) return it ? "Mattina" : "Morning";
  if (hour < 15) return it ? "Mezzogiorno" : "Midday";
  if (hour < 18) return it ? "Pomeriggio" : "Afternoon";
  return it ? "Tramonto" : "Sunset";
}

function titleParts(title: string) {
  const words = title.trim().split(/\s+/);
  if (words.length < 2) return { lead: title, last: "" };
  return { lead: words.slice(0, -1).join(" "), last: words.at(-1) || "" };
}

function Icon({ name }: { name: "clock" | "pin" | "wave" | "glass" | "mask" | "sup" }) {
  if (name === "clock") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></svg>;
  }
  if (name === "pin") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21s-6-5.3-6-10a6 6 0 0 1 12 0c0 4.7-6 10-6 10z" /><circle cx="12" cy="11" r="2.2" /></svg>;
  }
  if (name === "wave") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 18c3-6 6-6 8-2s5 3 8-3" /><circle cx="6" cy="7" r="2" /></svg>;
  }
  if (name === "glass") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4h10l-1 7a4 4 0 0 1-8 0z" /><path d="M12 15v5M8 20h8" /></svg>;
  }
  if (name === "mask") {
    return <svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="7" cy="13" r="4" /><circle cx="17" cy="13" r="4" /><path d="M11 13h2M3 11l1-3M21 11l-1-3" /></svg>;
  }
  return <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 15c4 2 14 2 18 0l-2 3H5z" /><path d="M12 15V5l5 6" /></svg>;
}

function inclusionIcon(label: string): "glass" | "mask" | "sup" {
  if (/mask|mascher/i.test(label)) return "mask";
  if (/sup/i.test(label)) return "sup";
  return "glass";
}

export function CapoCacciaRedesign() {
  const lang = useSiteLang();
  const it = lang === "it";
  const copy = detailCopy(it);
  const basket = useBasket();
  const card = useMemo(() => importedExperienceCard(SLUG, lang), [lang]);
  const detail = card?.detail && typeof card.detail === "object" ? card.detail as {
    badge?: string;
    title?: string;
    duration?: string;
    departure?: string;
    gallery?: Shot[];
    intro?: string;
    programme?: { time?: string; title?: string; text?: string }[];
    programmeNote?: string;
    inclusions?: { label?: string }[];
    meetingAddress?: string;
    meetingTime?: string;
    participants?: string;
  } : null;

  const [date, setDate] = useState("");
  const [guests, setGuests] = useState(2);
  const [slot, setSlot] = useState("");
  const [needDate, setNeedDate] = useState(false);

  if (!card || !detail) return null;

  const title = plain(detail.title || card.title, it);
  const lead = plain(card.body.lead || "", it);
  const intro = plain(detail.intro || "", it);
  const photos = (detail.gallery || []).filter((shot) => shot.src);
  const hero = photos[0];
  const slots = slotsFrom(detail.meetingTime || "", it);
  const activeSlot = slot || slots[0] || "";
  const included = (detail.inclusions || []).map((item) => plain(item.label || "", it)).filter(Boolean);
  const steps = (detail.programme || []).map((step, index) => {
    const view = itineraryStopView({ time: step.time, title: step.title || "", text: step.text }, index, lang);
    return {
      label: plain(view.desktop || "", it),
      title: plain(view.title || step.title || "", it),
      text: plain(view.detail || step.text || "", it),
    };
  }).filter((step) => step.title);
  const photoSteps = steps.slice(0, 3);
  const textSteps = steps.slice(3);
  const maxGuests = maxGuestsFrom(detail.participants, 12);
  const people = Math.min(maxGuests, Math.max(1, guests));
  const id = card.id || `boat--${SLUG}`;
  const inTrip = basket.some((line) => line.id === id);
  const heading = titleParts(title);
  const meeting = plain(detail.meetingAddress || "", it);
  const departure = plain(detail.departure || "", it);
  const duration = plain(detail.duration || "", it);
  const badge = plain(detail.badge || "", it);
  const note = plain(detail.programmeNote || "", it);
  const curatedPhoto = photos[4] || photos[photos.length - 1] || hero;

  const remember = () => {
    if (!readBasket().some((line) => line.id === id)) toggleBasket(id);
    updateBasket(id, {
      date,
      people,
      period: activeSlot,
      answers: {
        ...(departure ? { [it ? "Partenza" : "Departure"]: departure } : {}),
        ...(activeSlot ? { [it ? "Fascia oraria" : "Time slot"]: activeSlot } : {}),
      },
    });
  };

  const addToTrip = () => {
    if (readBasket().some((line) => line.id === id)) {
      toggleBasket(id);
      return;
    }
    remember();
  };

  const check = () => {
    if (!date) {
      setNeedDate(true);
      return;
    }
    setNeedDate(false);
    remember();
    openAvailabilityPopup({
      id,
      title,
      photo: hero?.src,
      date,
      people,
      maxGuests,
      basketOn: true,
      page: `/boat-tours/${SLUG}`,
      departure,
      requireDate: true,
    });
  };

  return (
    <div className="br-test">
      <section className="br-hero">
        {hero ? <div className="br-hero-photo"><img src={hero.src} alt={hero.alt || title} /></div> : null}
        <div className="br-hero-side" />
        <div className="br-wrap br-hero-in">
          <nav className="br-crumb" aria-label="Breadcrumb">
            <a href="/">Home</a>
            <span>/</span>
            <a href="/boat-tours">{it ? "Tour in barca" : "Boat tours"}</a>
            <span>/</span>
            <span>{title}</span>
          </nav>
          {badge ? <span className="br-tag">{badge}</span> : null}
          <h1>{heading.lead}{heading.last ? <> <em>{heading.last}</em></> : null}</h1>
          {lead ? <p className="br-lead">{lead}</p> : null}
          <div className="br-facts">
            {duration ? <span className="br-fact"><Icon name="clock" /><small>{it ? "Durata" : "Duration"}</small><b>{duration}</b></span> : null}
            {departure ? <span className="br-fact"><Icon name="pin" /><small>{it ? "Partenza" : "Departure"}</small><b>{departure}</b></span> : null}
            {meeting ? <span className="br-fact"><Icon name="wave" /><small>{it ? "Punto d'incontro" : "Meeting point"}</small><b>{meeting}</b></span> : null}
          </div>
        </div>
      </section>

      <div className="br-wrap br-bar-wrap">
        <div className="br-bar">
          <label className="br-cell">
            <span className="br-lbl">{it ? "Data" : "Date"}</span>
            <input type="date" value={date} onChange={(event) => { setDate(event.target.value); setNeedDate(false); }} />
          </label>
          {slots.length ? (
            <div className="br-cell">
              <span className="br-lbl">{it ? "Fascia oraria" : "Time slot"}</span>
              <div className="br-slots">
                {slots.map((item) => (
                  <button key={item} type="button" className={`br-slot${item === activeSlot ? " is-on" : ""}`} aria-pressed={item === activeSlot} onClick={() => setSlot(item)}>{item}</button>
                ))}
              </div>
            </div>
          ) : null}
          <label className="br-cell">
            <span className="br-lbl">{it ? "Ospiti" : "Guests"}</span>
            <select value={people} onChange={(event) => setGuests(Number(event.target.value))}>
              {Array.from({ length: maxGuests }, (_, index) => index + 1).map((count) => (
                <option key={count} value={count}>{it ? `${count} ${count === 1 ? "ospite" : "ospiti"}` : `${count} ${count === 1 ? "guest" : "guests"}`}</option>
              ))}
            </select>
          </label>
          <div className="br-go">
            <button type="button" className="br-btn ghost" onClick={addToTrip}>{inTrip ? copy.basketOn : copy.basket}</button>
            <button type="button" className="br-btn" onClick={check}>{copy.check}</button>
          </div>
        </div>
        {needDate ? <p className="br-alert">{copy.needDate}</p> : null}
        <div className="br-bar-note">
          <span>{it ? "Prezzo su richiesta. Questa richiesta non è una prenotazione confermata." : "Price on request. This request is not a confirmed booking."}</span>
          <span>{it ? "Rispondiamo con disponibilità e dettagli. In questa pagina non viene effettuato alcun pagamento." : "We reply with availability and the details. No payment is taken on this page."}</span>
        </div>
      </div>

      {intro ? (
        <section className="br-section">
          <div className="br-wrap br-intro">
            <div>
              <p className="br-kicker">{copy.overview}</p>
              <h2>{intro.split(". ")[0]}{intro.includes(". ") ? "." : ""}</h2>
            </div>
            <div>
              <p className="br-big">{lead || intro}</p>
              {lead && intro !== lead ? <p className="br-txt">{intro}</p> : null}
            </div>
          </div>
          {photos.length > 1 ? (
            <div className="br-strip">
              <div className="br-track">
                {photos.map((shot) => (
                  <figure key={shot.src}><img src={shot.src} alt={shot.alt || title} /></figure>
                ))}
              </div>
              <span className="br-count">{photos.length} {copy.photos}</span>
            </div>
          ) : null}
        </section>
      ) : null}

      {steps.length ? (
        <section className="br-section">
          <div className="br-wrap">
            <p className="br-kicker">{copy.expect}</p>
            <h2>{it ? <>La tua mezza giornata <em>in mare</em></> : <>Your half day <em>on the water</em></>}</h2>
            {photoSteps.length ? (
              <div className="br-itin">
                {photoSteps.map((step, index) => {
                  const photo = photos[index + 1] || photos[index] || hero;
                  return (
                    <article className="br-step" key={step.title}>
                      {photo ? <img src={photo.src} alt="" /> : null}
                      <div className="br-step-copy">
                        <div className="br-step-n"><b>{index + 1}</b>{step.label}</div>
                        <h3>{step.title}</h3>
                        {step.text ? <p>{step.text}</p> : null}
                      </div>
                    </article>
                  );
                })}
              </div>
            ) : null}
            {textSteps.length ? (
              <div className="br-more">
                {textSteps.map((step, index) => (
                  <div className="br-mini" key={step.title}>
                    <div className="br-mini-n">{step.label || String(index + 4).padStart(2, "0")}</div>
                    <h3>{step.title}</h3>
                    {step.text ? <p>{step.text}</p> : null}
                  </div>
                ))}
              </div>
            ) : null}
            {note ? <p className="br-note">{note}</p> : null}
          </div>
        </section>
      ) : null}

      {(included.length || slots.length) ? (
        <section className="br-section">
          <div className="br-wrap br-two">
            {included.length ? (
              <div className="br-panel">
                <p className="br-kicker">{copy.included}</p>
                <h3>{it ? "Incluso a bordo" : "Included on board"}</h3>
                <ul className="br-inc">
                  {included.map((item) => (
                    <li key={item}><span className="br-ic"><Icon name={inclusionIcon(item)} /></span>{item}</li>
                  ))}
                </ul>
              </div>
            ) : null}
            {slots.length ? (
              <div className="br-panel">
                <p className="br-kicker">{copy.departure}</p>
                <h3>{it ? `${slots.length} fasce orarie da ${meeting || departure}` : `${slots.length === 4 ? "Four" : slots.length} time slots from ${meeting || departure}`}</h3>
                <div className="br-slotgrid">
                  {slots.map((item) => (
                    <div className="br-slotcard" key={item}><small>{slotLabel(item, it)}</small><b>{item}</b></div>
                  ))}
                </div>
                {meeting ? <p className="br-sub">{it ? `Partenza e rientro a ${meeting}.` : `Departure and return at ${meeting}.`}</p> : null}
              </div>
            ) : null}
          </div>

          {curatedPhoto ? (
            <div className="br-wrap">
              <div className="br-curated">
                <img src={curatedPhoto.src} alt="" />
                <div className="br-curated-copy">
                  <p className="br-kicker">Sardinia Discovery Travels</p>
                  <h2>{it ? <>Selezionato in loco, su misura per <em>il tuo viaggio</em></> : <>Curated locally, tailored to <em>your trip</em></>}</h2>
                  <p>{copy.curatedLead}</p>
                  <button type="button" className="br-btn" onClick={() => openPlanTripPopup()}>{copy.plan}</button>
                </div>
              </div>
            </div>
          ) : null}

          <div className="br-wrap br-info">
            <div>
              <p className="br-kicker">{it ? "Informazioni utili" : "Additional info"}</p>
              <h2 className="br-info-title">{it ? <>Da <em>sapere</em></> : <>Good to <em>know</em></>}</h2>
              <dl className="br-kv">
                {duration ? <div><dt>{it ? "Durata" : "Duration"}</dt><dd>{duration}</dd></div> : null}
                {departure ? <div><dt>{it ? "Partenza" : "Departure"}</dt><dd>{departure}</dd></div> : null}
                {meeting ? <div><dt>{it ? "Punto d'incontro" : "Meeting point"}</dt><dd>{meeting}</dd></div> : null}
              </dl>
            </div>
            <div>
              <p className="br-kicker">{copy.cancel}</p>
              <h2 className="br-info-title">{it ? <>Cancellazione <em>flessibile</em></> : <>Flexible <em>cancellation</em></>}</h2>
              <p className="br-fine">{copy.cancelLead}</p>
              <table>
                <tbody>
                  {copy.cancelBoatRows.map(([label, value]) => (
                    <tr key={label}><td>{label}</td><td>{value}</td></tr>
                  ))}
                </tbody>
              </table>
              {copy.cancelBoatNotes.map((line) => <p className="br-fine" key={line}>{line}</p>)}
              <a className="br-link" href="/termini-e-condizioni">{copy.terms}</a>
            </div>
          </div>
        </section>
      ) : null}
    </div>
  );
}
