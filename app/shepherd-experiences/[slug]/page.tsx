import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "../../seo";
import { SiteHeader } from "../../SiteHeader";
import { SiteFooter } from "../../SiteFooter";
import { FloatingActions } from "../../FloatingActions";
import { Detail } from "../../styled-experiences/Detail";
import { SHEPHERD } from "../../styled-experiences/shepherd";

type Props = { params: Promise<{ slug: string }> };

export const dynamic = "force-static";

export function generateStaticParams() {
  return SHEPHERD.map((card) => ({ slug: card.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const slug = (await params).slug;
  const card = SHEPHERD.find((item) => item.slug === slug);
  if (!card) return {};
  return pageMeta({
    title: `${card.title.en} | Shepherd experiences | Sardinia Discovery Travels`,
    description: card.text.en,
    path: `/shepherd-experiences/${card.slug}`,
  });
}

export default async function ShepherdDetailPage({ params }: Props) {
  const slug = (await params).slug;
  const card = SHEPHERD.find((item) => item.slug === slug);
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
