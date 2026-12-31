"use client";

import { useEffect } from "react";
import { useSiteLang } from "../siteLang";
import { basketCopy } from "../basket/copy";
import { readBasket } from "../basket/store";
import { openBasketReviewPopup } from "../availability/open";
import "../plan-your-trip/popup/plan-popup.css";
import "../availability/popup/avail-popup.css";

export function BasketPopupPage() {
  const lang = useSiteLang();
  const t = basketCopy(lang);
  useEffect(() => {
    if (readBasket().length) openBasketReviewPopup();
  }, []);
  return (
    <div className="xb-popup-page">
      <h1>{t.title}</h1>
      <p>{t.intro}</p>
      <button type="button" className="xb-popup-reopen" onClick={() => openBasketReviewPopup()}>{t.review}</button>
    </div>
  );
}
