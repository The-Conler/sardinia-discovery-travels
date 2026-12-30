// Reviews reused verbatim from the homepage block (public/google-reviews/reviews.js).
// The homepage has no real Google reviews URL yet (GOOGLE_REVIEWS_URL = '#'); update both places together.
import { LiquidArrowButton } from "./LiquidArrowButton";
import { StockMark } from "../stock/StockLabel";
import { UiStar } from "../UiGlyph";

const GOOGLE_REVIEWS_URL = "#";

type Review = { initials: string; name: string; stars: number; date: string; quote: string };
const renee: Review = { initials: "RW", name: "Renee Williams", stars: 5, date: "", quote: "This boat tour was, without question, one of the highlights of our trip." };
const katelyn: Review = { initials: "KH", name: "Katelyn Hill", stars: 5, date: "3 months ago", quote: "The crew was so accommodating and they did a great job of taking us to the most beautiful and uncrowded locations. The catamaran was amazing and so comfortable." };
const april: Review = { initials: "AA", name: "April Arnone", stars: 5, date: "2 months ago", quote: "My husband and I had such a wonderful, private, sailboat experience! Our Captain was friendly, personable, and knowledgeable. Great experience from start to finish!" };
const lisa: Review = { initials: "LZ", name: "Lisa Zeno", stars: 5, date: "2 months ago", quote: "I cannot recommend Claudio and Sardinia Discovery Travels enough!" };
const joseph: Review = { initials: "JC", name: "Joseph Costa", stars: 5, date: "11 months ago", quote: "The boat excursions we did to beautiful islands and caves were so much fun." };

const GoogleG = () => (
  <svg viewBox="0 0 48 48" width="14" height="14" aria-hidden="true" focusable="false">
    <path fill="#EA4335" d="M24 9.5c3.54 0 6.71 1.22 9.21 3.6l6.85-6.85C35.9 2.38 30.47 0 24 0 14.62 0 6.51 5.38 2.56 13.22l7.98 6.19C12.43 13.72 17.74 9.5 24 9.5Z" />
    <path fill="#4285F4" d="M46.98 24.55c0-1.57-.15-3.09-.38-4.55H24v9.02h12.94c-.58 2.96-2.26 5.48-4.78 7.18l7.73 6C44.4 38.02 46.98 31.85 46.98 24.55Z" />
    <path fill="#FBBC05" d="M10.53 28.59A14.4 14.4 0 0 1 9.75 24c0-1.59.27-3.13.78-4.59l-7.98-6.19A23.9 23.9 0 0 0 0 24c0 3.87.93 7.53 2.56 10.78l7.97-6.19Z" />
    <path fill="#34A853" d="M24 48c6.48 0 11.93-2.13 15.91-5.8l-7.73-6c-2.15 1.45-4.92 2.3-8.18 2.3-6.26 0-11.57-4.22-13.47-9.91l-7.98 6.19C6.51 42.62 14.62 48 24 48Z" />
  </svg>
);

const Who = ({ r }: { r: Review }) => (
  <div className="brev-who">
    <span className="brev-avatar" aria-hidden="true">{r.initials}</span>
    <div>
      <strong>{r.name}</strong>
      <span className="brev-meta"><GoogleG /> Google review <span className="brev-stars" role="img" aria-label={`${r.stars} out of 5 stars`}>{Array.from({ length: r.stars }, (_, i) => <UiStar key={i} />)}</span>{r.date ? ` · ${r.date}` : ""}</span>
    </div>
  </div>
);

const TextCard = ({ r }: { r: Review }) => (
  <a className="brev-card brev-text" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
    <Who r={r} />
    <p>&ldquo;{r.quote}&rdquo;</p>
  </a>
);

const PhotoCard = ({ r, img, alt }: { r: Review; img: string; alt: string }) => (
  <a className="brev-card brev-photo" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">
    <img src={img} alt={alt} loading="lazy" />
    <StockMark src={img} />
    <Who r={r} />
    <p>&ldquo;{r.quote}&rdquo;</p>
  </a>
);

export function BoatReviews() {
  if (!GOOGLE_REVIEWS_URL || GOOGLE_REVIEWS_URL === "#") return null;
  return (
    <section className="brev" aria-labelledby="brev-title">
      <div className="brev-head">
        <div>
          <h2 id="brev-title">Guests who found their stretch of coast</h2>
          <p>Real Google reviews from our guests.</p>
        </div>
        <LiquidArrowButton href={GOOGLE_REVIEWS_URL}>See more reviews</LiquidArrowButton>
      </div>
      <div className="brev-grid">
        <div className="brev-col">
          <PhotoCard r={renee} img="/experiences/boat-types/catamaran.webp" alt="White catamaran on turquoise water" />
          <TextCard r={katelyn} />
        </div>
        <div className="brev-col">
          <TextCard r={april} />
          <PhotoCard r={lisa} img="/experiences/boat-mosaic/maddalena.webp" alt="Boats anchored in turquoise water in the La Maddalena archipelago" />
        </div>
        <div className="brev-col">
          <PhotoCard r={joseph} img="/experiences/boat-mosaic/baunei.webp" alt="Clear turquoise water at Cala Goloritzè on the Baunei coast" />
        </div>
      </div>
    </section>
  );
}
