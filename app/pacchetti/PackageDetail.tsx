"use client";

import { useEffect } from "react";
import { useSiteLang } from "../siteLang";
import { JsonLd } from "../JsonLd";
import { trackViewPackage } from "../analytics";
import { LongevitySeo } from "./LongevitySeo";
import { LongevityDesktop } from "./LongevityDesktop";
import { LongevityMobile } from "./LongevityMobile";
import type { SamplePackage } from "./packages";
export function PackageDetail({ pkg }: { pkg: SamplePackage }) {
  const lang = useSiteLang();
  const copy = pkg[lang];
  useEffect(() => {
    trackViewPackage(pkg.en.title, typeof window === "undefined" ? "" : window.location.pathname);
  }, [pkg.en.title, pkg.slug]);

  return (
    <div className="pk-detail pk-nsp-page pkd is-longevity">
      {pkg.slug === "longevity-in-sardinia" ? (
        <LongevitySeo it={lang === "it"} />
      ) : (
        <JsonLd data={{
          "@context": "https://schema.org",
          "@type": "TouristTrip",
          name: copy.title,
          description: copy.intro,
          provider: { "@type": "TravelAgency", name: "Sardinia Discovery Travels", url: "https://sardiniadiscoverytravels.com" },
        }} />
      )}
      <LongevityDesktop pkg={pkg} />
      <LongevityMobile pkg={pkg} />
    </div>
  );
}
