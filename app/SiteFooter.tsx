"use client";

import { UiArrow } from "./UiGlyph";

import { useEffect, useRef } from "react";
import { useSiteLang } from "./siteLang";
import { StockMark } from "./stock/StockLabel";
import { isVerticalOnlyResize, lockMobileScrollTrigger, stablePinSpan } from "./scrollTriggerMobile";
import "./footer-2.css";

const FILM = "/footer/closing-coast.webp";

type GsapWindow = Window & {
  gsap?: {
    fromTo: (target: Element, from: object, to: object) => { scrollTrigger?: { kill: () => void } };
    registerPlugin: (...plugins: unknown[]) => void;
    set: (target: Element, vars: object) => void;
  };
  ScrollTrigger?: {
    create: (vars: object) => { kill: () => void };
    getAll: () => { kill: () => void }[];
    refresh: () => void;
  };
  ScrollSmoother?: { get: () => { scrollTo: (n: number, smooth?: boolean) => void } | undefined };
};

function clearColour(value: string) {
  return !value || value === "transparent" || value === "rgba(0, 0, 0, 0)";
}

function opaqueBackground(start: Element | null) {
  let node = start;
  while (node) {
    const colour = getComputedStyle(node).backgroundColor;
    if (!clearColour(colour)) return colour;
    node = node.parentElement;
  }
  return "";
}

function headerHit(node: Element | null) {
  return Boolean(node?.closest("header, .travel-header"));
}

function colourAtPoint(root: Element, x: number, y: number) {
  const nodes = [root, ...root.querySelectorAll("*")];
  let painted = "";
  for (const node of nodes) {
    if (headerHit(node)) continue;
    const box = node.getBoundingClientRect();
    if (x < box.left || x > box.right || y < box.top || y > box.bottom) continue;
    const colour = getComputedStyle(node).backgroundColor;
    if (!clearColour(colour)) painted = colour;
  }
  return painted || opaqueBackground(root);
}

function majorityColour(colours: string[]) {
  const counts = new Map<string, number>();
  for (const colour of colours) {
    if (!colour) continue;
    counts.set(colour, (counts.get(colour) ?? 0) + 1);
  }
  let best = "";
  let bestCount = 0;
  for (const [colour, count] of counts) {
    if (count > bestCount) {
      best = colour;
      bestCount = count;
    }
  }
  return best;
}

function seamColour(footer: HTMLElement) {
  const rect = footer.getBoundingClientRect();
  const previous = footer.previousElementSibling;
  if (!previous) return opaqueBackground(document.body);
  const y = rect.top - 3;
  const colours = [0.08, 0.28, 0.5, 0.72, 0.92].map((frac) => {
    const x = Math.min(window.innerWidth - 2, Math.max(2, rect.left + rect.width * frac));
    if (y >= 0 && y < window.innerHeight) {
      const hit = document.elementFromPoint(x, y);
      if (hit && hit !== footer && !footer.contains(hit) && !headerHit(hit)) {
        const painted = opaqueBackground(hit);
        if (painted) return painted;
      }
    }
    return colourAtPoint(previous, x, y);
  });
  return majorityColour(colours) || opaqueBackground(previous) || opaqueBackground(document.body);
}

function footerSurface(footer: HTMLElement) {
  // The band sits on the footer fill. Read that fill before the fade variable
  // is rewritten, and fall back to the colour already painted above the band.
  const fill = getComputedStyle(footer).backgroundColor;
  if (!clearColour(fill)) return fill;
  return seamColour(footer);
}

