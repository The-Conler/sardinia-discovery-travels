import type { Metadata } from "next";
import { pageMeta } from "../../seo";
import { RegionPage } from "../RegionPage";

export const metadata: Metadata = pageMeta({
  title: "Interlands | Sardinia Discovery Travels",
  description: "Mountain villages, vineyards, and slow inland rituals.",
  path: "/destinations/interlands",
});

export default function InterlandsPage() {
  return (
    <RegionPage
      title="Interlands"
      description="Mountain villages, vineyards, and slow inland rituals."
      image="/destinations/interlands.webp"
      region="interlands"
      titleId="interlands-title"
    />
  );
}
