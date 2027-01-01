import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { ContactRouteRedirect } from "./ContactRouteRedirect";

export const metadata: Metadata = pageMeta({
  title: "Contact | Sardinia Discovery Travels",
  description:
    "Contact Sardinia Discovery Travels in Tempio Pausania to plan boat tours, stays, transfers and day trips around your dates and group.",
  path: "/contact",
});

export default function ContactPage() {
  return <ContactRouteRedirect />;
}
