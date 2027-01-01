import type { Metadata } from "next";
import { pageMeta } from "../../seo";
import { RegionPage } from "../RegionPage";

export const metadata: Metadata = pageMeta({
  title: "West Sardinia | Sardinia Discovery Travels",
  description: "Plan west Sardinia with a local team: wild cliffs, surf shores, boat days and villages, arranged around your dates and your group.",
  path: "/destinations/west-sardinia",
});

export default function WestSardiniaPage() {
  return (
    <RegionPage
      title="West Sardinia"
      description="Wild cliffs, surf horizons, and untouched shores."
      image="/destinations/west-sardinia.webp"
      region="west"
      titleId="west-title"
    />
  );
}
