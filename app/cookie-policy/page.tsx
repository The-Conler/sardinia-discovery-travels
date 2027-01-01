import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { LegalView } from "../legal/LegalView";
import "../termini-e-condizioni/terms.css";

export const metadata: Metadata = pageMeta({
  title: "Cookie Policy | Sardinia Discovery Travels",
  description: "Cookie policy of Sardinia Discovery Travels, with the technical cookies used today and a reserved slot for the Cookiebot declaration at launch.",
  path: "/cookie-policy",
});

export default function CookiePolicyPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <LegalView kind="cookie" />
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
