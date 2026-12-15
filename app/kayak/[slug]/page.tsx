import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "../../seo";
import { SiteHeader } from "../../SiteHeader";
import { SiteFooter } from "../../SiteFooter";
import { FloatingActions } from "../../FloatingActions";
import { Detail } from "../../styled-experiences/Detail";
import { KAYAK } from "../../styled-experiences/kayak";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-static";

export function generateStaticParams() {
  return KAYAK.map((card) => ({ slug: card.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const card = KAYAK.find((item) => item.slug === slug);
  if (!card) return {};
  return pageMeta({
    title: `${card.title.en} | Kayak | Sardinia Discovery Travels`,
    description: card.text.en,
    path: `/kayak/${card.slug}`,
  });
}

export default async function KayakDetailPage({ params }: Props) {
  const slug = (await params).slug;
  const card = KAYAK.find((item) => item.slug === slug);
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
