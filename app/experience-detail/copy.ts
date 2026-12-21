export function detailCopy(it: boolean) {
  return {
    save: it ? "Salva" : "Save",
    saved: it ? "Salvata" : "Saved",
    share: it ? "Condividi" : "Share",
    onBoard: it ? "Incluso" : "Included",
    needDate: it ? "Scegli una data per verificare la disponibilità." : "Choose a date to check availability.",
    curatedTeam: it ? "Selezionato dal nostro team locale" : "Curated by our local team",
    curatedTeamLead: it ? "Scelto e confermato dagli specialisti in Sardegna a Tempio Pausania" : "Selected and confirmed by Sardinia specialists in Tempio Pausania",
    flexCancel: it ? "Cancellazione flessibile" : "Flexible cancellation",
    requestNow: it ? "Richiedi ora, senza pagamento" : "Request now, no payment",
    requestNowLead: it ? "Verifica la disponibilità e ricevi un preventivo. Oggi non si paga nulla." : "Check availability and receive a tailored quote. Nothing to pay today.",
    itinerary: it ? "Itinerario" : "Itinerary",
    fullDesc: it ? "Descrizione completa" : "Full description",
    seeMore: it ? "Mostra di più" : "See more",
    seeLess: it ? "Mostra meno" : "See less",
    includes: it ? "Cosa include" : "Includes",
    unsuitable: it ? "Non adatto a" : "Not suitable for",
    meeting: it ? "Punto d'incontro" : "Meeting point",
    important: it ? "Informazioni importanti" : "Important information",
    bookBox: it ? "Scegli partecipanti, data e lingua" : "Select participants, date and language",
    tailored: it ? "Preventivo su misura" : "Tailored quote",
    cancelShared: it ? "Tour condiviso: rimborso intero fino a 48 ore prima della partenza" : "Shared tour: full refund up to 48 hours before departure",
    cancelStandard: it ? "Rimborso intero, meno il 3%, se cancelli più di 14 giorni prima" : "Full refund, minus 3%, if you cancel more than 14 days before",
    copied: it ? "Link copiato" : "Link copied",
    photos: it ? "foto" : "photos",
    about: it ? "Informazioni sull’attività" : "About this activity",
    highlights: it ? "In evidenza" : "Highlights",
    overview: it ? "Panoramica" : "Overview",
    included: it ? "Cosa include" : "What's included",
    includedHead: it ? "Incluso" : "Included",
    excludedHead: it ? "Non incluso" : "Not included",
    expect: it ? "Cosa aspettarsi" : "What to expect",
    departure: it ? "Partenza e rientro" : "Departure and return",
    depart: it ? "Partenza" : "Departure",
    ret: it ? "Rientro" : "Return",
    curated: it ? "Selezionato in loco, su misura per il tuo viaggio" : "Curated locally, tailored to your trip",
    curatedLead: it
      ? "Sardinia Discovery Travels organizza questa esperienza come parte del tuo soggiorno. Scrivici e prepariamo il resto del viaggio."
      : "Sardinia Discovery Travels arranges this experience as part of your stay. Write to us and we will shape the rest of the trip.",
    plan: it ? "Pianifica il viaggio in Sardegna →" : "Plan your Sardinia trip →",
    extra: it ? "Informazioni utili e cosa portare" : "Additional info & what to bring",
    bring: it ? "Cosa portare" : "What to bring",
    know: it ? "Da sapere" : "Good to know",
    cancel: it ? "Politica di cancellazione" : "Cancellation policy",
    cancelLead: it
      ? "Le cancellazioni seguono i Termini e condizioni del sito."
      : "Cancellations follow the site Terms and conditions.",
    cancelRows: it
      ? [
          ["Più di 14 giorni", "Rimborso intero, meno il 3% di commissione"],
          ["Da 3 a 14 giorni", "50%"],
          ["Meno di 3 giorni o mancata presentazione", "Nessun rimborso"],
        ]
      : [
          ["More than 14 days", "Full refund, minus the 3% processing fee"],
          ["3 to 14 days", "50%"],
          ["Less than 3 days or no-show", "None"],
        ],
    cancelBoatRows: it
      ? [
          ["Tour privato, più di 7 giorni", "Rimborso intero"],
          ["Tour condiviso, più di 48 ore", "Rimborso intero"],
          ["Tour condiviso, da 24 a 48 ore", "50%"],
          ["Tour condiviso, meno di 24 ore", "Nessun rimborso"],
        ]
      : [
          ["Private tour, more than 7 days", "Full refund"],
          ["Shared tour, more than 48 hours", "Full refund"],
          ["Shared tour, 24 to 48 hours", "50%"],
          ["Shared tour, under 24 hours", "None"],
        ],
    cancelNotes: it
      ? [
          "Se cancelliamo noi per meteo, mare, poche prenotazioni, problemi tecnici o forza maggiore, rimborso intero o nuova data senza costi.",
          "I rimborsi sono pagati entro 7 giorni lavorativi sul metodo di pagamento originale.",
        ]
      : [
          "If we cancel for weather, sea conditions, too few bookings, technical problems, or force majeure, you receive a full refund or free rescheduling.",
          "Refunds are paid within 7 business days to the original payment method.",
        ],
    cancelBoatNotes: it
      ? [
          "Tour in barca privati: rimborso intero se cancellati più di 7 giorni prima.",
          "Tour in barca condivisi: rimborso intero più di 48 ore prima; 50% tra 24 e 48 ore; nessun rimborso sotto le 24 ore.",
          "Se cancelliamo noi per meteo, mare, poche prenotazioni, problemi tecnici o forza maggiore, rimborso intero o nuova data senza costi.",
        ]
      : [
          "Private boat tours: full refund if cancelled more than 7 days before.",
          "Shared boat tours: full refund more than 48 hours before; 50% between 24 and 48 hours; none under 24 hours.",
          "If we cancel for weather, sea conditions, too few bookings, technical problems, or force majeure, you receive a full refund or free rescheduling.",
        ],
    terms: it ? "Leggi i termini" : "Read the terms",
    request: it ? "Richiedi disponibilità" : "Request availability",
    requestLead: it ? "Dicci la data e ti confermiamo i posti." : "Tell us the date and we will confirm the places.",
    check: it ? "Verifica disponibilità →" : "Check availability →",
    barCheck: it ? "Disponibilità →" : "Check availability →",
    barSub: it ? "Su misura · Cancell. flessibile" : "Tailored quote · Free cancel",
    basket: it ? "Aggiungi al basket del viaggio" : "Add to my trip basket",
    basketOn: it ? "Nel basket del viaggio" : "In my trip basket",
    trust: it
      ? ["La richiesta non è una prenotazione confermata.", "Ti rispondiamo con disponibilità e dettagli.", "Nessun pagamento in questa pagina."]
      : ["This request is not a confirmed booking.", "We reply with availability and the details.", "No payment is taken on this page."],
    close: it ? "Chiudi" : "Close",
    prev: it ? "Foto precedente" : "Previous photo",
    next: it ? "Foto successiva" : "Next photo",
  };
}

const PARTNERS = /\b(AM Service|Nadir|Sardinia Exploring|Sardinia Slow Experience|Mani in Pasta)\b/gi;

export function publicText(value: string) {
  return value.replace(PARTNERS, "").replace(/\s{2,}/g, " ").trim();
}
