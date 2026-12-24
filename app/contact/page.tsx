import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import "./contact.css";
import { ContactForm } from "./ContactForm";

export const metadata: Metadata = pageMeta({
  title: "Contact | Sardinia Discovery Travels",
  description:
    "Contact Sardinia Discovery Travels in Tempio Pausania to plan boat tours, stays, transfers and day trips around your dates and group.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper"><div id="smooth-content">
        <main className="ct-page">
          <ContactForm />
        </main>
        <SiteFooter />
      </div></div>
    </>
  );
}
