import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { PlanRouteRedirect } from "./PlanRouteRedirect";

export const metadata: Metadata = pageMeta({
  title: "Plan your trip | Sardinia Discovery Travels",
  description: "Tell us the dates, the group and what you want to do in Sardinia. We use your answers to suggest a trip.",
  path: "/plan-your-trip",
});

export default function PlanYourTripPage() {
  return <PlanRouteRedirect />;
}
