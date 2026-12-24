import type { ExperienceCard } from "../destinations/north-sardinia/ExperienceBrowser";
import type { ImportedCatalogueCard } from "./importedTours";

type Lang = "en" | "it";
type Copy = { en: string; it: string };

function t(copy: Copy, lang: Lang) {
  return copy[lang];
}

function shots(files: string[], title: string) {
  return files.map((file) => ({ src: `/boat-tours/luux/${file}`, alt: title, stock: false }));
}

const place = "Santa Maria Navarrese";
const port: Copy = {
  en: "Tourist port of Santa Maria Navarrese – Baunei",
  it: "Porto turistico di Santa Maria Navarrese – Baunei",
};
const privateParty: Copy = { en: "Private, up to 7 people", it: "In esclusiva, fino a 7 persone" };

const costa: {
  slug: string;
  title: Copy;
  lead: Copy;
  duration: Copy;
  meetingTime: Copy;
  intro: Copy;
  steps: { time?: Copy; title: Copy; text?: Copy }[];
  lunch: Copy;
  inclusions: { icon: string; label: Copy }[];
  note: Copy;
  photos: string[];
} = {
  slug: "costa-di-baunei-tour",
  title: { en: "Baunei Coast Tour", it: "Costa di Baunei Tour" },
  lead: {
    en: "A day among the treasures of the Baunei Coast. Private tour for up to 7 people, 8 hours, from 10:00 to 18:00.",
    it: "Un giorno fra le bellezze della Costa di Baunei. In esclusiva per un massimo di 7 persone, 8 ore, dalle 10:00 alle 18:00.",
  },
  duration: { en: "8 hours", it: "8 ore" },
  meetingTime: { en: "10:00", it: "10:00" },
  intro: {
    en: "The crew takes you to the characteristic spots of the Baunei Coast, the most interesting views, the most beautiful and secret ravines. You will admire Pedra Longa, Cala Goloritzé, Cala dei Gabbiani, Cala Mariolu, the Piscine di Venere and Cala Biriàla. Any stops at the coves are agreed at booking. On request, the sail can continue to Cala Luna and Cala Sisine.",
    it: "L’equipaggio mostra i punti più caratteristici, più affascinanti e più interessanti della Costa di Baunei. Si ammira Pedra Longa, Cala Goloritzé, Cala dei Gabbiani, Cala Mariolu, le Piscine di Venere e Cala Biriàla. Le soste alle cale si concordano al momento della prenotazione. Su richiesta si può proseguire verso Cala Luna e Cala Sisine.",
  },
  steps: [
    {
      time: { en: "10:00", it: "10:00" },
      title: { en: "Departure", it: "Partenza" },
      text: {
        en: "Departure at 10:00 from the tourist port of Santa Maria Navarrese – Baunei, the beating heart of Ogliastra. Once you arrive, you are welcomed on board with a snack and an espresso.",
        it: "Partenza alle ore 10:00 dal porto turistico di Santa Maria Navarrese – Baunei, cuore pulsante ogliastrino. All’arrivo viene servito uno snack di benvenuto accompagnato da un calice di Prosecco.",
      },
    },
    {
      title: { en: "The itinerary", it: "L’itinerario" },
      text: {
        en: "The very high spire of Pedra Longa, the majestic and wild Cala Goloritzé, the unforgettable Cala dei Gabbiani, the solemn Cala Mariolu, famous for having been the home of the monk seal, the Piscine di Venere, and Cala Biriàla. Mountains and sea are linked. Any stops at the coves are agreed at the time of booking.",
        it: "L’altissima guglia di Pedra Longa, la maestosa Cala Goloritzé, l’indimenticabile Cala dei Gabbiani, la bellissima Cala Mariolu, famosa per essere stata rifugio della foca monaca, le spettacolari Piscine di Venere e la splendida Cala Biriàla. Mare e montagna si legano. Le soste alle cale si concordano al momento della prenotazione.",
      },
    },
    {
      title: { en: "On request", it: "Su richiesta" },
      text: {
        en: "On request, it is possible to continue sailing and admire Cala Luna and Cala Sisine.",
        it: "Su richiesta è possibile proseguire la navigazione e ammirare Cala Luna e Cala Sisine.",
      },
    },
    {
      title: { en: "Light lunch", it: "Light lunch" },
      text: {
        en: "A light lunch with the scents and flavours of Ogliastra, one of the five blue zones in the world, famous for the longevity of its inhabitants. Soft snacks and soft drinks are also available throughout the excursion.",
        it: "Un light lunch con i profumi e i sapori del territorio ogliastrino, celebre per la longevità dei suoi abitanti.",
      },
    },
    {
      time: { en: "18:00", it: "18:00" },
      title: { en: "Return", it: "Rientro" },
      text: {
        en: "Return at 18:00 to the tourist port of Santa Maria Navarrese – Baunei. On request, a photo and video shoot of the tour can be booked.",
        it: "Rientro alle ore 18:00 al porto turistico di Santa Maria Navarrese – Baunei. Su richiesta è possibile prenotare un servizio fotografico e video del tour.",
      },
    },
  ],
  lunch: {
    en: "Onboard light lunch, Prosecco DOCG, soft drinks and snacks.",
    it: "Light lunch a bordo, Prosecco DOCG, soft drink e snack.",
  },
  inclusions: [
    { icon: "ship-wheel", label: { en: "Crew", it: "Equipaggio" } },
    { icon: "fuel", label: { en: "Fuel", it: "Carburante" } },
    { icon: "wine", label: { en: "Soft drinks and snacks", it: "Soft drink e snack" } },
    { icon: "wine", label: { en: "Prosecco DOCG", it: "Prosecco DOCG" } },
    { icon: "utensils", label: { en: "Onboard light lunch", it: "Light lunch" } },
    { icon: "fish", label: { en: "Snorkelling equipment", it: "Attrezzatura da snorkeling" } },
  ],
  note: {
    en: "On request, the route, the menu, or the stops at the coves can be adapted.",
    it: "Su richiesta si può adattare il percorso, il menu o le soste nelle cale.",
  },
  photos: ["baunei-1.webp", "baunei-9.webp", "baunei-6.webp", "baunei-4.webp", "baunei-7.webp", "baunei-3.webp", "baunei-5.webp", "baunei-8.webp", "baunei-10.webp", "baunei-11.webp", "baunei-12.webp", "baunei-2.webp"],
};

