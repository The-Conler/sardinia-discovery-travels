"use client";

import { UiArrow } from "../UiGlyph";

import { useState } from "react";
import { AddressInput, type Place } from "./TransferBooking";

export function TransferOpening() {
  const [from, setFrom] = useState<Place | null>(null);
  const [to, setTo] = useState<Place | null>(null);
  const [when, setWhen] = useState("");
  const [adults, setAdults] = useState(2);

  const continueToBooking = () => {
    const [date, time] = when.includes("T") ? when.split("T") : ["", ""];
    window.dispatchEvent(new CustomEvent("sdt-transfer-search", {
      detail: { from, to, date, time: time?.slice(0, 5) || "", adults },
    }));
    document.getElementById("pt-booking")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <form className="pt-open-bar" onSubmit={(event) => { event.preventDefault(); continueToBooking(); }}>
      <label className="pt-open-field">
        <span>Pickup</span>
        <AddressInput className="pt-open-ac" placeholder="Choose pickup location" value={from} onSelect={setFrom} />
      </label>
      <label className="pt-open-field">
        <span>Drop-off</span>
        <AddressInput className="pt-open-ac" placeholder="Choose destination" value={to} onSelect={setTo} />
      </label>
      <label className="pt-open-field">
        <span>Date &amp; time</span>
        <input className={when ? "has-value" : ""} type="datetime-local" value={when} onChange={(event) => setWhen(event.target.value)} aria-label="Select date and time" />
        {when ? null : <em>Select date and time</em>}
      </label>
      <label className="pt-open-field">
        <span>Passengers</span>
        <select value={adults} onChange={(event) => setAdults(Number(event.target.value))} aria-label="Passengers">
          {Array.from({ length: 8 }, (_, index) => index + 1).map((count) => (
            <option key={count} value={count}>{count} {count === 1 ? "passenger" : "passengers"}</option>
          ))}
        </select>
      </label>
      <button type="submit" className="pt-open-go">Continue <UiArrow /></button>
    </form>
  );
}
