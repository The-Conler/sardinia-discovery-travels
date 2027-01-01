import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { PackagesView } from "./PackagesView";
import "./pacchetti.css";

export const metadata: Metadata = pageMeta({
  title: "Pacchetti | Sardinia Discovery Travels",
  description: "Scopri i pacchetti in Sardegna con piani di esempio, ritmo delle giornate e prezzi, poi chiedi al team locale di adattare il viaggio.",
  path: "/pacchetti",
});

export default function PackagesPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <PackagesView />
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
