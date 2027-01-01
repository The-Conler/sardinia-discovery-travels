"use client";

import type { ReactNode } from "react";
import { detailCopy } from "./copy";
import { UiArrow } from "../UiGlyph";

export function BookingCard({
  it,
  priceLine,
  children,
  onCheck,
  onBasket,
  basketOn,
  note,
}: {
  it: boolean;
  priceLine?: string;
  children?: ReactNode;
  onCheck: () => void;
  onBasket: () => void;
  basketOn: boolean;
  note?: string;
}) {
  const copy = detailCopy(it);
  return (
    <div className="ed-booking">
      <small>{copy.request}</small>
      <h2>{copy.request}</h2>
      <p>{priceLine || copy.requestLead}</p>
      {children}
      {note ? <p>{note}</p> : null}
      <button type="button" className="ed-primary" onClick={onCheck}>{copy.check} <UiArrow /></button>
      <button type="button" className="ed-secondary" onClick={onBasket}>{basketOn ? copy.basketOn : copy.basket}</button>
      <ul>
        {copy.trust.map((line) => <li key={line}>{line}</li>)}
      </ul>
    </div>
  );
}
