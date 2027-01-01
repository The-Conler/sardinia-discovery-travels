import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "../../seo";
import { SiteHeader } from "../../SiteHeader";
import { SiteFooter } from "../../SiteFooter";
import { PACKAGES, packageBySlug } from "../packages";
import { PackageDetail } from "../PackageDetail";
import "../pacchetti.css";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-static";

export function generateStaticParams() {
  return PACKAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pkg = packageBySlug((await params).slug);
  if (!pkg) return {};
  if (pkg.slug === "longevity-in-sardinia") {
    const { LONGEVITY_HERO, LONGEVITY_LIVE_BASE, LONGEVITY_PAGE_SEO } = await import("../longevityPhotos");
    const seo = LONGEVITY_PAGE_SEO.en;
    return pageMeta({
      title: seo.title,
      description: seo.meta_description,
      path: `/pacchetti/${pkg.slug}`,
      images: [{ url: `${LONGEVITY_LIVE_BASE}/${LONGEVITY_HERO.filename}`, width: LONGEVITY_HERO.width, height: LONGEVITY_HERO.height, alt: LONGEVITY_HERO.alt_en }],
    });
  }
  return pageMeta({
    title: `${pkg.en.title} | Sardinia Discovery Travels`,
    description: pkg.en.intro,
    path: `/pacchetti/${pkg.slug}`,
    canonical: pkg.slug === "pacchetto-carnevale" ? "https://carnevale.sardiniadiscoverytravels.com/" : undefined,
  });
}

export default async function PackagePage({ params }: Props) {
  const pkg = packageBySlug((await params).slug);
  if (!pkg) notFound();
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <PackageDetail pkg={pkg} />
          </main>
          <SiteFooter />
        </div>
      </div>
    </>
  );
}
