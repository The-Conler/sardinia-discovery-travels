import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { PlanRouteRedirect } from "../plan-your-trip/PlanRouteRedirect";

export const metadata: Metadata = pageMeta({
  title: "Pianifica il viaggio | Sardinia Discovery Travels",
  description: "Raccontaci le date, il gruppo e cosa vuoi fare in Sardegna. Usiamo le risposte per proporti un viaggio.",
  path: "/pianifica-il-viaggio",
});

export default function PianificaIlViaggioPage() {
  return <PlanRouteRedirect italian />;
}
