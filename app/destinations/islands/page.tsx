import type { Metadata } from "next";
import { pageMeta } from "../../seo";
import { RegionPage } from "../RegionPage";

export const metadata: Metadata = pageMeta({
  title: "Islands | Sardinia Discovery Travels",
  description: "Boat days, quiet archipelagos, and crystalline water.",
  path: "/destinations/islands",
});

export default function IslandsPage() {
  return (
    <RegionPage
      title="Islands"
      description="Boat days, quiet archipelagos, and crystalline water."
      image="/destinations/islands.webp"
      region="islands"
      titleId="islands-title"
    />
  );
}