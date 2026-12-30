import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { PlanView } from "../plan-your-trip/PlanView";
import "../plan-your-trip/popup/plan-popup.css";

export const metadata: Metadata = pageMeta({
  title: "Pianifica il viaggio | Sardinia Discovery Travels",
  description: "Raccontaci le date, il gruppo e cosa vuoi fare in Sardegna. Usiamo le risposte per proporti un viaggio.",
  path: "/pianifica-il-viaggio",
});

export default function PianificaIlViaggioPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <PlanView />
        </div>
      </div>
    </>
  );
}
