import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { ContactRouteRedirect } from "../contact/ContactRouteRedirect";

export const metadata: Metadata = pageMeta({
  title: "Contatti | Sardinia Discovery Travels",
  description:
    "Contatta Sardinia Discovery Travels a Tempio Pausania per tour in barca, soggiorni, transfer ed escursioni intorno alle tue date e al tuo gruppo.",
  path: "/contatti",
});

export default function ContattiPage() {
  return <ContactRouteRedirect italian />;
}
