import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FloatingActions } from "../FloatingActions";
import { TermsView } from "./TermsView";
import "./terms.css";

export const metadata: Metadata = pageMeta({
  title: "Terms and conditions | Sardinia Discovery Travels",
  description: "Terms and conditions of Sardinia Discovery Travels.",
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
      <FloatingActions />
    </>
  );
}
