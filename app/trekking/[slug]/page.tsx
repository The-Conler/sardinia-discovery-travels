import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "../../seo";
import { SiteHeader } from "../../SiteHeader";
import { SiteFooter } from "../../SiteFooter";
import { FloatingActions } from "../../FloatingActions";
import { Detail } from "../../styled-experiences/Detail";
import { TREKKING } from "../../styled-experiences/edera";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-static";

export function generateStaticParams() {
  return TREKKING.map((card) => ({ slug: card.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const card = TREKKING.find((item) => item.slug === slug);
  if (!card) return {};
  return pageMeta({
    title: `${card.title.en} | Trekking | Sardinia Discovery Travels`,
    description: card.text.en,
    path: `/trekking/${card.slug}`,
  });
}

export default async function TrekkingDetailPage({ params }: Props) {
  const slug = (await params).slug;
  const card = TREKKING.find((item) => item.slug === slug);
  if (!card) notFound();
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main>
            <Detail card={card} />
          </main>
          <SiteFooter />
        </div>
      </div>
      <FloatingActions />
    </>
  );
}
