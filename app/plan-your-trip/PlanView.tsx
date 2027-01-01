"use client";

import { useEffect } from "react";
import { useSiteLang } from "../siteLang";
import { openPlanTripPopup } from "../availability/open";
import "./popup/plan-popup.css";
import "./popup/plan-flow.d.ts";

export function PlanView() {
  const lang = useSiteLang();
  const it = lang === "it";
  useEffect(() => {
    openPlanTripPopup(new URLSearchParams(window.location.search).get("from") === "basket");
  }, []);

  return (
    <div className="py-popup-page">
      <main>
        <div>
          <h1>{it ? "Pianifica il viaggio" : "Plan your trip"}</h1>
          <p>{it ? "Raccontaci le date, il gruppo e cosa vuoi fare in Sardegna." : "Tell us the dates, the group and what you want to do in Sardinia."}</p>
          <button type="button" className="py-popup-reopen" data-plan-reopen onClick={() => {
            if (window.SDTPlanFlow) window.SDTPlanFlow.open();
            else openPlanTripPopup(false);
          }}>{it ? "Pianifica il viaggio" : "Plan your trip"}</button>
        </div>
      </main>
    </div>
  );
}
