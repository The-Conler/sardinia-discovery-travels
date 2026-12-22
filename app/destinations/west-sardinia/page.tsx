import type { Metadata } from "next";
import { pageMeta } from "../../seo";
import { RegionPage } from "../RegionPage";

export const metadata: Metadata = pageMeta({
  title: "West Sardinia | Sardinia Discovery Travels",
  description: "Wild cliffs, surf horizons, and untouched shores.",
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