const aperitif = {
  slug: "evening-aperitif",
  title: { en: "Evening aperitif", it: "Aperitivo serale" },
  lead: {
    en: "An aperitif at the Isolotto d’Ogliastra for an unforgettable sunset. Private, for up to 7 people.",
    it: "All’Isolotto d’Ogliastra per un tramonto indimenticabile. In esclusiva, per un massimo di 7 persone.",
  },
  duration: { en: "19:30–21:30", it: "19:30–21:30" },
  meetingTime: { en: "19:30", it: "19:30" },
  intro: {
    en: "The Isolotto d’Ogliastra is a natural monument of three large rocks of pink granite and red porphyry, overlooking crystalline waters. The aperitif is a tasting of Sardinian specialties, seafood starters or cured meats, according to preference, with Sardinian wines, craft beers, and alcoholic and soft drinks.",
    it: "L’Isolotto d’Ogliastra è un monumento naturale di granito rosa e porfido rosso, guardiano di acque cristalline. L’aperitivo è una degustazione di prodotti e specialità sarde, di terra o di mare, in base alle preferenze, con vini sardi, birre artigianali, bibite alcoliche e analcoliche.",
  },
  steps: [
    {
      time: { en: "19:30", it: "19:30" },
      title: { en: "Departure", it: "Partenza" },
      text: {
        en: "Start at 19:30 from the port of Santa Maria Navarrese.",
        it: "Partenza alle ore 19:30 dal porto turistico di Santa Maria Navarrese.",
      },
    },
    {
      title: { en: "Isolotto d’Ogliastra", it: "Isolotto d’Ogliastra" },
      text: {
        en: "An aperitif as the light falls, in front of the Isolotto d’Ogliastra, a natural monument of pink granite and red porphyry above crystalline waters.",
        it: "Un aperitivo al calare del sole, dinanzi all’Isolotto d’Ogliastra, monumento naturale di granito rosa e porfido rosso, su acque cristalline.",
      },
    },
    {
      title: { en: "Evening aperitif", it: "Aperitivo serale" },
      text: {
        en: "A tasting of Sardinian specialties: seafood starters or cured meats, based on personal preference. Drinks include Sardinian wines, craft beers, and alcoholic and soft drinks.",
        it: "Degustazione di prodotti e specialità sarde, di terra o di mare, in base alle preferenze personali. Bevande: vini sardi, birre artigianali, bibite alcoliche e analcoliche.",
      },
    },
    {
      time: { en: "21:30", it: "21:30" },
      title: { en: "Return", it: "Rientro" },
      text: {
        en: "Return is scheduled for 21:30.",
        it: "Il rientro è previsto per le ore 21:30.",
      },
    },
  ],
  lunch: {
    en: "Sardinian specialties, seafood starters or cured meats, with Sardinian wines, craft beers, and alcoholic and soft drinks.",
    it: "Prodotti e specialità sarde, di terra o di mare, con vini sardi, birre artigianali, bibite alcoliche e analcoliche.",
  },
  inclusions: [
    { icon: "utensils", label: { en: "Aperitif of Sardinian specialties, seafood starters or cured meats", it: "Aperitivo di prodotti e specialità sarde, di terra o di mare" } },
    { icon: "wine", label: { en: "Sardinian wines, craft beers, alcoholic and soft drinks", it: "Vini sardi, birre artigianali, bibite alcoliche e analcoliche" } },
  ],
  note: { en: "", it: "" },
  photos: ["aperitif-1.webp", "aperitif-2.webp", "aperitif-3.webp", "aperitif-4.webp"],
};

