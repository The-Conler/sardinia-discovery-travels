"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { LONGEVITY_PHOTOS, longevitySrc, type LongevityPhoto } from "./longevityPhotos";
import "./longevity-gallery.css";

export function LongevityGallery({ it, headingId = "lg-gallery-title" }: { it: boolean; headingId?: string }) {
  const [open, setOpen] = useState<number | null>(null);
  const photo = open == null ? null : LONGEVITY_PHOTOS[open];

  useEffect(() => {
    if (open == null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") setOpen((current) => (current == null ? current : (current + 1) % LONGEVITY_PHOTOS.length));
      if (event.key === "ArrowLeft") setOpen((current) => (current == null ? current : (current - 1 + LONGEVITY_PHOTOS.length) % LONGEVITY_PHOTOS.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section className="lg-gallery" aria-labelledby={headingId}>
      <h2 id={headingId}>{it ? "Galleria" : "Gallery"}</h2>
      <p>{it ? "Le fotografie del viaggio nella Blue Zone, dal bosco di Santa Barbara ai laboratori e agli incontri." : "Photographs from the Blue Zone journey, from the Santa Barbara forest to the workshops and local encounters."}</p>
      <div className="lg-gallery-grid">
        {LONGEVITY_PHOTOS.map((item, index) => (
          <figure key={item.filename} className={index > 3 ? "is-extra" : undefined}>
            <button type="button" onClick={() => setOpen(index)} aria-label={index === 3 && LONGEVITY_PHOTOS.length > 4 ? (it ? `Apri la galleria, altre ${LONGEVITY_PHOTOS.length - 4} foto` : `Open gallery, ${LONGEVITY_PHOTOS.length - 4} more photos`) : (it ? item.alt_it : item.alt_en)}>
              <img
                src={longevitySrc(item.filename)}
                alt={it ? item.alt_it : item.alt_en}
                width={item.width}
                height={item.height}
                loading="lazy"
                decoding="async"
              />
              {index === 3 && LONGEVITY_PHOTOS.length > 4 ? <span className="lg-gallery-more">+{LONGEVITY_PHOTOS.length - 4}</span> : null}
            </button>
          </figure>
        ))}
      </div>
      {photo ? <LongevityLightbox photo={photo} it={it} onClose={() => setOpen(null)} onStep={(dir) => setOpen((current) => (current == null ? current : (current + dir + LONGEVITY_PHOTOS.length) % LONGEVITY_PHOTOS.length))} /> : null}
    </section>
  );
}

function LongevityLightbox({ photo, it, onClose, onStep }: { photo: LongevityPhoto; it: boolean; onClose: () => void; onStep: (dir: number) => void }) {
  if (typeof document === "undefined") return null;
  return createPortal(
    <div className="lg-lightbox" role="dialog" aria-modal="true" aria-label={it ? photo.alt_it : photo.alt_en} onClick={onClose}>
      <button type="button" className="lg-lightbox-close" onClick={onClose} aria-label={it ? "Chiudi" : "Close"}>×</button>
      <button type="button" className="lg-lightbox-nav is-prev" onClick={(event) => { event.stopPropagation(); onStep(-1); }} aria-label={it ? "Foto precedente" : "Previous photo"}>‹</button>
      <figure onClick={(event) => event.stopPropagation()}>
        <img src={longevitySrc(photo.filename)} alt={it ? photo.alt_it : photo.alt_en} width={photo.width} height={photo.height} decoding="async" />
      </figure>
      <button type="button" className="lg-lightbox-nav is-next" onClick={(event) => { event.stopPropagation(); onStep(1); }} aria-label={it ? "Foto successiva" : "Next photo"}>›</button>
    </div>,
    document.body,
  );
}
