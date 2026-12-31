import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { ContactView } from "../contact/ContactView";
import "../contact/popup/contact-popup.css";

export const metadata: Metadata = pageMeta({
  title: "Contatti | Sardinia Discovery Travels",
  description:
    "Contatta Sardinia Discovery Travels a Tempio Pausania per tour in barca, soggiorni, transfer ed escursioni intorno alle tue date e al tuo gruppo.",
  path: "/contatti",
});

export default function ContattiPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper"><div id="smooth-content">
        <main className="ct-page">
          <ContactView />
        </main>
        <SiteFooter />
      </div></div>
    </>
  );
}