export function SiteFooter() {
  const it = useSiteLang() === "it";
  const rootRef = useRef<HTMLElement>(null);
  const plan = it ? "Pianifica il viaggio" : "Plan your trip";
  const line = it
    ? "Viaggi su misura in Sardegna, scoperte private e momenti sull'isola, al tuo ritmo."
    : "Tailor-made Sardinia journeys, private discoveries, and island moments shaped around your rhythm.";
  const explore = [
    { href: "/", label: it ? "Esplora" : "Explore" },
    { href: "/#experiences", label: it ? "Esperienze" : "Experiences" },
    { href: "/destinations/north-sardinia", label: it ? "Nord della Sardegna" : "North Sardinia" },
    { href: "/pacchetti", label: it ? "Pacchetti" : "Packages" },
    { href: "/about", label: it ? "Chi siamo" : "About" },
    { href: "/contact", label: it ? "Contatti" : "Contact" },
  ];
  const pages = [
    { href: "/off-road", label: "4x4 Off Road" },
    { href: "/private-transfers", label: it ? "Trasferimenti privati" : "Private Transfers" },
    { href: "/hotels", label: it ? "Hotel" : "Hotels" },
  ];

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const apply = () => {
      const colour = seamColour(root);
      if (!colour) return;
      root.style.setProperty("--footer-fade-from", colour);
      root.style.setProperty("--footer-fade-to", footerSurface(root) || colour);
    };
    apply();
    const frame = window.requestAnimationFrame(apply);
    const seen = new IntersectionObserver(() => apply(), { threshold: [0, 0.01] });
    seen.observe(root);
    window.addEventListener("resize", apply);
    window.addEventListener("load", apply);
    window.addEventListener("scroll", apply, { passive: true });
    return () => {
      window.cancelAnimationFrame(frame);
      seen.disconnect();
      window.removeEventListener("resize", apply);
      window.removeEventListener("load", apply);
      window.removeEventListener("scroll", apply);
    };
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || getComputedStyle(root).display === "none") return;
    const scene = root.querySelector<HTMLElement>("[data-footer-scene]");
    const film = root.querySelector<HTMLElement>("[data-footer-film]");
    const panel = root.querySelector<HTMLElement>("[data-footer-panel]");
    const callout = root.querySelector<HTMLElement>("[data-footer-callout]");
    const dim = root.querySelector<HTMLElement>("[data-footer-dim]");
    const stage = root.querySelector<HTMLElement>("[data-footer-stage]");
    if (!scene || !film || !panel || !callout || !dim || !stage) return;

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const show = () => {
      scene.classList.add("is-lit");
      panel.dataset.arrive = "done";
    };
    if (reduce) {
      show();
      return;
    }

    let alive = true;
    const cleanups: Array<() => void> = [];
    const fallback = window.setTimeout(show, 2500);

    const tops = root.querySelectorAll<HTMLAnchorElement>("[data-footer-top]");
    const onTop = (event: Event) => {
      event.preventDefault();
      const smoother = (window as GsapWindow).ScrollSmoother?.get();
      if (smoother) smoother.scrollTo(0, true);
      else window.scrollTo({ top: 0, behavior: "smooth" });
    };
    tops.forEach((link) => link.addEventListener("click", onTop));
    cleanups.push(() => tops.forEach((link) => link.removeEventListener("click", onTop)));

    const boot = () => {
      const w = window as GsapWindow;
      if (!alive) return;
      if (!w.gsap || !w.ScrollTrigger) {
        window.requestAnimationFrame(boot);
        return;
      }
      window.clearTimeout(fallback);
      lockMobileScrollTrigger();
      const gsap = w.gsap;
      const ScrollTrigger = w.ScrollTrigger;
      const triggers: { kill: () => void }[] = [];
      const track = (tween: { scrollTrigger?: { kill: () => void } } | { kill: () => void } | undefined) => {
        const st = tween && "scrollTrigger" in tween ? tween.scrollTrigger : tween;
        if (st) triggers.push(st);
      };
      const smoothed = Boolean(root.closest("#smooth-wrapper"));
      if (smoothed) root.classList.add("is-smoothed");

      const phone = window.matchMedia("(max-width: 768px), (pointer: coarse)");
      const pinTravel = stablePinSpan(() => panel.offsetHeight);
      const place = () => {
        // On a phone the panel follows the closing scene in normal flow.
        // A negative margin plus a GSAP pin is what jumps under the iOS toolbar.
        panel.style.marginTop = smoothed && !phone.matches ? `-${panel.offsetHeight}px` : "";
      };
      place();

      if (phone.matches) {
        scene.classList.add("is-lit");
        panel.dataset.arrive = "done";
        const viewH = () => Math.round(window.visualViewport?.height || window.innerHeight);
        const syncScene = () => {
          scene.style.height = `${viewH()}px`;
          scene.style.maxHeight = `${viewH()}px`;
          root.classList.remove("mosaic-cover");
          root.style.marginTop = "";
        };
        const placeCallout = () => {
          const rect = scene.getBoundingClientRect();
          const headerBottom = document.querySelector<HTMLElement>(".travel-header")?.getBoundingClientRect().bottom ?? 0;
          const visTop = Math.max(rect.top, headerBottom + 8);
          const visBot = Math.min(rect.bottom, viewH());
          const visH = visBot - visTop;
          if (visH < 140) {
            callout.style.transform = "";
            return;
          }
          // Keep the headline and pill in the visible slice of the scene while
          // the coastal banner is entering, including after an iOS toolbar shrink.
          const dy = (visTop + visBot) / 2 - (rect.top + rect.height / 2);
          callout.style.transform = `translateY(${dy}px)`;
        };
        syncScene();
        placeCallout();
        const calloutTrigger = ScrollTrigger.create({
          trigger: scene,
          start: "top bottom",
          end: "bottom top",
          onUpdate: placeCallout,
          onRefresh: placeCallout,
        });
        const onViewport = () => {
          syncScene();
          placeCallout();
        };
        window.visualViewport?.addEventListener("resize", onViewport);
        window.visualViewport?.addEventListener("scroll", placeCallout);
        let lastWidth = window.innerWidth;
        const onResize = () => {
          onViewport();
          if (isVerticalOnlyResize(lastWidth)) return;
          lastWidth = window.innerWidth;
          place();
        };
        window.addEventListener("resize", onResize);
        cleanups.push(() => {
          calloutTrigger.kill();
          window.visualViewport?.removeEventListener("resize", onViewport);
          window.visualViewport?.removeEventListener("scroll", placeCallout);
          window.removeEventListener("resize", onResize);
          panel.style.marginTop = "";
          scene.style.height = "";
          scene.style.maxHeight = "";
          callout.style.transform = "";
          root.style.marginTop = "";
          root.classList.remove("mosaic-cover");
          root.classList.remove("is-smoothed");
        });
        return;
      }

      if (smoothed) {
        track(ScrollTrigger.create({
          trigger: scene,
          start: "top top",
          end: () => `+=${pinTravel()}`,
          pin: true,
          pinSpacing: true,
          pinType: "transform",
          anticipatePin: 0,
          invalidateOnRefresh: true,
        }));
      }

      track(ScrollTrigger.create({
        trigger: scene,
        start: "top bottom",
        onEnter: () => scene.classList.add("is-lit"),
        onEnterBack: () => scene.classList.add("is-lit"),
        onLeaveBack: () => scene.classList.remove("is-lit"),
      }));

      const filmImg = film.querySelector("img");
      if (filmImg?.decode) void filmImg.decode().catch(() => {});
      track(gsap.fromTo(film, { yPercent: -8 }, {
        yPercent: 8,
        ease: "none",
        force3D: true,
        scrollTrigger: { trigger: stage, start: "top bottom", end: "bottom top", scrub: true },
      }));

      track(gsap.fromTo(panel, { y: 196, scale: 1.1 }, {
        y: 0,
        scale: 1,
        ease: "none",
        scrollTrigger: phone.matches
          ? { trigger: scene, start: "top top", end: () => `+=${pinTravel()}`, scrub: true, invalidateOnRefresh: true }
          : { trigger: panel, start: "top bottom", end: "top 30%", scrub: 1.1 },
      }));

      track(gsap.fromTo(callout, { autoAlpha: 1 }, {
        autoAlpha: 0,
        ease: "none",
        scrollTrigger: { trigger: panel, start: "top 75%", end: "top 40%", scrub: true },
      }));

      track(gsap.fromTo(dim, { opacity: 0 }, {
        opacity: 0.35,
        ease: "none",
        scrollTrigger: { trigger: panel, start: "top bottom", end: "bottom bottom", scrub: true },
      }));

      panel.dataset.arrive = "waiting";
      track(ScrollTrigger.create({
        trigger: panel,
        start: "top 72%",
        once: true,
        onEnter: () => { panel.dataset.arrive = "done"; },
      }));

      let lastWidth = window.innerWidth;
      const onResize = () => {
        if (isVerticalOnlyResize(lastWidth)) return;
        lastWidth = window.innerWidth;
        place();
        ScrollTrigger.refresh();
      };
      window.addEventListener("resize", onResize);
      const refreshPins = () => ScrollTrigger.refresh();
      window.addEventListener("load", refreshPins);
      document.fonts?.ready.then(refreshPins).catch(() => {});
      root.querySelectorAll("img").forEach((img) => {
        if (!img.complete) img.addEventListener("load", refreshPins, { once: true });
      });
      ScrollTrigger.refresh();
      cleanups.push(() => {
        window.removeEventListener("resize", onResize);
        window.removeEventListener("load", refreshPins);
        triggers.forEach((trigger) => trigger.kill());
        panel.style.marginTop = "";
        root.classList.remove("is-smoothed");
      });
    };
    boot();

    return () => {
      alive = false;
      window.clearTimeout(fallback);
      cleanups.forEach((fn) => fn());
    };
  }, []);

  return (
    <section ref={rootRef} id="main-footer" className="site-footer" data-footer-2 data-theme="dark" aria-label="Footer">
      <div className="stage" data-footer-stage>
        <section className="scene" data-footer-scene aria-label={plan}>
          <div className="film" data-footer-film>
            <img src={FILM} alt={it ? "Veduta aerea della costa sarda" : "Aerial view of the Sardinian coast"} decoding="async" />
          </div>
          <div className="shade" aria-hidden="true" />
          <div className="fade" aria-hidden="true" />
          <div className="callout" data-footer-callout>
            <h2>{line}</h2>
            <a className="cta button-02" href="/plan-your-trip" onClick={() => { void import("./analytics").then((mod) => mod.trackBeginTripPlan("footer")); }}>
              <span className="inner">{plan}</span>
              <span className="circle" aria-hidden="true"><span><UiArrow /></span></span>
            </a>
          </div>
          <div className="dim" aria-hidden="true" data-footer-dim />
          <StockMark src={FILM} corner="right" />
        </section>
        <footer className="panel" data-footer-panel data-arrive="waiting">
          <div className="lead">
            <div className="item about" style={{ ["--index" as string]: 0 }}>
              <p className="value"><span className="lift">Sardinia Discovery Travels</span></p>
            </div>
            <div className="item" style={{ ["--index" as string]: 1 }}>
              <p className="label">{it ? "Sede" : "Office"}</p>
              <p className="value"><span className="lift">Via Giovanni XXIII 2/a<br />07029 Tempio Pausania, Sassari</span></p>
            </div>
          </div>
          <span className="rule" aria-hidden="true" />
          <nav className="columns" aria-label="Footer">
            <div className="column" style={{ ["--index" as string]: 0 }}>
              <ul>
                {explore.map((item) => (
                  <li key={item.href}><a className="slide" href={item.href}><span className="slide-window"><span className="slide-text">{item.label}</span></span></a></li>
                ))}
              </ul>
            </div>
            <div className="column" style={{ ["--index" as string]: 1 }}>
              <ul>
                {pages.map((item) => (
                  <li key={item.href}><a className="slide" href={item.href}><span className="slide-window"><span className="slide-text">{item.label}</span></span></a></li>
                ))}
              </ul>
            </div>
          </nav>
          <div className="legal label">
            <a className="mark" href="/" aria-label="Sardinia Discovery Travels">
              <img src="/sardinia-logo.webp" alt="Sardinia Discovery Travels" />
            </a>
            <div className="fine">
              <p><a href="mailto:info@sardiniadiscoverytravels.com" onClick={() => { void import("./analytics").then((mod) => mod.trackEmailClick()); }}>info@sardiniadiscoverytravels.com</a></p>
              <p><a href="tel:+393758474768" onClick={() => { void import("./analytics").then((mod) => mod.trackPhoneClick()); }}>+39 375 847 4768</a></p>
              <p><a href="https://wa.me/393758474768" target="_blank" rel="noreferrer noopener" onClick={() => { void import("./analytics").then((mod) => mod.trackWhatsAppClick()); }}>WhatsApp</a></p>
              <p><a href="/termini-e-condizioni/">{it ? "Termini e condizioni" : "Terms and conditions"}</a></p>
              <p><a href="/privacy-policy/">{it ? "Informativa sulla privacy" : "Privacy Policy"}</a></p>
              <p><a href="/cookie-policy/">{it ? "Informativa sui cookie" : "Cookie Policy"}</a></p>
              <p><a href="/termini-partner/">{it ? "Termini e condizioni per i partner" : "Partner terms and conditions"}</a></p>
            </div>
            <a className="top" href="#top" data-footer-top>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M12 19V5" />
                <path d="m6 11 6-6 6 6" />
              </svg>
              {it ? "Torna su" : "Back to top"}
            </a>
          </div>
          <div className="legal-lines label">
            <p>© 2026 Sardinia Discovery Travels</p>
            <p>REVO Specialty Liability Travel Agencies N. OX00052607 | Allianz Enterprise RC N. 506336849</p>
            <p>Sardinia Discovery Travels di Claudio Alias | P.IVA 03012880906 | Cod. Fisc. LSACLD95H16L093P | Bacino SUAP Tempio Pausania N. Protocollo 4894</p>
          </div>
        </footer>
        <div className="py-foot-gap" aria-hidden="true" />
      </div>
    </section>
  );
}
