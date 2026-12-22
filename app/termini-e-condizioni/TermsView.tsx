"use client";

import { useEffect, useState } from "react";
import { useSiteLang } from "../siteLang";

const SECTIONS = [
  { id: "key-points", en: "Key points", it: "Punti chiave" },
  { id: "booking", en: "1. Booking", it: "1. Prenotazione" },
  { id: "prices", en: "2. Prices and payment", it: "2. Prezzi e pagamento" },
  { id: "cancellations", en: "3. Cancellations and refunds", it: "3. Cancellazioni e rimborsi" },
  { id: "liability", en: "4. Our liability", it: "4. Responsabilità" },
  { id: "health", en: "5. Health and safety", it: "5. Salute e sicurezza" },
  { id: "weather", en: "6. Weather", it: "6. Meteo" },
  { id: "minors", en: "7. Minors", it: "7. Minori" },
  { id: "transfers", en: "8. Transfers", it: "8. Transfer" },
  { id: "complaints", en: "9. Complaints", it: "9. Reclami" },
  { id: "privacy", en: "10. Privacy", it: "10. Privacy" },
  { id: "law", en: "11. Governing law", it: "11. Legge e foro" },
  { id: "changes", en: "12. Changes and acceptance", it: "12. Modifiche e accettazione" },
] as const;

