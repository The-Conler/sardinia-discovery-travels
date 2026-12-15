import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "../../seo";
import { SiteHeader } from "../../SiteHeader";
import { SiteFooter } from "../../SiteFooter";
import { FloatingActions } from "../../FloatingActions";
import { Detail } from "../../styled-experiences/Detail";
import { COOKING, cardBySlug } from "../../styled-experiences/data";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-static";

export function generateStaticParams() {
  return COOKING.map((card) => ({ slug: card.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const card = cardBySlug("cooking-class", (await params).slug);
  if (!card) return {};
  return pageMeta({
    title: `${card.title.en} | Cooking class | Sardinia Discovery Travels`,
    description: card.text.en,
    path: `/cooking-class/${card.slug}`,
  });
}

export default async function CookingDetailPage({ params }: Props) {
  const card = cardBySlug("cooking-class", (await params).slug);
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
