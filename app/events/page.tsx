import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { EventsView } from "./EventsView";
import "./events.css";

export const metadata: Metadata = pageMeta({
  title: "Top 10 Events in Sardinia | Sardinia Discovery Travels",
  description: "Ten events in Sardinia, from Carnival to summer festivals, with the month and the place.",
  path: "/events",
});

export default function EventsPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <EventsView />
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
