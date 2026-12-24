export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export const agencyJsonLd = {
  "@context": "https://schema.org",
  "@type": ["TravelAgency", "LocalBusiness"],
  name: "Sardinia Discovery Travels",
  legalName: "Sardinia Discovery Travels di Claudio Alias",
  url: "https://sardiniadiscoverytravels.com",
  email: "info@sardiniadiscoverytravels.com",
  telephone: "+39 375 847 4768",
  vatID: "IT03012880906",
  image: "https://sardiniadiscoverytravels.com/og-image.jpg",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Via Giovanni XXIII 2/a",
    postalCode: "07029",
    addressLocality: "Tempio Pausania",
    addressRegion: "SS",
    addressCountry: "IT",
  },
};
