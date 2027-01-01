"use client";

import { useEffect, useState } from "react";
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
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    trackViewPackage(pkg.en.title, typeof window === "undefined" ? "" : window.location.pathname);
  }, [pkg.en.title, pkg.slug]);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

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
      {phone ? <LongevityMobile pkg={pkg} /> : <LongevityDesktop pkg={pkg} />}
    </div>
  );
}
