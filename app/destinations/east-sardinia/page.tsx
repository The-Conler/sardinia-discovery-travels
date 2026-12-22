import type { Metadata } from "next";
import { pageMeta } from "../../seo";
import { RegionPage } from "../RegionPage";

export const metadata: Metadata = pageMeta({
  title: "East Sardinia | Sardinia Discovery Travels",
  description: "Blue coves, mountain trails, and dramatic sea roads.",
  path: "/destinations/east-sardinia",
});

export default function EastSardiniaPage() {
  return (
    <RegionPage
      title="East Sardinia"
      description="Blue coves, mountain trails, and dramatic sea roads."
      image="/destinations/east-sardinia.webp"
      region="east"
      titleId="east-title"
    />
  );
}
