"use client";

import { useSiteLang } from "./siteLang";
import { StockMark } from "./stock/StockLabel";

export function SiteFooter() {
  const it = useSiteLang() === "it";
  return (
        <footer id="main-footer" className="site-footer" aria-label="Footer">
          <div className="site-footer-main">
            <div className="site-footer-left">
              <img
                className="site-footer-logo"
                src="/sardinia-logo.png"
                alt="Sardinia Discovery Travels"
                loading="lazy"
                decoding="async"
              />
              <nav className="site-footer-nav" aria-label="Footer navigation">
                <a href="/">{it ? "Esplora" : "Explore"}</a>
                <a href="/#experiences">{it ? "Esperienze" : "Experiences"}</a>
                <a href="/destinations/north-sardinia">{it ? "Nord della Sardegna" : "North Sardinia"}</a>
                <a href="/pacchetti">{it ? "Pacchetti" : "Packages"}</a>
                <a href="/about">{it ? "Chi siamo" : "About"}</a>
                <a href="/contact">{it ? "Contatti" : "Contact"}</a>
              </nav>
              <p>
                {it
                  ? "Viaggi su misura in Sardegna, scoperte private e momenti sull'isola, al tuo ritmo."
                  : "Tailor-made Sardinia journeys, private discoveries, and island moments shaped around your rhythm."}
              </p>
              <div className="site-footer-socials" aria-label="Social links">
                <a href="/#faq">FAQ</a>
              </div>
            </div>

            <div className="site-footer-links" aria-label="Footer pages">
              <a href="/off-road">4x4 Off Road</a>
              <a href="/private-transfers">{it ? "Trasferimenti privati" : "Private Transfers"}</a>
              <a href="/hotels">{it ? "Hotel" : "Hotels"}</a>
            </div>
          </div>

          <div className="site-footer-business" aria-label="Business and insurance information">
            <p>REVO Speciality LiabilityXTravel Agencies N.OX00052607 | Allianz Enterprise RC N.506336849</p>
            <p>Sardinia Discovery Travels di Claudio Alias | P.IVA 03012880906 | Cod.Fisc LSACLD95H16L093P | Via Giovanni XXIII 2/a, 07029 Tempio Pausania, Sassari | Bacino SUAP Tempio Pausania N. Protocollo 4894</p>
          </div>

          <div className="site-footer-bottom">
            <p>© 2026 Sardinia Discovery Travels</p>
          </div>

          <div className="site-footer-photo">
          <img
            className="site-footer-image"
            src="https://images.unsplash.com/photo-1609503888208-3cea9d5877c2?auto=format&fit=crop&w=2560&q=85"
            alt="Boat on turquoise water in Sardinia’s La Maddalena archipelago"
            loading="lazy"
            decoding="async"
          />
          <StockMark src="https://images.unsplash.com/photo-1609503888208-3cea9d5877c2?auto=format&fit=crop&w=2560&q=85" corner="right" />
          </div>
        </footer>
  );
}
