"use client";

import { useSiteLang } from "../siteLang";

export function LegalView({ kind }: { kind: "privacy" | "cookie" }) {
  const it = useSiteLang() === "it";
  const privacy = kind === "privacy";
  return (
    <main className="terms">
      <div className="terms-open">
        <p className="terms-eyebrow">{privacy ? (it ? "Privacy" : "Privacy") : (it ? "Cookie" : "Cookies")}</p>
        <h1>{privacy ? (it ? "Informativa sulla privacy" : "Privacy Policy") : (it ? "Informativa sui cookie" : "Cookie Policy")}</h1>
      </div>
      <div className="terms-body">
        <p>
          {it
            ? "Titolare del trattamento: Sardinia Discovery Travels di Claudio Alias, P.IVA 03012880906, Via Giovanni XXIII 2/a, 07029 Tempio Pausania (SS)."
            : "Data controller: Sardinia Discovery Travels di Claudio Alias, VAT 03012880906, Via Giovanni XXIII 2/a, 07029 Tempio Pausania (SS)."}
        </p>
        <p>
          {it ? "Email: " : "Email: "}
          <a href="mailto:info@sardiniadiscoverytravels.com">info@sardiniadiscoverytravels.com</a>
          {it ? ". PEC: " : ". PEC: "}
          <a href="mailto:claudioalias@pec.it">claudioalias@pec.it</a>
          {it ? ". Telefono: " : ". Phone: "}
          <a href="tel:+393758474768">+39 375 847 4768</a>.
        </p>
        {privacy ? (
          <>
            <h2>{it ? "Dati trattati" : "Data we process"}</h2>
            <p>
              {it
                ? "Trattiamo i dati che ci invii per rispondere a richieste di viaggio, disponibilità e informazioni. Usiamo questi dati solo per gestire la richiesta e per gli obblighi di legge."
                : "We process the details you send us to answer trip, availability and information requests. We use this data only to handle the request and to meet legal duties."}
            </p>
            <h2>{it ? "Diritti" : "Your rights"}</h2>
            <p>
              {it
                ? "Puoi chiedere accesso, rettifica, cancellazione o limitazione scrivendo a info@sardiniadiscoverytravels.com. Rispondiamo entro 30 giorni."
                : "You can ask for access, correction, deletion or restriction by writing to info@sardiniadiscoverytravels.com. We reply within 30 days."}
            </p>
          </>
        ) : (
          <>
            <h2>{it ? "Cookie usati ora" : "Cookies used now"}</h2>
            <p>
              {it
                ? "Il sito usa solo cookie tecnici necessari al funzionamento, come la lingua scelta e la selezione di viaggio salvata sul dispositivo."
                : "The site uses only technical cookies needed to work, such as the chosen language and the trip selection saved on the device."}
            </p>
            <h2>{it ? "Dichiarazione Cookiebot" : "Cookiebot declaration"}</h2>
            <div id="cookiebot-declaration" data-cookiebot-slot="launch">
              <p>
                {it
                  ? "Spazio riservato alla dichiarazione Cookiebot. Lo script Cookiebot non è attivo in questa versione."
                  : "Placeholder for the Cookiebot declaration. The Cookiebot script is not active in this version."}
              </p>
            </div>
          </>
        )}
      </div>
    </main>
  );
}
