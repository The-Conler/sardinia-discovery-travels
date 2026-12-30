"use client";

import { UiCross, UiChevronLeft, UiChevronRight } from "../UiGlyph";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { LONGEVITY_PHOTOS, longevitySrc } from "./longevityPhotos";
import type { PackagePhoto } from "./packageMedia";
import { packagePhotoFocus, packagePhotoSrcSet } from "./packagePhoto";
import "./longevity-gallery.css";

export function LongevityGallery({ it, headingId = "lg-gallery-title", photos, caption }: { it: boolean; headingId?: string; photos?: PackagePhoto[]; caption?: string }) {
  const gallery = photos?.length ? photos : LONGEVITY_PHOTOS.map((item) => ({ src: longevitySrc(item.filename), alt: it ? item.alt_it : item.alt_en }));
  const [open, setOpen] = useState<number | null>(null);
  const photo = open == null ? null : gallery[open];

  useEffect(() => {
    if (open == null) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(null);
      if (event.key === "ArrowRight") setOpen((current) => (current == null ? current : (current + 1) % gallery.length));
      if (event.key === "ArrowLeft") setOpen((current) => (current == null ? current : (current - 1 + gallery.length) % gallery.length));
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <section className="lg-gallery" aria-labelledby={headingId}>
      <h2 id={headingId}>{it ? "Galleria" : "Gallery"}</h2>
      <p>{caption || (it ? "Le fotografie del viaggio nella Blue Zone, dal bosco di Santa Barbara ai laboratori e agli incontri." : "Photographs from the Blue Zone journey, from the Santa Barbara forest to the workshops and local encounters.")}</p>
      <div className="lg-gallery-grid">
        {gallery.map((item, index) => (
          <figure key={item.src} className={index > 3 ? "is-extra" : undefined}>
            <button type="button" onClick={() => setOpen(index)} aria-label={index === 3 && gallery.length > 4 ? (it ? `Apri la galleria, altre ${gallery.length - 4} foto` : `Open gallery, ${gallery.length - 4} more photos`) : item.alt}>
              <img
                src={item.src}
                srcSet={packagePhotoSrcSet(item.src)}
                sizes={packagePhotoSrcSet(item.src) ? "(max-width: 767px) 46vw, 22vw" : undefined}
                alt={item.alt}
                loading="lazy"
                decoding="async"
                style={packagePhotoFocus(item.src) ? { objectPosition: packagePhotoFocus(item.src) } : undefined}
              />
              {index === 3 && gallery.length > 4 ? <span className="lg-gallery-more">+{gallery.length - 4}</span> : null}
            </button>
          </figure>
        ))}
      </div>
      {photo ? <LongevityLightbox photo={photo} it={it} onClose={() => setOpen(null)} onStep={(dir) => setOpen((current) => (current == null ? current : (current + dir + gallery.length) % gallery.length))} /> : null}
    </section>
  );
}

function LongevityLightbox({ photo, it, onClose, onStep }: { photo: PackagePhoto; it: boolean; onClose: () => void; onStep: (dir: number) => void }) {
  if (typeof document === "undefined") return null;
  return createPortal(
    <div className="lg-lightbox" role="dialog" aria-modal="true" aria-label={photo.alt} onClick={onClose}>
      <button type="button" className="lg-lightbox-close" onClick={onClose} aria-label={it ? "Chiudi" : "Close"}><UiCross /></button>
      <button type="button" className="lg-lightbox-nav is-prev" onClick={(event) => { event.stopPropagation(); onStep(-1); }} aria-label={it ? "Foto precedente" : "Previous photo"}><UiChevronLeft /></button>
      <figure onClick={(event) => event.stopPropagation()}>
        <img src={photo.src} alt={photo.alt} decoding="async" />
      </figure>
      <button type="button" className="lg-lightbox-nav is-next" onClick={(event) => { event.stopPropagation(); onStep(1); }} aria-label={it ? "Foto successiva" : "Next photo"}><UiChevronRight /></button>
    </div>,
    document.body,
  );
}
