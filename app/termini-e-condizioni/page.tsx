import type { Metadata } from "next";
import { pageMeta } from "../seo";
import { SiteHeader } from "../SiteHeader";
import { SiteFooter } from "../SiteFooter";
import { FloatingActions } from "../FloatingActions";
import "./terms.css";

export const metadata: Metadata = pageMeta({
  title: "Terms and conditions | Sardinia Discovery Travels",
  description: "Terms and conditions of Sardinia Discovery Travels.",
  path: "/termini-e-condizioni",
});

export default function TermsPage() {
  return (
    <>
      <SiteHeader />
      <div id="smooth-wrapper">
        <div id="smooth-content">
          <main className="terms">
            <header className="terms-head">
              <h1>TERMS AND CONDITIONS</h1>
            </header>
            <div className="terms-layout">
              <nav className="terms-index" aria-label="On this page">
                <a href="#key-points">Key points</a>
                <a href="#booking">1. Booking</a>
                <a href="#prices">2. Prices and payment</a>
                <a href="#cancellations">3. Cancellations and refunds</a>
                <a href="#liability">4. Our liability</a>
                <a href="#health">5. Health and safety</a>
                <a href="#weather">6. Weather</a>
                <a href="#minors">7. Minors</a>
                <a href="#transfers">8. Transfers</a>
                <a href="#complaints">9. Complaints</a>
                <a href="#privacy">10. Privacy</a>
                <a href="#law">11. Governing law</a>
                <a href="#changes">12. Changes and acceptance</a>
              </nav>
            <article className="terms-doc">
              <hr className="terms-rule" />

              <h2 id="key-points">Key Points</h2>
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
              <hr className="terms-rule" />

              <h2 id="booking">1. Booking</h2>
              <ul>
                <li>A booking is confirmed when you accept these Terms, provide details for all Passengers, pay the deposit or full amount, and receive our written confirmation.</li>
                <li>Book at least 7 days ahead, subject to availability.</li>
                <li>Changes must be requested and confirmed in writing.</li>
              </ul>

              <h2 id="prices">2. Prices and Payment</h2>
              <ul>
                <li>Prices are per person unless stated otherwise, and are in EUR.</li>
                <li>A deposit is due at booking. The balance is due 15 days before the service.</li>
                <li>Card payments include a 3% processing fee on the deposit and balance.</li>
                <li>If payment is late, we may cancel the booking and keep the deposit.</li>
              </ul>

              <h2 id="cancellations">3. Cancellations and Refunds</h2>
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

              <h2 id="liability">4. Our Liability</h2>
              <ul>
                <li>Our total liability is limited to the price of the service you actually paid.</li>
                <li>We are not liable for indirect losses, such as lost profits, lost enjoyment, or emotional distress.</li>
                <li>We are not responsible for events beyond our control, such as weather, strikes, government restrictions, or pandemics.</li>
                <li>We are liable only for direct damages caused by our gross negligence or willful misconduct.</li>
                <li>Claims must be submitted in writing within 90 days of the service.</li>
                <li>Our civil liability insurance does not cover medical costs, trip cancellation, lost baggage, or evacuation. We strongly recommend personal travel insurance.</li>
              </ul>

              <h2 id="health">5. Health and Safety</h2>
              <ul>
                <li>You confirm that you and all Passengers are fit for the booked services.</li>
                <li>Tell us before booking about heart conditions, balance disorders, mobility limits, breathing conditions, allergies, pregnancy, or recent surgery.</li>
                <li>Follow crew and guide instructions at all times, and wear life jackets when directed.</li>
                <li>Prohibited: illegal drugs, excessive alcohol, violent or disruptive behavior, unauthorized swimming or diving, and smoking outside designated areas.</li>
                <li>No pets on boats. Only small hand baggage is allowed on board.</li>
              </ul>

              <h2 id="weather">6. Weather</h2>
              <ul>
                <li>The Captain or service provider decides whether conditions are safe.</li>
                <li>Tours may go ahead in cloudy or lightly rainy weather if safety is not affected.</li>
              </ul>

              <h2 id="minors">7. Minors</h2>
              <ul>
                <li>Anyone under 18 must be accompanied by a responsible adult, who is fully responsible for supervision.</li>
              </ul>

              <h2 id="transfers">8. Transfers</h2>
              <ul>
                <li>The driver waits 45 minutes free of charge. Extra charges apply after that.</li>
                <li>Allow at least 2 hours for international flight connections and 1 hour for domestic ones.</li>
                <li>Confirm transfers 48 hours in advance.</li>
              </ul>

              <h2 id="complaints">9. Complaints</h2>
              <ul>
                <li>Report problems to our staff immediately, during the service if possible.</li>
                <li>
                  Send formal complaints in writing within 10 days after the service, to <a href="mailto:info@sardiniadiscoverytravels.com">info@sardiniadiscoverytravels.com</a>or <a href="mailto:claudioalias@pec.it">claudioalias@pec.it</a>.
                </li>
                <li>We confirm receipt within 5 business days and reply within 30 days.</li>
              </ul>

              <h2 id="privacy">10. Privacy</h2>
              <ul>
                <li>We process personal data under the EU General Data Protection Regulation (GDPR) to manage bookings and meet legal obligations.</li>
                <li>Marketing messages are sent only with your consent.</li>
                <li>Privacy requests: <a href="mailto:info@sardiniadiscoverytravels.com">info@sardiniadiscoverytravels.com</a> (reply within 30 days).</li>
              </ul>

              <h2 id="law">11. Governing Law and Courts</h2>
              <ul>
                <li>Disputes fall under the jurisdiction of the courts of Tempio Pausania, Sardinia, Italy.</li>
              </ul>

              <h2 id="changes">12. Changes and Acceptance</h2>
              <ul>
                <li>We may update these Terms. Changes take effect 30 days after publication on our website, and apply only to new bookings.</li>
                <li>By booking, you accept these Terms.</li>
                <li>These Terms are provided in English only.</li>
              </ul>

              <hr className="terms-rule" />
              <p className="terms-sign">Agency Representative: Claudio Alias ______________________</p>
              <p className="terms-sign">Client Signature: ______________________</p>
              <p className="terms-sign">Date: __________</p>
            </article>
            </div>
          </main>
          <SiteFooter />
        </div>
      </div>
      <FloatingActions />
    </>
  );
}
