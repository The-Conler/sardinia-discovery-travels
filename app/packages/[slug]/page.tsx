import type { Metadata } from "next";
import { pageMeta } from "../../seo";
import { packageBySlug } from "../../pacchetti/packages";

export { default, generateStaticParams } from "../../pacchetti/[slug]/page";

export const dynamic = "force-static";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const pkg = packageBySlug((await params).slug);
  if (!pkg) return {};
  if (pkg.slug === "longevity-in-sardinia") {
    const { LONGEVITY_HERO, LONGEVITY_LIVE_BASE, LONGEVITY_PAGE_SEO } = await import("../../pacchetti/longevityPhotos");
    const seo = LONGEVITY_PAGE_SEO.en;
    return pageMeta({
      title: seo.title,
      description: seo.meta_description,
      path: `/packages/${pkg.slug}`,
      images: [{ url: `${LONGEVITY_LIVE_BASE}/${LONGEVITY_HERO.filename}`, width: LONGEVITY_HERO.width, height: LONGEVITY_HERO.height, alt: LONGEVITY_HERO.alt_en }],
    });
  }
  return pageMeta({
    title: `${pkg.en.title} | Sardinia Discovery Travels`,
    description: pkg.en.intro,
    path: `/packages/${pkg.slug}`,
    canonical: pkg.slug === "pacchetto-carnevale" ? "https://carnevale.sardiniadiscoverytravels.com/?lang=en" : undefined,
  });
}
