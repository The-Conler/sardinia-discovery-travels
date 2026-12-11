import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "../../seo";
import { SiteHeader } from "../../SiteHeader";
import { SiteFooter } from "../../SiteFooter";
import { FloatingActions } from "../../FloatingActions";
import { boatExperienceSlugs } from "../../destinations/experienceModel";
import { importedBoatSlugs, importedExperienceCard } from "../importedTours";
import { BoatExperienceDetail } from "../BoatExperienceDetail";
import "../boat-experience.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-static";

function pageSlugs() {
  return [...new Set([...boatExperienceSlugs(), ...importedBoatSlugs()])];
}

export function generateStaticParams() {
  return pageSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  if (!pageSlugs().includes(slug)) return {};
  const imported = importedExperienceCard(slug, "en");
  const title = slug === "boat-la-maddalena" ? "La Maddalena Archipelago" : imported?.title || slug.replace(/-/g, " ");
  return pageMeta({
    title: `${title} | Boat tours | Sardinia Discovery Travels`,
    description: slug === "boat-la-maddalena"
      ? "A day among hidden bays and crystal-clear waters."
      : imported?.body.lead || "A boat tour along the Sardinian coast.",
    path: `/boat-tours/${slug}`,
  });
}

export default async function BoatExperiencePage({ params }: Props) {
  const slug = (await params).slug;
  if (!pageSlugs().includes(slug)) notFound();
  return (
    <>
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="xd-page">
            <SiteHeader />
            <BoatExperienceDetail slug={slug} />
          </main>
          <SiteFooter />
        </div>
      </div>
      <FloatingActions />
    </>
  );
}
