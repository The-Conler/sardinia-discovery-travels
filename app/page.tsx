import type { Metadata } from "next";
import { pageMeta } from "./seo";
import { HomeView } from "./HomeView";
import { JsonLd } from "./JsonLd";

// The home page itself is a client component (HomeView.tsx); this server
// wrapper only adds the page metadata.
export const metadata: Metadata = pageMeta({
  title: "Sardinia Discovery Travels | Trips, boat tours and stays in Sardinia",
  description:
    "Plan your Sardinia trip with a local team: boat tours, hotels and villas, private transfers and day trips, arranged around your dates and your group.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <link rel="preload" as="image" href="/opening-picture.webp" />
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: [
          { "@type": "Question", name: "How do I plan a trip with Sardinia Discovery Travels?", acceptedAnswer: { "@type": "Answer", text: "Send your dates, group size and the kind of days you want. We reply with availability, a clear plan and the next step. A request is not a confirmed booking." } },
          { "@type": "Question", name: "Can I book boat tours, stays and transfers together?", acceptedAnswer: { "@type": "Answer", text: "Yes. You can add experiences to your trip selection and ask us to arrange boat tours, hotels, private transfers and day trips around the same dates." } },
          { "@type": "Question", name: "Do I pay on the website?", acceptedAnswer: { "@type": "Answer", text: "No payment is taken on this website. We confirm availability and the details with you before anything is booked." } },
          { "@type": "Question", name: "How can I contact the team?", acceptedAnswer: { "@type": "Answer", text: "Write to info@sardiniadiscoverytravels.com, call +39 375 847 4768, or send a WhatsApp message to the same number." } },
        ],
      }} />
      <HomeView />
    </>
  );
}
