import type { Metadata } from "next";
import { pageMeta } from "../../seo";
import { SiteHeader } from "../../SiteHeader";
import { SiteFooter } from "../../SiteFooter";
import { FloatingActions } from "../../FloatingActions";
import "./north-sardinia.css";
import { ExperienceBrowser } from "./ExperienceBrowser";
import type { ExperienceCard } from "./ExperienceBrowser";
import { NorthDestinations } from "./NorthDestinations";
import { BookingSteps } from "./BookingSteps";
import data from "../../../data/experiences-data.json";

export const metadata: Metadata = pageMeta({
  title: "North Sardinia | Sardinia Discovery Travels",
  description:
    "Explore Costa Smeralda, the La Maddalena Archipelago, Gallura, Alghero, Castelsardo and Stintino. Find stays, boat trips and local experiences in the north of the island.",
  path: "/destinations/north-sardinia",
});

// "What you'll find in the north" cards. Photos: Pexels, credits in /workspace/north/source.md.
// TODO(links): there are no pages for these places yet, so each card links to "#".
const GROUPS = [
  { slug: "boat-tours", label: "Boat tour" },
  { slug: "food-wine", label: "Food & Wine" },
  { slug: "culture-city-tours", label: "City tour" },
  { slug: "culture-artisan-crafts", label: "Artisan crafts" },
  { slug: "culture-historical-sites", label: "Historical sites" },
  { slug: "local-events", label: "Local events" },
  { slug: "adventure", label: "Adventure" },
] as const;

function maxGuests(participants: string | null) {
  if (!participants) return null;
  const matches = [...participants.matchAll(/max\s+(\d+)/gi)];
  if (matches.length !== 1) return null;
  const n = Number(matches[0][1]);
  return Number.isFinite(n) ? n : null;
}

const highlights: ExperienceCard[] = data.experiences.map((item) => ({
  title: item.name,
  category: GROUPS.find((group) => group.slug === item.group_slug)?.label ?? item.group,
  image: item.image ? `${data._meta.image_base_path}${item.image}` : null,
  text: item.text,
  duration: item.facts.duration,
  times: item.facts.times,
  period: item.facts.period,
  location: item.facts.location,
  maxGuests: maxGuests(item.facts.participants),
  gallery: item.gallery.map((file) => `${data._meta.image_base_path}${file}`),
}));

const destinations = [
  { name: "Costa Smeralda", line: "Beaches and harbours", image: "/destinations/north/nd-costa-smeralda.webp", href: "#" },
  { name: "La Maddalena Archipelago", line: "Islands and boat days", image: "/destinations/north/nd-la-maddalena.webp", href: "#" },
  { name: "Gallura", line: "Granite, vineyards and villages", image: "/destinations/north/nd-gallura.webp", href: "#" },
  { name: "Alghero", line: "Old town and sea walls", image: "/destinations/north/nd-alghero.webp", href: "#" },
  { name: "Stintino", line: "Beaches and shallow water", image: "/destinations/north/nd-stintino.webp", href: "#" },
];
export default function NorthSardiniaPage() {
  return <>
    <SiteHeader />
    {/* WhatsApp, Instagram and Contact bar, same as the other pages (outside the smooth scroller so it stays fixed). */}
    <FloatingActions />
    <div id="smooth-wrapper"><div id="smooth-content">
      <main className="north-page">
        <section className="north-discovery north-discovery--hero" aria-labelledby="north-title">
          <div className="north-hero-bg" aria-hidden="true">
            <picture>
              <source media="(max-width: 640px)" srcSet="/destinations/north/ns-hero-phone.webp" />
              <img src="/destinations/north/ns-hero.webp" alt="" fetchPriority="high" decoding="async" />
            </picture>
          </div>
          <div className="north-discovery-content">
            <ExperienceBrowser
              experiences={GROUPS.map((group) => ({ title: group.label }))}
              highlights={highlights}
              heading={<div className="north-discovery-heading"><h1 id="north-title">North Sardinia</h1><p>Find your next island experience.</p></div>}
            />
          </div>
        </section>
        <NorthDestinations items={destinations} />
        <BookingSteps />
      </main>
      <SiteFooter />
    </div></div>
  </>;
}
