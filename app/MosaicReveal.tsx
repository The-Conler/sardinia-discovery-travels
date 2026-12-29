"use client";

import { useEffect, useRef } from "react";
import { mosaicRevealScroll } from "./mosaicRevealScroll";
import { StockMark } from "./stock/StockLabel";
import "./mosaic-reveal.css";

export type MosaicImg = { src: string; w: number; h: number; alt: string };
type Img = MosaicImg;
export type MosaicImages = { top: Img[]; middleLeft: Img; featured: Img; middleRight: Img; bottom: Img[] };
const M = "/experiences/mosaic/";
const top: Img[] = [
  { src: M + "tl-goloritze-cove.webp", w: 1600, h: 900, alt: "Turquoise water and white pebbles at Cala Goloritzè, Baunei" },
  { src: M + "tr-mariolu-cliffs.webp", w: 1600, h: 1200, alt: "Limestone cliffs dropping into clear sea at Cala Mariolu" },
];
const middleLeft: Img = { src: M + "ml-spiaggia-rosa.webp", w: 1200, h: 1601, alt: "Pink sand and granite rocks of Spiaggia Rosa on Budelli island" };
const featured: Img = { src: M + "featured-goloritze-from-sea.webp", w: 2400, h: 1600, alt: "Cala Goloritzè and its limestone spire seen from a boat on bright blue water, Baunei coast" };
const middleRight: Img = { src: M + "mr-brandinchi.webp", w: 1600, h: 1064, alt: "Shallow turquoise lagoon at Cala Brandinchi with Tavolara island behind" };
const bottom: Img[] = [
  { src: M + "bl-budelli.webp", w: 1600, h: 1065, alt: "Granite rocks and clear water on Budelli in the La Maddalena archipelago" },
  { src: M + "br-mariolu-boats.webp", w: 1600, h: 1027, alt: "Boats anchored in the blue water under the cliffs of Cala Mariolu" },
];

const homeImages: MosaicImages = { top, middleLeft, featured, middleRight, bottom };

const Tile = ({ img, sizes }: { img: Img; sizes: string }) => (
  <div className="tile">
    <img src={img.src} width={img.w} height={img.h} alt={img.alt} loading="lazy" decoding="async" sizes={sizes} />
    <StockMark src={img.src} />
  </div>
);

export function MosaicReveal({ images = homeImages, headline = ["Somewhere to", "slow down."] }: { images?: MosaicImages; headline?: [string, string] } = {}) {
  const { top, middleLeft, featured, middleRight, bottom } = images;
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    if (!ref.current) return;
    let cleanup = () => {};
    let raf = 0;
    let tries = 0;
    let cancelled = false;
    const w = window as unknown as {
      gsap?: unknown;
      ScrollTrigger?: { refresh: () => void };
    };
    const startScroll = () => {
      if (cancelled || !ref.current) return;
      if (window.matchMedia("(max-width: 767px)").matches) {
        cleanup = mosaicRevealScroll(ref.current);
        return;
      }
      if (!(w.gsap && w.ScrollTrigger)) {
        if (tries++ < 180) raf = requestAnimationFrame(startScroll);
        return;
      }
      cleanup = mosaicRevealScroll(ref.current);
      w.ScrollTrigger.refresh();
    };
    startScroll();
    const refresh = () => w.ScrollTrigger?.refresh();
    window.addEventListener("load", refresh);
    document.fonts?.ready.then(refresh).catch(() => {});
    let lastH = 0;
    let timer: ReturnType<typeof setTimeout> | undefined;
    const content = document.getElementById("smooth-content") ?? document.body;
    const ro = new ResizeObserver(() => {
      const h = content.offsetHeight;
      if (Math.abs(h - lastH) < 2) return;
      lastH = h;
      clearTimeout(timer);
      timer = setTimeout(refresh, 160);
    });
    ro.observe(content);
    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
      cleanup();
      ro.disconnect();
      clearTimeout(timer);
      window.removeEventListener("load", refresh);
    };
  }, []);

  return (
    <section className="mosaic-reveal" data-mosaic-reveal ref={ref} aria-label={headline.join(" ")}>
      <div className="camera">
        <div className="collage" data-collage>
          <div className="row outer">{top.map((img) => <Tile key={img.src} img={img} sizes="(max-width: 767px) 50vw, 40vw" />)}</div>
          <div className="row">
            <Tile img={middleLeft} sizes="(max-width: 767px) 28vw, 22vw" />
            <div className="tile featured" data-featured>
              <img src={featured.src} width={featured.w} height={featured.h} alt={featured.alt} loading="lazy" decoding="async" sizes="(max-width: 767px) 100vw, 50vw" />
              <StockMark src={featured.src} />
            </div>
            <Tile img={middleRight} sizes="(max-width: 767px) 28vw, 22vw" />
          </div>
          <div className="row outer">{bottom.map((img) => <Tile key={img.src} img={img} sizes="(max-width: 767px) 50vw, 40vw" />)}</div>
        </div>
        <h2 className="headline" data-mosaic-headline>
          <span className="line">{headline[0]}</span>
          <span className="line">{headline[1]}</span>
        </h2>
      </div>
    </section>
  );
}