export function TermsView() {
  const it = useSiteLang() === "it";
  const [current, setCurrent] = useState(SECTIONS[0].id);

  useEffect(() => {
    const heads = SECTIONS.map((section) => document.getElementById(section.id)).filter((node): node is HTMLElement => !!node);
    if (!heads.length) return;
    const mark = () => {
      let id = heads[0].id;
      for (const head of heads) {
        if (head.getBoundingClientRect().top < 140) id = head.id;
      }
      setCurrent(id);
    };
    mark();
    window.addEventListener("scroll", mark, { passive: true, capture: true });
    return () => window.removeEventListener("scroll", mark, true);
  }, []);

  const indexLabel = it ? "In questa pagina" : "On this page";

  return (
    <main className="terms terms-page">
      <header className="terms-open">
        <p className="terms-crumb">
          <a href={it ? "/?lang=it" : "/"}>{it ? "Home" : "Home"}</a>
          <span aria-hidden="true">/</span>
          <span>{it ? "Termini e condizioni" : "Terms and conditions"}</span>
        </p>
        <p className="terms-eyebrow">{it ? "Note legali" : "Legal"}</p>
        <h1>{it ? "Termini e condizioni" : "Terms and conditions"}</h1>
        <p className="terms-lead">These Terms are provided in English only.</p>
      </header>

      <div className="terms-layout">
        <nav className="terms-index acc" aria-label={indexLabel}>
          <input className="acc-toggle" id="terms-toc" type="checkbox" />
          <label className="acc-q" htmlFor="terms-toc">
            {indexLabel}
            <i className="acc-icon is-plus" aria-hidden="true" />
          </label>
          <div className="acc-a">
            <div className="acc-in">
              <div className="acc-body">
                {SECTIONS.map((section) => (
                  <a key={section.id} href={`#${section.id}`} className={current === section.id ? "is-on" : undefined}>
                    {it ? section.it : section.en}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </nav>

        <div className="terms-stack">
          <section className="terms-card" id="key-points" aria-labelledby="key-points-title">
            <h2 id="key-points-title"><span className="terms-num">00</span>Key Points</h2>
            <ul>
              <li>Prices are in euro (EUR).</li>
              <li>Card payments include a 3% processing fee. Bank transfers have no fee.</li>
              <li>Cancel in writing, as early as possible.</li>
              <li>Refunds are paid within 7 business days to your original payment method.</li>
              <li>Arrive 15 minutes early.</li>
              <li>Disclose any health conditions before booking.</li>
              <li>Our liability is limited to the price you paid.</li>
              <li>Disputes go to the courts of Tempio Pausania, Italy.</li>
            </ul>
          </section>

          <section className="terms-card" id="booking" aria-labelledby="booking-title">
            <h2 id="booking-title"><span className="terms-num">01</span>1. Booking</h2>
            <ul>
              <li>A booking is confirmed when you accept these Terms, provide details for all Passengers, pay the deposit or full amount, and receive our written confirmation.</li>
              <li>Book at least 7 days ahead, subject to availability.</li>
              <li>Changes must be requested and confirmed in writing.</li>
            </ul>
          </section>

          <section className="terms-card" id="prices" aria-labelledby="prices-title">
            <h2 id="prices-title"><span className="terms-num">02</span>2. Prices and Payment</h2>
            <ul>
              <li>Prices are per person unless stated otherwise, and are in EUR.</li>
              <li>A deposit is due at booking. The balance is due 15 days before the service.</li>
              <li>Card payments include a 3% processing fee on the deposit and balance.</li>
              <li>If payment is late, we may cancel the booking and keep the deposit.</li>
            </ul>
          </section>

          <section className="terms-card" id="cancellations" aria-labelledby="cancellations-title">
            <h2 id="cancellations-title"><span className="terms-num">03</span>3. Cancellations and Refunds</h2>
            <div>
              <table>
                <thead>
                  <tr>
                    <th>Notice before service</th>
                    <th>Refund</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td>More than 14 days</td>
                    <td>Full, minus 3% processing fee</td>
                  </tr>
                  <tr>
                    <td>3 to 14 days</td>
                    <td>50%</td>
                  </tr>
                  <tr>
                    <td>Less than 3 days or no-show</td>
                    <td>None</td>
                  </tr>
                </tbody>
              </table>
              <ul>
                <li>Private boat tours: full refund if cancelled more than 7 days before.</li>
                <li>Shared boat tours: full refund more than 48 hours before; 50% between 24 and 48 hours; none under 24 hours.</li>
                <li>We cancel (weather, sea conditions, too few bookings, technical problems, force majeure): you receive a full refund or free rescheduling.</li>
                <li>Refunds are paid within 7 business days to the original payment method.</li>
              </ul>
            </div>
          </section>

          <section className="terms-card" id="liability" aria-labelledby="liability-title">
            <h2 id="liability-title"><span className="terms-num">04</span>4. Our Liability</h2>
            <ul>
              <li>Our total liability is limited to the price of the service you actually paid.</li>
              <li>We are not liable for indirect losses, such as lost profits, lost enjoyment, or emotional distress.</li>
              <li>We are not responsible for events beyond our control, such as weather, strikes, government restrictions, or pandemics.</li>
              <li>We are liable only for direct damages caused by our gross negligence or willful misconduct.</li>
              <li>Claims must be submitted in writing within 90 days of the service.</li>
              <li>Our civil liability insurance does not cover medical costs, trip cancellation, lost baggage, or evacuation. We strongly recommend personal travel insurance.</li>
            </ul>
          </section>

          <section className="terms-card" id="health" aria-labelledby="health-title">
            <h2 id="health-title"><span className="terms-num">05</span>5. Health and Safety</h2>
            <ul>
              <li>You confirm that you and all Passengers are fit for the booked services.</li>
              <li>Tell us before booking about heart conditions, balance disorders, mobility limits, breathing conditions, allergies, pregnancy, or recent surgery.</li>
              <li>Follow crew and guide instructions at all times, and wear life jackets when directed.</li>
              <li>Prohibited: illegal drugs, excessive alcohol, violent or disruptive behavior, unauthorized swimming or diving, and smoking outside designated areas.</li>
              <li>No pets on boats. Only small hand baggage is allowed on board.</li>
            </ul>
          </section>

          <section className="terms-card" id="weather" aria-labelledby="weather-title">
            <h2 id="weather-title"><span className="terms-num">06</span>6. Weather</h2>
            <ul>
              <li>The Captain or service provider decides whether conditions are safe.</li>
              <li>Tours may go ahead in cloudy or lightly rainy weather if safety is not affected.</li>
            </ul>
          </section>

          <section className="terms-card" id="minors" aria-labelledby="minors-title">
            <h2 id="minors-title"><span className="terms-num">07</span>7. Minors</h2>
            <ul>
              <li>Anyone under 18 must be accompanied by a responsible adult, who is fully responsible for supervision.</li>
            </ul>
          </section>

          <section className="terms-card" id="transfers" aria-labelledby="transfers-title">
            <h2 id="transfers-title"><span className="terms-num">08</span>8. Transfers</h2>
            <ul>
              <li>The driver waits 45 minutes free of charge. Extra charges apply after that.</li>
              <li>Allow at least 2 hours for international flight connections and 1 hour for domestic ones.</li>
              <li>Confirm transfers 48 hours in advance.</li>
            </ul>
          </section>

          <section className="terms-card" id="complaints" aria-labelledby="complaints-title">
            <h2 id="complaints-title"><span className="terms-num">09</span>9. Complaints</h2>
            <ul>
              <li>Report problems to our staff immediately, during the service if possible.</li>
              <li>
                Send formal complaints in writing within 10 days after the service, to <a href="mailto:info@sardiniadiscoverytravels.com">info@sardiniadiscoverytravels.com</a> or <a href="mailto:claudioalias@pec.it">claudioalias@pec.it</a>.
              </li>
              <li>We confirm receipt within 5 business days and reply within 30 days.</li>
            </ul>
          </section>

          <section className="terms-card" id="privacy" aria-labelledby="privacy-title">
            <h2 id="privacy-title"><span className="terms-num">10</span>10. Privacy</h2>
            <ul>
              <li>We process personal data under the EU General Data Protection Regulation (GDPR) to manage bookings and meet legal obligations.</li>
              <li>Marketing messages are sent only with your consent.</li>
              <li>Privacy requests: <a href="mailto:info@sardiniadiscoverytravels.com">info@sardiniadiscoverytravels.com</a> (reply within 30 days).</li>
            </ul>
          </section>

          <section className="terms-card" id="law" aria-labelledby="law-title">
            <h2 id="law-title"><span className="terms-num">11</span>11. Governing Law and Courts</h2>
            <ul>
              <li>Disputes fall under the jurisdiction of the courts of Tempio Pausania, Sardinia, Italy.</li>
            </ul>
          </section>

          <section className="terms-card" id="changes" aria-labelledby="changes-title">
            <h2 id="changes-title"><span className="terms-num">12</span>12. Changes and Acceptance</h2>
            <ul>
              <li>We may update these Terms. Changes take effect 30 days after publication on our website, and apply only to new bookings.</li>
              <li>By booking, you accept these Terms.</li>
              <li>These Terms are provided in English only.</li>
            </ul>
          </section>

          <section className="terms-card terms-signoff" aria-label="Signatures">
            <h2><span className="terms-num">—</span>{it ? "Firme" : "Signatures"}</h2>
            <div>
              <p className="terms-sign">Agency Representative: Claudio Alias ______________________</p>
              <p className="terms-sign">Client Signature: ______________________</p>
              <p className="terms-sign">Date: __________</p>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
