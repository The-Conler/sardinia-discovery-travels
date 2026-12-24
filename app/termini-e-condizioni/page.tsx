import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { TermsView } from "./TermsView";
import "./terms.css";

export const metadata: Metadata = pageMeta({
  title: "Terms and conditions | Sardinia Discovery Travels",
  description: "Read the booking terms of Sardinia Discovery Travels, including requests, cancellations, payments and how to contact the Tempio Pausania office.",
  path: "/termini-e-condizioni",
});

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <TermsView />
          </main>
          <SiteFooter />
        </div>
      </div>
      </>
  );
}