const TOURS = [costa, aperitif];

export const LUUX_SLUGS = TOURS.map((tour) => tour.slug);

export function luuxExperienceCard(slug: string, lang: Lang): ExperienceCard | null {
  const tour = TOURS.find((item) => item.slug === slug);
  if (!tour) return null;
  const title = t(tour.title, lang);
  const gallery = shots(tour.photos, title);
  const inclusions = tour.inclusions.map((item) => ({ icon: item.icon, label: t(item.label, lang) }));
  const boat = lang === "it" ? "Motoscafo" : "Motorboat";
  return {
    id: `boat--${tour.slug}`,
    sourceId: tour.slug,
    title,
    category: lang === "it" ? "Tour in barca" : "Boat tour",
    image: gallery[0]?.src || null,
    gallery: gallery.map((shot) => shot.src),
    labels: {
      included: lang === "it" ? "Include" : "Included",
      excluded: lang === "it" ? "Non include" : "Not included",
      itinerary: lang === "it" ? "Itinerario" : "Itinerary",
      options: lang === "it" ? "Opzioni" : "Options",
      notes: lang === "it" ? "Note" : "Notes",
      gallery: lang === "it" ? "Galleria" : "Gallery",
    },
    variants: [],
    body: {
      lead: t(tour.lead, lang),
      extra: null,
      modeLabel: null,
      mode: null,
      facts: [
        { icon: "timer", label: lang === "it" ? "Durata" : "Duration", value: t(tour.duration, lang) },
        { icon: "users", label: lang === "it" ? "Partecipanti" : "Participants", value: t(privateParty, lang) },
        { icon: "check", label: lang === "it" ? "Tipo di barca" : "Boat type", value: boat },
        { icon: "pin", label: lang === "it" ? "Porti" : "Ports", value: place },
      ],
      included: inclusions.map((item) => item.label),
      notIncluded: [],
      itinerary: tour.steps.map((step) => t(step.title, lang)),
      options: [],
      notes: [],
      other: [],
    },
    detail: {
      badge: boat,
      sourceUrl: `/boat-tours/${tour.slug}`,
      title,
      duration: t(tour.duration, lang),
      participants: t(privateParty, lang),
      departure: place,
      departures: [place],
      gallery,
      intro: t(tour.intro, lang),
      dayTitle: lang === "it" ? "Itinerario" : "Itinerary",
      programme: tour.steps.map((step) => ({
        time: step.time ? t(step.time, lang) : undefined,
        title: t(step.title, lang),
        text: step.text ? t(step.text, lang) : undefined,
      })),
      programmeNote: tour.note[lang] || undefined,
      tasteText: t(tour.lunch, lang),
      includedLong: inclusions.map((item) => item.label).join(", "),
      inclusions,
      meetingAddress: t(port, lang),
      meetingTime: t(tour.meetingTime, lang),
      meetingQuery: tour.slug === "costa-di-baunei-tour" ? t(port, lang) : undefined,
    },
  };
}

export function luuxCatalogueCards(lang: Lang): ImportedCatalogueCard[] {
  return TOURS.flatMap((tour) => {
    const card = luuxExperienceCard(tour.slug, lang);
    if (!card) return [];
    return [{
      id: card.id || `boat--${tour.slug}`,
      title: card.title,
      description: card.body.lead || "",
      image: card.image || "",
      imageSrcSet: undefined,
      href: `/boat-tours/${tour.slug}`,
      boats: ["Motorboat" as const],
      departure: place,
      locations: [place],
      duration: t(tour.duration, lang),
      capacity: t(privateParty, lang),
    }];
  });
}
