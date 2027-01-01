import type { Metadata } from "next";
import { pageMeta } from "../../seo";
import { RegionPage } from "../RegionPage";

export const metadata: Metadata = pageMeta({
  title: "South Sardinia | Sardinia Discovery Travels",
  description: "Soft beaches, ancient routes, and sun-warmed villages.",
  path: "/destinations/south-sardinia",
});

export default function SouthSardiniaPage() {
  return (
    <RegionPage
      title="South Sardinia"
      description="Soft beaches, ancient routes, and sun-warmed villages."
      image="/destinations/south-sardinia.webp"
      region="south"
      titleId="south-title"
    />
  );
}
