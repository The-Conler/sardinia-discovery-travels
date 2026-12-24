import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { LegalView } from "../legal/LegalView";
import "../termini-e-condizioni/terms.css";

export const metadata: Metadata = pageMeta({
  title: "Privacy Policy | Sardinia Discovery Travels",
  description: "Privacy policy of Sardinia Discovery Travels di Claudio Alias, including contact details, data use and how to ask for access or deletion.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <LegalView kind="privacy" />
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
