import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "../../seo";
import { SiteHeader } from "../../SiteHeader";
import { SiteFooter } from "../../SiteFooter";
import { FloatingActions } from "../../FloatingActions";
import { Detail } from "../../styled-experiences/Detail";
import { nadirWine } from "../../styled-experiences/nadir";
import { slowFood } from "../../styled-experiences/slow";
import { cheeseTastings } from "../../styled-experiences/cheeseTastings";

type Props = { params: Promise<{ slug: string }> };

const CARDS = [nadirWine, ...slowFood, ...cheeseTastings];

export const dynamic = "force-static";

export function generateStaticParams() {
  return CARDS.map((card) => ({ slug: card.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const card = CARDS.find((item) => item.slug === slug);
  if (!card) return {};
  return pageMeta({
    title: `${card.title.en} | Food & Wine | Sardinia Discovery Travels`,
    description: card.text.en,
    path: `/food-and-wine/${card.slug}`,
  });
}

export default async function FoodWineDetailPage({ params }: Props) {
  const { slug } = await params;
  const card = CARDS.find((item) => item.slug === slug);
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
