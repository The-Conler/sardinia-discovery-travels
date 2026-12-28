"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguageMenu } from "./useLanguageMenu";
import { createPortal } from "react-dom";
import { StockMark } from "./stock/StockLabel";
import type { CSSProperties } from "react";
import { SiteFooter } from "./SiteFooter";
import { MosaicReveal } from "./MosaicReveal";
import { GoogleReviews } from "./GoogleReviews";
import { CinematicHero } from "./CinematicHero";
import { textReveal02 } from "./textReveal02";
import { SITE_LANG_EVENT, readSiteLang, writeSiteLang } from "./siteLang";
import { menuThumb, preloadMenuThumbs } from "./menuThumbs";
import { PhoneMenu } from "./PhoneMenu";
import { DesktopMenu } from "./DesktopMenu";
import { lockMenuScroll, unlockMenuScroll } from "./menuScrollLock";
import { syncHeaderChrome } from "./headerChrome";
import { HeaderDropdownBackdrop } from "./HeaderDropdownBackdrop";
import { Calendar, formatDay } from "./plan-your-trip/configurator";
import { PACKAGES, THEMES, ZONES } from "./pacchetti/packages";
import { packageStock } from "./stock/slots";
import { toggleBasket, useBasket } from "./basket/store";
import { basketCopy } from "./basket/copy";
import { CardExploreLink } from "./CardExplore";
import { HeroSearchMobile } from "./HeroSearchMobile";
import "./plan-your-trip/plan.css";
import "./home-mobile.css";

declare global {
  interface Window {
    gsap?: {
      timeline: (vars?: Record<string, unknown>) => {
        fromTo: (t: unknown, from: Record<string, unknown>, to: Record<string, unknown>, position?: number | string) => unknown;
        scrollTrigger?: { kill: () => void } | null;
      };
      to: (t: unknown, vars: Record<string, unknown>) => {
        scrollTrigger?: { kill: () => void } | null;
        kill: () => void;
      };
      fromTo: (t: unknown, from: Record<string, unknown>, to: Record<string, unknown>) => unknown;
      registerPlugin?: (...plugins: unknown[]) => void;
      set: (t: unknown, vars: Record<string, unknown>) => unknown;
      ticker?: {
        add: (callback: () => void) => void;
        remove: (callback: () => void) => void;
      };
    };
    ScrollTrigger?: {
      create: (vars: Record<string, unknown>) => { kill: () => void };
      refresh: () => void;
    };
    ScrollSmoother?: { get?: () => { scrollTop?: () => number } | undefined };
  }
}

function followMenuLink(event: { preventDefault: () => void; metaKey: boolean; ctrlKey: boolean; shiftKey: boolean; altKey: boolean; button: number }, href: string) {
  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  window.location.assign(href);
}

const exploreItems = [
  { title: "About Sardinia", titleIt: "Scopri la Sardegna", description: "", descriptionIt: "", href: "/about-sardinia", image: "/about/hero.webp" },
  { title: "The Blue Zone", titleIt: "La Blue Zone", description: "Culture, longevity, and authentic local living.", descriptionIt: "Cultura, longevità e vita locale autentica.", href: "/blue-zone", image: "/explore/blue-zone.webp" },
  { title: "Top Events", titleIt: "Top Eventi", description: "", descriptionIt: "", href: "/events", image: "/about/gruppo-folk.webp" },
  { title: "Food & Wine", titleIt: "Cibo e vino", description: "Traditional flavors, shared tables, and local stories.", descriptionIt: "Sapori tradizionali, tavole condivise e storie locali.", href: "/food-and-wine", image: "/explore/food-expierences.webp" },
];

const experienceItems = [
  { title: "Off-Road", titleIt: "Fuoristrada", description: "Rugged routes through wild Sardinian landscapes.", descriptionIt: "Percorsi impegnativi nei paesaggi selvaggi della Sardegna.", href: "/off-road", image: "/experiences/off-road.webp" },
  { title: "Adventure", titleIt: "Adventure", description: "Guided discoveries across coast, peaks, trails, and kayak.", descriptionIt: "Percorsi guidati tra costa, cime, sentieri e kayak.", href: "/escursioni", image: "/experiences/escursioni.webp" },
  { title: "Food & Wine", titleIt: "Cibo e vino", description: "Tastings, cooking classes, and shepherd visits.", descriptionIt: "Degustazioni, corsi di cucina e visite dal pastore.", href: "/food-and-wine", image: "/explore/food-expierences.webp" },
  { title: "Workshop", titleIt: "Laboratorio", description: "Traditional Sardinian weaving in Seulo.", descriptionIt: "Tessitura tradizionale sarda a Seulo.", href: "/workshop", image: "/workshop/loom.webp" },
  { title: "Boat Tours", titleIt: "Tour in barca", description: "Clear-water routes, hidden coves, and sea caves.", descriptionIt: "Rotte in acqua limpida, cale nascoste e grotte.", href: "/boat-tours", image: "/experiences/boat-tour.webp" },
];

const serviceItems = [
  { title: "hotel", titleIt: "Hotel", description: "Character stays, quiet comfort, and island charm.", descriptionIt: "Soggiorni con carattere, comfort tranquillo e atmosfera dell'isola.", href: "/hotels", image: "/experiences/hotel.webp" },
  { title: "Private transfer", titleIt: "Trasferimento privato", description: "Smooth private rides across the island.", descriptionIt: "Spostamenti privati e comodi in tutta l'isola.", href: "/private-transfers", image: "/explore/private-transfer.webp" },
  { title: "Rent a car", titleIt: "Noleggio", description: "Your own car, for the roads you choose.", descriptionIt: "La tua auto, per le strade che scegli.", href: "/rent-a-car", image: "/explore/car-rental.webp" },
];

function destinationHref(title: string) {
  const slug: Record<string, string> = {
    "North Sardinia": "north-sardinia",
    "South Sardinia": "south-sardinia",
    "West Sardinia": "west-sardinia",
    "East Sardinia": "east-sardinia",
    Interlands: "interlands",
    Islands: "islands",
  };
  return `/destinations/${slug[title] ?? "north-sardinia"}`;
}

const destinationItems = [
  { title: "North Sardinia", titleIt: "Nord della Sardegna", description: "Granite coastlines, refined towns, and luminous bays.", descriptionIt: "Coste di granito, paesi curati e baie luminose.", image: "/destinations/north-sardinia.webp" },
  { title: "South Sardinia", titleIt: "Sud della Sardegna", description: "Soft beaches, ancient routes, and sun-warmed villages.", descriptionIt: "Spiagge morbide, strade antiche e paesi assolati.", image: "/destinations/south-sardinia.webp" },
  { title: "West Sardinia", titleIt: "Ovest della Sardegna", description: "Wild cliffs, surf horizons, and untouched shores.", descriptionIt: "Scogliere selvagge, orizzonti da surf e coste intatte.", image: "/destinations/west-sardinia.webp" },
  { title: "East Sardinia", titleIt: "Est della Sardegna", description: "Blue coves, mountain trails, and dramatic sea roads.", descriptionIt: "Cale blu, sentieri di montagna e strade sul mare.", image: "/destinations/east-sardinia.webp" },
  { title: "Interlands", titleIt: "Entroterra", description: "Mountain villages, vineyards, and slow inland rituals.", descriptionIt: "Paesi di montagna, vigne e ritmi lenti dell'interno.", image: "/destinations/interlands.webp" },
  { title: "Islands", titleIt: "Isole", description: "Boat days, quiet archipelagos, and crystalline water.", descriptionIt: "Giornate in barca, arcipelaghi quieti e acqua cristallina.", image: "/destinations/islands.webp" },
];

const serviceCards = [
  {
    eyebrow: "Sea Routes",
    title: "Boat Tours",
    description: "Hidden coves, crystalline water, and slow coastal days.",
    image: "/experiences/boat-tour.webp",
  },
  {
    eyebrow: "Local Table",
    title: "Cooking Classes",
    description: "Hands-on recipes, island ingredients, and family traditions.",
    image: "/experiences/cooking-class.webp",
  },
  {
    eyebrow: "Wild Roads",
    title: "4x4 Off Road",
    description: "Rugged routes through Sardinia’s untamed landscapes.",
    image: "/experiences/off-road.webp",
  },
  {
    eyebrow: "Guided Days",
    title: "Adventure",
    description: "Coastlines, viewpoints, and trails shaped around your pace.",
    image: "/experiences/escursioni.webp",
  },
  {
    eyebrow: "Curated Stays",
    title: "Hotel",
    description: "Character stays with quiet comfort and island charm.",
    image: "/experiences/hotel.webp",
  },
  {
    eyebrow: "Smooth Arrival",
    title: "Private Transfers",
    description: "Seamless private rides from airport to coast, town, or retreat.",
    image: "/explore/private-transfer.webp",
  },
];

type DropdownKey = "explore" | "experiences" | "services" | "destinations";

const languages = [
  { code: "en", label: "English", shortLabel: "EN", flag: "🇬🇧" },
  { code: "it", label: "Italian", shortLabel: "IT", flag: "🇮🇹" },
  { code: "nl", label: "Dutch", shortLabel: "NL", flag: "🇳🇱" },
];

const PLAN_KINDS = [
  { id: "holiday", en: "Full holiday", it: "Vacanza completa", shortEn: "Full holiday", shortIt: "Vacanza" },
  { id: "break", en: "Short break – 2 or 3 days", it: "Weekend / 2-3 giorni", shortEn: "Short break", shortIt: "Weekend" },
  { id: "experience", en: "Single experience", it: "Una singola esperienza", shortEn: "Single day", shortIt: "Un giorno" },
] as const;

const HOME_PACKAGES = ["pacchetto-carnevale", "coastal-explorer-west-coast-cycling", "longevity-in-sardinia"]
  .map((slug) => PACKAGES.find((pkg) => pkg.slug === slug))
  .filter((pkg): pkg is (typeof PACKAGES)[number] => Boolean(pkg));

function shortIntro(text: string) {
  const sentence = text.split(/(?<=\.)\s/)[0] || text;
  return sentence.length > 160 ? `${sentence.slice(0, 157).trim()}…` : sentence;
}

export function HomeView() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey | null>(null);
  const [renderedDropdown, setRenderedDropdown] = useState<DropdownKey | null>(null);
  const [isDropdownSwitching, setIsDropdownSwitching] = useState(false);
  const [activeExplore, setActiveExplore] = useState(0);
  const [activeDestination, setActiveDestination] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
  const basket = useBasket();
  const basketIds = new Set(basket.map((line) => line.id));
  const [isLanguageOpen, setIsLanguageOpen] = useState(false);
  const languageMenu = useLanguageMenu(isLanguageOpen, setIsLanguageOpen);
  useEffect(() => {
    preloadMenuThumbs([
      ...exploreItems.map((item) => item.image),
      ...experienceItems.map((item) => item.image),
      ...serviceItems.map((item) => item.image),
      ...destinationItems.map((item) => item.image),
    ]);
  }, []);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [tripKind, setTripKind] = useState("");
  const [whenOpen, setWhenOpen] = useState(false);
  const [whenStart, setWhenStart] = useState("");
  const [whenEnd, setWhenEnd] = useState("");
  const [homePeople, setHomePeople] = useState(2);
  const [homeBudget, setHomeBudget] = useState("");
  const whenRef = useRef<HTMLDivElement | null>(null);
  const [menuMounted, setMenuMounted] = useState(false);
  const [menuOrigin, setMenuOrigin] = useState<CSSProperties>({});
  const closeTimer = useRef<number | null>(null);
  const switchTimer = useRef<number | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const serviceRailRef = useRef<HTMLDivElement | null>(null);
  const homeExpRailRef = useRef<HTMLDivElement | null>(null);
  const [homeExpIndex, setHomeExpIndex] = useState(0);
  const serviceRailReturnTimer = useRef<number | null>(null);
  const isServiceRailHeld = useRef(false);

  useEffect(() => {
    if (!whenOpen) return;
    const close = (event: MouseEvent) => {
      if (!whenRef.current?.contains(event.target as Node)) setWhenOpen(false);
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setWhenOpen(false);
    };
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", onKey);
    };
  }, [whenOpen]);

  useEffect(() => {
    const apply = () => {
      const code = readSiteLang();
      const found = languages.find((language) => language.code === code);
      if (found) setSelectedLanguage(found);
    };
    apply();
    window.addEventListener(SITE_LANG_EVENT, apply);
    return () => window.removeEventListener(SITE_LANG_EVENT, apply);
  }, []);

  useEffect(() => {
    if ("scrollRestoration" in window.history) {
      window.history.scrollRestoration = "manual";
    }

    window.scrollTo({ top: 0, left: 0 });

    const handleScroll = () => {
      const scrolled = window.scrollY > 120;
      setIsScrolled(scrolled);
      syncHeaderChrome(scrolled);
      setActiveDropdown(null);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const rail = serviceRailRef.current;

    if (!rail) {
      return;
    }

    const centerRail = () => {
      if (!window.matchMedia("(min-width: 1024px)").matches) {
        rail.scrollLeft = 0;
        return;
      }
      // Force an instant jump to the exact midpoint. scroll-behavior smooth
      // animates via rAF (can stall on load), and scroll-snap would nudge us
      // off-center — disable both for the jump, then restore for swiping.
      const prevBehavior = rail.style.scrollBehavior;
      const prevSnap = rail.style.scrollSnapType;
      rail.style.scrollBehavior = "auto";
      rail.style.scrollSnapType = "none";
      rail.scrollLeft = (rail.scrollWidth - rail.clientWidth) / 2;
      rail.style.scrollSnapType = prevSnap;
      rail.style.scrollBehavior = prevBehavior;
    };

    // Re-center across the moments the rail's width can still change (fonts,
    // lazy card images, ScrollSmoother layout) so it opens on the middle cards.
    window.requestAnimationFrame(centerRail);
    const timers = [120, 400, 900].map((ms) => window.setTimeout(centerRail, ms));
    if (document.fonts?.ready) document.fonts.ready.then(centerRail);
    window.addEventListener("resize", centerRail);
    window.addEventListener("load", centerRail);

    return () => {
      window.removeEventListener("resize", centerRail);
      window.removeEventListener("load", centerRail);
      timers.forEach((t) => window.clearTimeout(t));
      if (serviceRailReturnTimer.current) {
        window.clearTimeout(serviceRailReturnTimer.current);
      }
    };
  }, []);

  const returnServiceRailToMiddle = (delay = 480) => {
    if (!window.matchMedia("(min-width: 1024px)").matches) return;
    if (serviceRailReturnTimer.current) {
      window.clearTimeout(serviceRailReturnTimer.current);
    }

    serviceRailReturnTimer.current = window.setTimeout(() => {
      const rail = serviceRailRef.current;

      if (!rail || isServiceRailHeld.current) {
        return;
      }

      rail.scrollTo({
        left: (rail.scrollWidth - rail.clientWidth) / 2,
        behavior: "smooth",
      });
    }, delay);
  };

  const captureMenuOrigin = () => {
    const button = menuButtonRef.current;

    if (!button) {
      return;
    }

    const rect = button.getBoundingClientRect();
    setMenuOrigin(
      {
        "--menu-pill-top": `${rect.top}px`,
        "--menu-pill-right": `${window.innerWidth - rect.right}px`,
        "--menu-pill-width": `${rect.width}px`,
        "--menu-pill-height": `${rect.height}px`,
      } as CSSProperties,
    );
  };

  const openSiteMenu = () => {
    captureMenuOrigin();
    setActiveDropdown(null);
    setIsLanguageOpen(false);
    window.requestAnimationFrame(() => setIsMenuOpen(true));
  };

  const closeSiteMenu = () => {
    captureMenuOrigin();
    setIsMenuOpen(false);
  };

  useEffect(() => {
    if (switchTimer.current) {
      window.clearTimeout(switchTimer.current);
    }

    if (!activeDropdown) {
      if (!renderedDropdown) {
        setIsDropdownSwitching(false);
        return;
      }
      setIsDropdownSwitching(true);
      switchTimer.current = window.setTimeout(() => {
        setRenderedDropdown(null);
        setIsDropdownSwitching(false);
      }, 220);
      return;
    }

    if (renderedDropdown !== activeDropdown) {
      setRenderedDropdown(activeDropdown);
      setIsDropdownSwitching(false);
    }
  }, [activeDropdown, renderedDropdown]);

  useEffect(() => {
    setMenuMounted(true);
  }, []);

  useEffect(() => {
    if (!isMenuOpen) return;

    const panel = document.getElementById("site-menu-panel");
    const previouslyFocused = document.activeElement as HTMLElement | null;
    const focusables = () =>
      panel
        ? Array.from(
            panel.querySelectorAll<HTMLElement>(
              'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
            ),
          ).filter((el) => !el.hasAttribute("disabled") && el.offsetParent !== null)
        : [];

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        setIsMenuOpen(false);
        return;
      }
      if (event.key !== "Tab" || !panel) return;
      const items = focusables();
      if (!items.length) return;
      // Move focus ourselves on every Tab so it can never leave the open
      // menu (Safari skips links on Tab by default, so a first/last check
      // alone lets focus escape).
      event.preventDefault();
      const index = items.indexOf(document.activeElement as HTMLElement);
      const nextIndex = event.shiftKey
        ? index <= 0 ? items.length - 1 : index - 1
        : index === -1 || index === items.length - 1 ? 0 : index + 1;
      items[nextIndex].focus();
    };

    window.addEventListener("keydown", onKeyDown);

    lockMenuScroll();

    window.requestAnimationFrame(() => {
      const closeBtn = panel?.querySelector<HTMLElement>(".phone-menu-close, .site-menu-close");
      (closeBtn || focusables()[0])?.focus({ preventScroll: true });
    });

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      const mobile = window.matchMedia("(max-width: 1023px)").matches;
      unlockMenuScroll(mobile ? 320 : 0);
      (menuButtonRef.current ?? previouslyFocused)?.focus?.({ preventScroll: true });
    };
  }, [isMenuOpen]);

  // Elegant overlap-slide transition between section 2 (#home_about) and the
  // cards section (.service-stories): the cards rise as a lifted sheet over the
  // text, which drifts slightly slower behind it (parallax). GSAP/ScrollTrigger
  // are the global CDN build registered in app/layout.tsx; the sheet look
  // (negative margin, shadow, radius, z-index) lives in globals.css.
  useEffect(() => {
    let cleanup: (() => void) | undefined;
    let rafId = 0;
    let cancelled = false;

    const build = () => {
      const gsap = window.gsap;
      const ScrollTrigger = window.ScrollTrigger;
      const cards = document.querySelector<HTMLElement>(".service-stories");
      const text = document.querySelector<HTMLElement>("#home_about .info");
      if (!gsap || !ScrollTrigger || !cards) return;

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || window.matchMedia("(max-width: 768px)").matches) {
        cleanup = () => {};
        return;
      }

      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: cards,
          start: "top bottom",
          end: "top top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      // Primary, clearly visible motion: the cards sheet rises into place,
      // deepening its overlap over the section above as you scroll in.
      timeline.fromTo(cards, { yPercent: 10 }, { yPercent: 0, ease: "none" }, 0);

      // Secondary parallax: the text block drifts down/slower behind the sheet.
      if (text) {
        timeline.fromTo(text, { yPercent: 0 }, { yPercent: 14, ease: "none" }, 0);
      }

      // Repeat the same lifted-sheet transition from the cards into the hero.
      // Animate the site wrapper only; the vanilla slider's image motion stays independent.
      const hero = document.querySelector<HTMLElement>("#featured-journeys");
      const rail = cards.querySelector<HTMLElement>(".service-card-rail");
      const heroTimeline = hero ? gsap.timeline({
        scrollTrigger: {
          trigger: hero,
          start: "top bottom",
          end: "top top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }) : null;
      if (heroTimeline && hero) {
        heroTimeline.fromTo(hero, { yPercent: 10 }, { yPercent: 0, ease: "none" }, 0);
        if (rail) {
          heroTimeline.fromTo(rail, { yPercent: 0 }, { yPercent: 3, ease: "none" }, 0);
        }
      }

      // Reviews rise over the hero; only the photo position drifts behind them.
      // Keep the headline fixed inside its reserved, unobstructed space.
      const reviews = document.querySelector<HTMLElement>("#google-reviews");
      const heroVisual = hero?.querySelector<HTMLElement>("cinematic-hero");
      const reviewsTimeline = reviews ? gsap.timeline({
        scrollTrigger: {
          trigger: reviews,
          start: "top bottom",
          end: "top top",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      }) : null;
      if (reviewsTimeline && reviews) {
        reviewsTimeline.fromTo(reviews, { yPercent: 10 }, { yPercent: 0, ease: "none" }, 0);
        if (heroVisual) {
          reviewsTimeline.fromTo(heroVisual, { "--hero-background-position": "50%" }, { "--hero-background-position": "64%", ease: "none" }, 0);
        }
      }

      ScrollTrigger.refresh();
      const reviewsTl = reviewsTimeline as unknown as { scrollTrigger?: { kill: () => void }; kill: () => void } | null;
      const heroTl = heroTimeline as unknown as { scrollTrigger?: { kill: () => void }; kill: () => void } | null;
      const tl = timeline as unknown as { scrollTrigger?: { kill: () => void }; kill: () => void };
      cleanup = () => {
        tl.scrollTrigger?.kill();
        tl.kill();
        heroTl?.scrollTrigger?.kill();
        heroTl?.kill();
        reviewsTl?.scrollTrigger?.kill();
        reviewsTl?.kill();
        if (heroVisual) gsap.set(heroVisual, { clearProps: "--hero-background-position" });
        gsap.set([cards, text, hero, rail, reviews].filter(Boolean), {
          clearProps: "transform",
        });
      };
    };

    // Wait until GSAP is present and the layout has a real width (a hidden tab
    // can report 0), so the parallax measures correctly.
    const buildWhenReady = () => {
      if (cancelled) return;
      const cards = document.querySelector(".service-stories");
      if (window.gsap && window.ScrollTrigger && cards && cards.getBoundingClientRect().width > 0) {
        build();
        return;
      }
      rafId = window.requestAnimationFrame(buildWhenReady);
    };

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(buildWhenReady);
    } else {
      buildWhenReady();
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
      cleanup?.();
    };
  }, []);

  // Text Reveal 02 — still used by the about and card headlines.
  useEffect(() => {
    let rafId = 0;
    let cancelled = false;
    let attempts = 0;

    const ready = () =>
      !!(window as unknown as { gsap?: unknown; SplitText?: unknown }).gsap &&
      !!(window as unknown as { SplitText?: unknown }).SplitText;

    const run = () => {
      if (cancelled) return;
      if (ready()) {
        textReveal02();
        window.ScrollTrigger?.refresh();
        return;
      }
      if (attempts++ > 180) {
        document
          .querySelectorAll<HTMLElement>("[data-reveal-02]")
          .forEach((el) => (el.style.visibility = "visible"));
        return;
      }
      rafId = window.requestAnimationFrame(run);
    };

    if (typeof document !== "undefined" && document.fonts?.ready) {
      document.fonts.ready.then(run);
    } else {
      run();
    }

    return () => {
      cancelled = true;
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const openDropdown = (menu: DropdownKey) => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
    }
    if (switchTimer.current) {
      window.clearTimeout(switchTimer.current);
    }
    if (menu === "explore" && activeDropdown !== "explore") {
      setActiveExplore(0);
    }
    if (menu === "destinations" && activeDropdown !== "destinations") {
      setActiveDestination(0);
    }
    setIsLanguageOpen(false);
    setIsDropdownSwitching(false);
    closeSiteMenu();
    setRenderedDropdown(menu);
    setActiveDropdown(menu);
  };

  const closeDropdown = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
    }
    if (switchTimer.current) {
      window.clearTimeout(switchTimer.current);
    }
    setIsDropdownSwitching(false);
    setActiveDropdown(null);
    setRenderedDropdown(null);
  };

  const scheduleClose = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
    }
    closeTimer.current = window.setTimeout(() => setActiveDropdown(null), 120);
  };

  const cancelClose = () => {
    if (closeTimer.current) {
      window.clearTimeout(closeTimer.current);
    }
  };

  return (
    <>
        <HeaderDropdownBackdrop open={Boolean(activeDropdown)} />
        <header
          className={`travel-header ${isScrolled ? "is-scrolled" : "is-top"}`}
          onMouseEnter={cancelClose}
          onMouseLeave={scheduleClose}
        >
          <nav className="nav-pill" aria-label="Primary navigation">
            <a className="brand-mark" href="/" aria-label="Sardinia Discovery Travels home">
              <img src="/sardinia-logo.png" alt="Sardinia Discovery Travels" />
            </a>

            <div className="nav-links">
              <NavButton
                label={selectedLanguage.code === "it" ? "Esperienze" : "Experiences"}
                active={activeDropdown === "experiences"}
                onOpen={() => openDropdown("experiences")}
              />
              <NavButton
                label={selectedLanguage.code === "it" ? "Servizi" : "Services"}
                active={activeDropdown === "services"}
                onOpen={() => openDropdown("services")}
              />
              <a className="nav-link nav-link-static" href="/pacchetti" onMouseEnter={closeDropdown} onFocus={closeDropdown}>
                {selectedLanguage.code === "it" ? "Pacchetti" : "Packages"}
              </a>
              <NavButton
                label={selectedLanguage.code === "it" ? "Esplora" : "Explore"}
                active={activeDropdown === "explore"}
                onOpen={() => openDropdown("explore")}
              />
              <NavButton
                label={selectedLanguage.code === "it" ? "Destinazioni" : "Destinations"}
                active={activeDropdown === "destinations"}
                onOpen={() => openDropdown("destinations")}
              />
              <a className="nav-link nav-link-static" href="/about" onMouseEnter={closeDropdown} onFocus={closeDropdown}>
                {selectedLanguage.code === "it" ? "Chi siamo" : "About"}
              </a>
            </div>

            <div className="nav-actions">
              <a className="partner-pill" href="/plan-your-trip">
                <span className="menu-trigger-label"><span className="menu-trigger-roll"><span><span className="pill-full">{selectedLanguage.code === "it" ? "Pianifica il viaggio" : "Plan your trip"}</span><span className="pill-short">{selectedLanguage.code === "it" ? "Pianifica" : "Plan"}</span><span className="pill-mobile">{selectedLanguage.code === "it" ? "Pianifica viaggio" : "Plan your trip"}</span></span><span aria-hidden="true"><span className="pill-full">{selectedLanguage.code === "it" ? "Pianifica il viaggio" : "Plan your trip"}</span><span className="pill-short">{selectedLanguage.code === "it" ? "Pianifica" : "Plan"}</span><span className="pill-mobile">{selectedLanguage.code === "it" ? "Pianifica viaggio" : "Plan your trip"}</span></span></span></span>
              </a>
              <div
                ref={languageMenu.ref}
                className={`language-switcher ${isLanguageOpen ? "is-open" : ""}`}
              >
                <button
                  className="language-button"
                  type="button"
                  aria-expanded={isLanguageOpen}
                  aria-haspopup="menu"
                aria-label={`Current language: ${selectedLanguage.label}`}
                  onClick={() => {
                    setActiveDropdown(null);
                    setIsLanguageOpen((open) => !open);
                  }}
                >
                  <span>{selectedLanguage.shortLabel}</span>
                  <span className="language-chevron" aria-hidden="true" />
                </button>

                <div className="language-menu" role="menu">
                  {languages.map((language) => (
                    <button
                      className={`language-option ${
                        selectedLanguage.code === language.code ? "is-selected" : ""
                      }`}
                      key={language.code}
                      type="button"
                      role="menuitem"
                      onClick={() => {
                        setSelectedLanguage(language);
                        writeSiteLang(language.code);
                      setIsLanguageOpen(false);
                      languageMenu.focusButton();
                      }}
                    >
                      <span className="language-flag">{language.flag}</span>
                      <span>{language.label}</span>
                    </button>
                  ))}
                </div>
              </div>

              <button
                ref={menuButtonRef}
                className={`menu-trigger ${isMenuOpen ? "is-open" : ""}`}
                type="button"
                aria-expanded={isMenuOpen}
                aria-controls="site-menu-panel"
                onClick={() => {
                  if (isMenuOpen) {
                    closeSiteMenu();
                    return;
                  }

                  openSiteMenu();
                }}
              >
                <span className="menu-trigger-label"><span className="menu-trigger-roll"><span>Menu</span><span aria-hidden="true">Menu</span></span></span>
                <span className="menu-plus" aria-hidden="true" />
              </button>
            </div>
          </nav>

          <div
            className={`dropdown-layer ${activeDropdown && renderedDropdown ? "is-open" : ""} ${
              isDropdownSwitching ? "is-switching" : ""
            }`}
            onMouseEnter={cancelClose}
            onMouseLeave={scheduleClose}
          >
            {renderedDropdown === "explore" && (
              <div className="dropdown-panel explore-panel">
                <div className="explore-list">
                  {exploreItems.map((item, index) => {
                    const it = selectedLanguage.code === "it";
                    const title = it && item.titleIt ? item.titleIt : item.title;
                    const description = it && item.descriptionIt ? item.descriptionIt : item.description;
                    return (
                      <a
                        className={`explore-option ${activeExplore === index ? "is-active" : ""}`}
                        key={item.title}
                        href={item.href}
                        onFocus={() => setActiveExplore(index)}
                        onMouseEnter={() => setActiveExplore(index)}
                        onClick={(event) => followMenuLink(event, item.href)}
                      >
                        <span>{title}</span>
                        {description ? <small>{description}</small> : null}
                      </a>
                    );
                  })}
                </div>
                <a
                  className="explore-image"
                  href={exploreItems[activeExplore].href}
                  aria-label={selectedLanguage.code === "it" && exploreItems[activeExplore].titleIt ? exploreItems[activeExplore].titleIt : exploreItems[activeExplore].title}
                  onClick={(event) => followMenuLink(event, exploreItems[activeExplore].href)}
                >
                  {exploreItems.map((item, index) => (
                    <div
                      className={`explore-image-layer ${
                        activeExplore === index ? "is-visible" : ""
                      }`}
                      key={item.image}
                      style={{ backgroundImage: `url(${menuThumb(item.image)})` }}
                    >
                      <StockMark src={item.image} corner="right" />
                    </div>
                  ))}
                </a>
              </div>
            )}

            {renderedDropdown === "experiences" && (
              <div className="dropdown-panel experiences-panel">
                {experienceItems.map((item) => {
                  const it = selectedLanguage.code === "it";
                  const title = it && "titleIt" in item && item.titleIt ? item.titleIt : item.title;
                  const description = it && "descriptionIt" in item && item.descriptionIt ? item.descriptionIt : item.description;
                  const href = "href" in item && item.href ? item.href : item.title === "hotel" ? "/hotels" : item.title === "off road" ? "/off-road" : "#experiences";
                  return (
                  <a
                    className="experience-card"
                    href={href}
                    key={item.title}
                  >
                    <span
                      className="experience-card-image"
                      style={{ backgroundImage: `url(${menuThumb(item.image)})` }}
                    >
                      <StockMark src={item.image} />
                    </span>
                    <span className="experience-card-title">{title}</span>
                    <small>{description}</small>
                  </a>
                  );
                })}
              </div>
            )}

            {renderedDropdown === "services" && (
              <div className="dropdown-panel experiences-panel services-panel">
                {serviceItems.map((item) => {
                  const it = selectedLanguage.code === "it";
                  const title = it && item.titleIt ? item.titleIt : item.title;
                  const description = it && item.descriptionIt ? item.descriptionIt : item.description;
                  return (
                  <a className="experience-card" href={item.href} key={item.title}>
                    <span className="experience-card-image" style={{ backgroundImage: `url(${menuThumb(item.image)})` }}>
                      <StockMark src={item.image} />
                    </span>
                    <span className="experience-card-title">{title}</span>
                    <small>{description}</small>
                  </a>
                  );
                })}
              </div>
            )}

            {renderedDropdown === "destinations" && (
              <div className="dropdown-panel destinations-panel">
                <div className="destination-list">
                  {destinationItems.map((item, index) => {
                    const it = selectedLanguage.code === "it";
                    return (
                    <a
                      className={`destination-option ${
                        activeDestination === index ? "is-active" : ""
                      }`}
                      href={item.title === "North Sardinia" ? "/destinations/north-sardinia" : item.title === "South Sardinia" ? "/destinations/south-sardinia" : item.title === "West Sardinia" ? "/destinations/west-sardinia" : item.title === "East Sardinia" ? "/destinations/east-sardinia" : item.title === "Interlands" ? "/destinations/interlands" : "/destinations/islands"}
                      key={item.title}
                      onFocus={() => setActiveDestination(index)}
                      onMouseEnter={() => setActiveDestination(index)}
                    >
                      <span>{it && item.titleIt ? item.titleIt : item.title}</span>
                      <small>{it && item.descriptionIt ? item.descriptionIt : item.description}</small>
                    </a>
                    );
                  })}
                </div>

                <div className="destination-image" aria-hidden="true">
                  {destinationItems.map((item, index) => (
                    <div
                      className={`destination-image-layer ${
                        activeDestination === index ? "is-visible" : ""
                      }`}
                      key={item.image}
                      style={{ backgroundImage: `url(${menuThumb(item.image)})` }}
                    >
                      <StockMark src={item.image} corner="right" />
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </header>

        {menuMounted && createPortal(
          <div
          className={`site-menu-overlay ${isMenuOpen ? "is-open" : ""}`}
          style={menuOrigin}
        >
          <button
            className="site-menu-backdrop"
            type="button"
            aria-label="Close menu"
            onClick={closeSiteMenu}
          />
          <aside
            className="site-menu-panel"
            id="site-menu-panel"
            role="dialog"
            aria-modal="true"
            aria-label="Site menu"
            aria-hidden={!isMenuOpen}
            inert={!isMenuOpen}
          >
            <button
              className="site-menu-close"
              type="button"
              aria-label="Close menu"
              onClick={closeSiteMenu}
            >
              <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
                <path d="M6.4 6.4 17.6 17.6M17.6 6.4 6.4 17.6" />
              </svg>
            </button>

            <div className="site-menu-content">
              <PhoneMenu
                lang={selectedLanguage.code === "it" ? "it" : "en"}
                menuOpen={isMenuOpen}
                onClose={closeSiteMenu}
                onNavigate={(event, href) => { closeSiteMenu(); followMenuLink(event, href); }}
              />
              <DesktopMenu
                lang={selectedLanguage.code}
                onNavigate={(event, href) => { closeSiteMenu(); followMenuLink(event, href); }}
              />
            </div>

            <a className="site-menu-cta" href="/contact" onClick={closeSiteMenu}>
              <span className="site-menu-cta-inner">
                <span className="site-menu-cta-mask"><span className="site-menu-cta-label">{selectedLanguage.code === "it" ? "Prenota un appuntamento" : "Book an appointment"}</span></span>
              </span>
              <span className="site-menu-cta-circle" aria-hidden="true">
                <svg viewBox="0 0 24 24" focusable="false"><path d="m6 9 6 6 6-6" /></svg>
              </span>
            </a>
          </aside>
        </div>
        , document.body)}
    <div id="smooth-wrapper">
      <div id="smooth-content">
        <main
          className={`site-shell ${isMenuOpen ? "menu-open" : ""} ${
            isScrolled ? "is-scrolled" : "is-top"
          }`}
        >
          <section className="hero-section">
        <StockMark src="/opening-picture.webp" corner="right" />
        <div className="hero-vignette" />


        <div className="hero-content">
          <p className="hero-eyebrow">{selectedLanguage.code === "it" ? "La Sardegna, pensata per te" : "Sardinia, designed for you"}</p>
          <h1>
            <span className="hero-title-line">{selectedLanguage.code === "it" ? "Vivi la Sardegna," : "Experience Sardinia,"}</span>{" "}
            <em className="hero-title-serif">{selectedLanguage.code === "it" ? "pensata intorno a te" : "designed around you"}</em>
          </h1>
          <form
            className="trip-finder trip-plan"
            aria-label={selectedLanguage.code === "it" ? "Pianifica il viaggio" : "Plan your trip"}
            action="/plan-your-trip"
            method="get"
            onSubmit={(event) => {
              event.preventDefault();
              const data = new FormData(event.currentTarget);
              const params = new URLSearchParams();
              for (const key of ["kind", "when", "people", "budget"] as const) {
                const value = String(data.get(key) || "").trim();
                if (value) params.set(key, value);
              }
              const planHref = "/plan-your-trip";
              window.location.href = params.size ? planHref + "?" + params.toString() : planHref;
            }}
          >
            <div className="trip-plan-kind" role="radiogroup" aria-label={selectedLanguage.code === "it" ? "Cosa stai organizzando?" : "What are you planning?"}>
              {PLAN_KINDS.map((item) => (
                <label className="trip-plan-choice" key={item.id}>
                  <input type="radio" name="kind" value={item.id} checked={tripKind === item.id} onChange={() => {
                    setTripKind(item.id);
                    if (item.id === "experience") setWhenEnd("");
                  }} />
                  <span className="trip-kind-full">{selectedLanguage.code === "it" ? item.it : item.en}</span>
                  <span className="trip-kind-short">{selectedLanguage.code === "it" ? item.shortIt : item.shortEn}</span>
                </label>
              ))}
            </div>
            <div className="trip-plan-row">
              <WhenField
                lang={selectedLanguage.code === "it" ? "it" : "en"}
                range={tripKind !== "experience"}
                open={whenOpen}
                setOpen={setWhenOpen}
                start={whenStart}
                end={whenEnd}
                boxRef={whenRef}
                onChange={(start, end) => {
                  setWhenStart(start);
                  setWhenEnd(tripKind === "experience" ? "" : end);
                  if (tripKind === "experience" ? start : end) setWhenOpen(false);
                }}
              />
              <label className="trip-field">
                <span className="trip-field-label">{selectedLanguage.code === "it" ? "Persone" : "People"}</span>
                <input name="people" type="number" min={1} inputMode="numeric" placeholder={selectedLanguage.code === "it" ? "Numero" : "Number"} />
              </label>
              <label className="trip-field">
                <span className="trip-field-label">{selectedLanguage.code === "it" ? "Budget (EUR)" : "Budget (EUR)"}</span>
                <input name="budget" inputMode="decimal" autoComplete="off" placeholder={selectedLanguage.code === "it" ? "Importo" : "Amount"} />
              </label>
              <button className="trip-search-button" type="submit">
                <span>{selectedLanguage.code === "it" ? "Pianifica il viaggio" : "Plan your trip"}</span>
                <span className="trip-cta-arrow" aria-hidden="true"> →</span>
              </button>
            </div>
          </form>
          <HeroSearchMobile
            it={selectedLanguage.code === "it"}
            summary={[
              tripKind ? (PLAN_KINDS.find((item) => item.id === tripKind)?.[selectedLanguage.code === "it" ? "shortIt" : "shortEn"] || "") : (selectedLanguage.code === "it" ? "Qualsiasi viaggio" : "Any trip"),
              whenStart ? (whenEnd && tripKind !== "experience" ? `${formatDay(whenStart, selectedLanguage.code === "it" ? "it" : "en")} / ${formatDay(whenEnd, selectedLanguage.code === "it" ? "it" : "en")}` : formatDay(whenStart, selectedLanguage.code === "it" ? "it" : "en")) : (selectedLanguage.code === "it" ? "Qualsiasi data" : "Any dates"),
              homePeople === 1 ? (selectedLanguage.code === "it" ? "1 ospite" : "1 guest") : (selectedLanguage.code === "it" ? `${homePeople} ospiti` : `${homePeople} guests`),
            ].join(" · ")}
            searchLabel={selectedLanguage.code === "it" ? "Pianifica il viaggio" : "Plan your trip"}
            onSearch={() => {
              const params = new URLSearchParams();
              if (tripKind) params.set("kind", tripKind);
              const when = whenStart && tripKind !== "experience" && whenEnd ? `${whenStart}/${whenEnd}` : whenStart;
              if (when) params.set("when", when);
              params.set("people", String(homePeople));
              if (homeBudget.trim()) params.set("budget", homeBudget.trim());
              window.location.href = params.size ? `/plan-your-trip?${params.toString()}` : "/plan-your-trip";
            }}
            fields={[
              {
                id: "kind",
                label: selectedLanguage.code === "it" ? "Viaggio" : "Trip",
                valueLabel: tripKind ? (PLAN_KINDS.find((item) => item.id === tripKind)?.[selectedLanguage.code === "it" ? "it" : "en"] || "") : (selectedLanguage.code === "it" ? "Scegli" : "Choose"),
                icon: "binoculars",
                value: tripKind,
                onChange: (value) => {
                  setTripKind(value);
                  if (value === "experience") setWhenEnd("");
                },
                options: PLAN_KINDS.map((item) => ({ value: item.id, label: selectedLanguage.code === "it" ? item.it : item.en })),
              },
              {
                id: "dates",
                label: selectedLanguage.code === "it" ? "Date" : "Dates",
                valueLabel: whenStart ? (whenEnd && tripKind !== "experience" ? `${formatDay(whenStart, selectedLanguage.code === "it" ? "it" : "en")} / ${formatDay(whenEnd, selectedLanguage.code === "it" ? "it" : "en")}` : formatDay(whenStart, selectedLanguage.code === "it" ? "it" : "en")) : (selectedLanguage.code === "it" ? "Scegli date" : "Select dates"),
                icon: "calendar",
                extra: (
                  <Calendar
                    lang={selectedLanguage.code === "it" ? "it" : "en"}
                    mode={tripKind === "experience" ? "single" : "range"}
                    start={whenStart}
                    end={tripKind === "experience" ? "" : whenEnd}
                    onChange={(start, end) => {
                      setWhenStart(start);
                      setWhenEnd(tripKind === "experience" ? "" : end);
                    }}
                  />
                ),
              },
              {
                id: "guests",
                label: selectedLanguage.code === "it" ? "Ospiti" : "Guests",
                valueLabel: homePeople === 1 ? (selectedLanguage.code === "it" ? "1 ospite" : "1 guest") : (selectedLanguage.code === "it" ? `${homePeople} ospiti` : `${homePeople} guests`),
                icon: "people",
                stepper: {
                  value: homePeople,
                  min: 1,
                  max: 12,
                  display: homePeople === 1 ? (selectedLanguage.code === "it" ? "1 ospite" : "1 guest") : (selectedLanguage.code === "it" ? `${homePeople} ospiti` : `${homePeople} guests`),
                  onChange: setHomePeople,
                },
              },
              {
                id: "budget",
                label: selectedLanguage.code === "it" ? "Budget (EUR)" : "Budget (EUR)",
                valueLabel: homeBudget || (selectedLanguage.code === "it" ? "Importo" : "Amount"),
                icon: "pin",
                extra: (
                  <input
                    inputMode="decimal"
                    value={homeBudget}
                    placeholder={selectedLanguage.code === "it" ? "Importo" : "Amount"}
                    onChange={(event) => setHomeBudget(event.target.value)}
                  />
                ),
              },
            ]}
          />
        </div>
          </section>

          <section id="home_about">
            <div className="home_about_wrapper">
              <div className="image" data-aos="custom">
                <img
                  width="1280"
                  height="1920"
                  src="/images/la-pelosa.webp"
                  className="home-about-img"
                  alt="The perfect Sardinia experience"
                  loading="lazy"
                  decoding="async"
                  fetchPriority="low"
                />
                <StockMark src="/images/la-pelosa.webp" />
              </div>
              <div className="info">
                <p className="home-about-eyebrow">{selectedLanguage.code === "it" ? "L'isola, con calma" : "The island, slowly"}</p>
                <div className="title">
                  <h2 data-reveal-02="words" data-scroll="scrub">
                    Struggling to Find{" "}
                    <span className="home-about-title-accent">
                      the Perfect Sardinia Experience?
                    </span>
                  </h2>
                  <h2 className="home-about-title-mobile">
                    {selectedLanguage.code === "it" ? "Fai fatica a trovare " : "Struggling to Find "}
                    <span className="home-about-title-accent">
                      {selectedLanguage.code === "it" ? "l'esperienza perfetta in Sardegna?" : "the Perfect Sardinia Experience?"}
                    </span>
                  </h2>
                </div>
                <p className="home-about-lead">
                  {selectedLanguage.code === "it"
                    ? "Organizzare un viaggio in Sardegna può sembrare troppo: tante scelte e poco tempo. Noi costruiamo itinerari su misura, così ogni dettaglio è già pensato."
                    : "Planning a trip to Sardinia can feel overwhelming—too many choices, too little time. We craft tailor-made itineraries where every detail is taken care of."}
                </p>
                <div className="text">
                  <p data-reveal-02="words" data-scroll="scrub">
                    <strong>OVERWHELMED BY CHOICES?</strong>
                    <br />
                    Planning a trip to Sardinia can feel overwhelming—too many choices,
                    too little time. How do you avoid the tourist traps and truly immerse
                    yourself in the island’s authentic charm? With Sardinia Discovery
                    Travels, you don’t have to worry. We craft tailor-made itineraries that
                    transform confusion into clarity, offering you a seamless,
                    unforgettable journey where every detail is taken care of.
                  </p>
                </div>
              </div>
              <aside className="home-insight">
                <strong>{selectedLanguage.code === "it" ? "TROPPE SCELTE?" : "OVERWHELMED BY CHOICES?"}</strong>
                <p>
                  {selectedLanguage.code === "it"
                    ? "Evita le trappole per turisti e vivi il carattere autentico dell'isola, con un viaggio chiaro dall'inizio alla fine."
                    : "Skip the tourist traps and settle into the island’s own rhythm, with a clear plan from the first day to the last."}
                </p>
              </aside>
            </div>
          </section>

          <section className="service-stories" id="experiences">
            <div className="service-stories-header">
              <p data-reveal-02="words" data-scroll="scrub">Curated Sardinia Experiences</p>
              <h2 data-reveal-02="lines" data-scroll="scrub">
                Six ways to discover
                <br />
                the island your way.
              </h2>
              <p className="home-exp-kicker">{selectedLanguage.code === "it" ? "Esperienze in Sardegna" : "Curated experiences"}</p>
              <h2 className="home-exp-title">{selectedLanguage.code === "it" ? "Cinque modi per scoprire l'isola." : "Five ways to discover the island."}</h2>
            </div>

            <div
              ref={serviceRailRef}
              className="service-card-rail"
              aria-label="Featured experiences"
              onPointerDown={() => {
                isServiceRailHeld.current = true;
                if (serviceRailReturnTimer.current) {
                  window.clearTimeout(serviceRailReturnTimer.current);
                }
              }}
              onPointerLeave={() => {
                isServiceRailHeld.current = false;
                returnServiceRailToMiddle(220);
              }}
              onPointerUp={() => {
                isServiceRailHeld.current = false;
                returnServiceRailToMiddle(220);
              }}
              onScroll={() => {
                if (!isServiceRailHeld.current) {
                  returnServiceRailToMiddle();
                }
              }}
            >
              {serviceCards.map((card) =>
                card.title === "Boat Tours" || card.title === "Hotel" || card.title === "4x4 Off Road" || card.title === "Adventure" || card.title === "Cooking Classes" ? (
                  <a className="service-story-card" href={card.title === "Hotel" ? "/hotels" : card.title === "4x4 Off Road" ? "/off-road" : card.title === "Adventure" ? "/escursioni" : card.title === "Cooking Classes" ? "/cooking-class" : "/boat-tours"} key={card.title}>
                    <img src={card.image} alt={card.title} loading="lazy" decoding="async" />
                    <StockMark src={card.image} />
                    <div className="service-card-overlay" />
                    <div className="service-card-copy">
                      <p>{card.eyebrow}</p>
                      <h3>{card.title}</h3>
                      <span>{card.description}</span>
                    </div>
                  </a>
                ) : (
                  <article className="service-story-card" key={card.title}>
                    <img src={card.image} alt={card.title} loading="lazy" decoding="async" />
                    <StockMark src={card.image} />
                    <div className="service-card-overlay" />
                    <div className="service-card-copy">
                      <p>{card.eyebrow}</p>
                      <h3>{card.title}</h3>
                      <span>{card.description}</span>
                    </div>
                  </article>
                ),
              )}
            </div>

            <div className="home-exp-mobile">
              <div
                ref={homeExpRailRef}
                className="home-exp-rail"
                aria-label={selectedLanguage.code === "it" ? "Esperienze" : "Experiences"}
                onScroll={() => {
                  const rail = homeExpRailRef.current;
                  if (!rail) return;
                  const card = rail.querySelector<HTMLElement>(".home-exp-card");
                  if (!card) return;
                  const step = card.offsetWidth + 12;
                  setHomeExpIndex(Math.round(rail.scrollLeft / step));
                }}
              >
                {experienceItems.map((item) => (
                  <a className="home-exp-card" href={item.href} key={item.href}>
                    <img src={item.image} alt={selectedLanguage.code === "it" ? item.titleIt : item.title} loading="lazy" decoding="async" />
                    <StockMark src={item.image} />
                    <div className="home-exp-copy">
                      <p>{selectedLanguage.code === "it" ? "Esperienza" : "Experience"}</p>
                      <h3>{selectedLanguage.code === "it" ? item.titleIt : item.title}</h3>
                      <span>{selectedLanguage.code === "it" ? item.descriptionIt : item.description}</span>
                    </div>
                  </a>
                ))}
              </div>
              <div className="home-exp-dots" aria-hidden="true">
                {experienceItems.map((item, index) => (
                  <button
                    key={item.href}
                    type="button"
                    className={index === homeExpIndex ? "is-active" : ""}
                    tabIndex={-1}
                    onClick={() => {
                      const rail = homeExpRailRef.current;
                      const card = rail?.querySelectorAll<HTMLElement>(".home-exp-card")[index];
                      card?.scrollIntoView({ behavior: "smooth", inline: "start", block: "nearest" });
                    }}
                  />
                ))}
              </div>
            </div>
          </section>

          <CinematicHero>
          <section className="home-packages" aria-label={selectedLanguage.code === "it" ? "Pacchetti in evidenza" : "Featured packages"}>
            <p className="home-packages-kicker">{selectedLanguage.code === "it" ? "Pacchetti" : "Packages"}</p>
            <h2>{selectedLanguage.code === "it" ? "Viaggi da cui partire." : "Journeys to start from."}</h2>
            {HOME_PACKAGES.map((pkg) => {
              const it = selectedLanguage.code === "it";
              const copy = it ? pkg.it : pkg.en;
              const zone = ZONES.find((item) => item.id === pkg.zone);
              const theme = THEMES.find((item) => item.id === pkg.theme);
              const duration = pkg.stay ? (it ? pkg.stay.it : pkg.stay.en) : (it ? `${pkg.days} giorni · ${pkg.nights} notti` : `${pkg.days} Days · ${pkg.nights} Nights`);
              const group = (copy.notes || []).some((note) => /grupp|group/i.test(note));
              const href = `${it ? "/pacchetti" : "/packages"}/${pkg.slug}`;
              const photo = pkg.images[0] || packageStock(pkg.slug) || "";
              const basketId = `pkg:${pkg.slug}`;
              const savedBasket = basketIds.has(basketId);
              const tip = basketCopy(it ? "it" : "en");
              return (
                <article className="home-package-card xp-card" key={pkg.slug}>
                  <a className="xp-card-open" href={href} aria-label={copy.title} />
                  <div className="xp-card-photo">
                    {photo ? <img src={photo} alt="Sardinia travel photo" loading="lazy" decoding="async" /> : null}
                    {photo ? <StockMark src={photo} /> : null}
                  </div>
                  <div className="xp-card-blur" aria-hidden="true" />
                  <div className="xp-card-shade" aria-hidden="true" />
                  <div className="xp-card-top">
                    <span className="xp-card-badge">{duration}</span>
                  </div>
                  <div className="xp-card-body">
                    <h2>{copy.title}</h2>
                    <p className="xp-card-desc">{shortIntro(copy.intro)}</p>
                    <div className="xp-card-meta">
                      <span>{zone ? (it ? zone.it : zone.en) : (it ? "Sardegna" : "Sardinia")}</span>
                      <span>{group ? (it ? "Piccolo gruppo" : "Small group") : (it ? "Su misura" : "Tailor-made")}</span>
                      {theme ? <span>{it ? theme.it : theme.en}</span> : null}
                    </div>
                    <div className="xp-card-cta">
                      <CardExploreLink href={href}>{it ? "Scopri l'itinerario" : "Explore itinerary"}</CardExploreLink>
                      <button type="button" className={`xp-card-basket${savedBasket ? " is-on" : ""}`} aria-pressed={savedBasket} aria-label={savedBasket ? tip.addedTip : tip.addTip} onClick={() => toggleBasket(basketId)}>
                        {savedBasket ? (
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5" /></svg>
                        ) : (
                          <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z" /><path d="M3 6h18" /><path d="M16 10a4 4 0 0 1-8 0" /></svg>
                        )}
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
            <a className="home-packages-all" href={selectedLanguage.code === "it" ? "/pacchetti/" : "/packages/"}>
              {selectedLanguage.code === "it" ? "Tutti i pacchetti →" : "View all packages →"}
            </a>
          </section>
          </CinematicHero>

          <GoogleReviews />

          <MosaicReveal headline={selectedLanguage.code === "it" ? ["Un posto per", "rallentare."] : ["Somewhere to", "slow down."]} />

        </main>
        <SiteFooter />
      </div>
    </div>
    </>
  );
}

function NavButton({
  label,
  active,
  onOpen,
}: {
  label: string;
  active: boolean;
  onOpen: () => void;
}) {
  return (
    <button
      className={`nav-link nav-button ${active ? "is-active" : ""}`}
      onClick={onOpen}
      onFocus={onOpen}
      onMouseEnter={onOpen}
      type="button"
    >
      <span>{label}</span>
      <span className="chevron" aria-hidden="true" />
    </button>
  );
}

function WhenField({ lang, range, open, setOpen, start, end, onChange, boxRef }: {
  lang: "en" | "it";
  range: boolean;
  open: boolean;
  setOpen: (open: boolean) => void;
  start: string;
  end: string;
  onChange: (start: string, end: string) => void;
  boxRef: { current: HTMLDivElement | null };
}) {
  const it = lang === "it";
  const text = start
    ? end && range ? `${formatDay(start, lang)} – ${formatDay(end, lang)}` : formatDay(start, lang)
    : "";
  const value = start && range && end ? `${start}/${end}` : start;
  useEffect(() => {
    if (!open) return;
    const pop = boxRef.current?.querySelector(".trip-when-pop");
    if (!pop) return;
    const rect = pop.getBoundingClientRect();
    const overflow = rect.bottom - (window.innerHeight - 12);
    if (overflow > 0) window.scrollBy({ top: overflow, behavior: "smooth" });
  }, [open, boxRef]);
  return (
    <div className="trip-field trip-when" ref={boxRef}>
      <span className="trip-field-label">{it ? "Quando" : "When"}</span>
      <button type="button" className={`trip-when-btn${text ? "" : " is-empty"}`} aria-expanded={open} aria-haspopup="dialog" onClick={() => setOpen(!open)}>
        {text || (it ? "Mese, date o flessibile" : "Month, dates or flexible")}
      </button>
      <input type="hidden" name="when" value={value} />
      {open ? (
        <div className="trip-when-pop" role="dialog" aria-label={it ? "Scegli le date" : "Choose the dates"}>
          <Calendar lang={lang} mode={range ? "range" : "single"} start={start} end={range ? end : ""} onChange={onChange} />
        </div>
      ) : null}
    </div>
  );
}

function TripIcon({ name }: { name: TripFieldKey | "search" }) {
  if (name === "where") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M12 21s6-5.2 6-11a6 6 0 0 0-12 0c0 5.8 6 11 6 11Z" />
        <path d="M12 12.2a2.4 2.4 0 1 0 0-4.8 2.4 2.4 0 0 0 0 4.8Z" />
      </svg>
    );
  }

  if (name === "type") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M4.5 9.5 12 4l7.5 5.5v8.2a1.8 1.8 0 0 1-1.8 1.8H6.3a1.8 1.8 0 0 1-1.8-1.8V9.5Z" />
        <path d="M9 19.5v-5.2h6v5.2" />
      </svg>
    );
  }

  if (name === "when") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M7 4.5v3M17 4.5v3M5 9.5h14" />
        <path d="M6.8 6.5h10.4A2.3 2.3 0 0 1 19.5 8.8v8.4a2.3 2.3 0 0 1-2.3 2.3H6.8a2.3 2.3 0 0 1-2.3-2.3V8.8a2.3 2.3 0 0 1 2.3-2.3Z" />
      </svg>
    );
  }

  if (name === "travel") {
    return (
      <svg aria-hidden="true" viewBox="0 0 24 24">
        <path d="M8.7 11.1a3.1 3.1 0 1 0 0-6.2 3.1 3.1 0 0 0 0 6.2ZM15.8 12.2a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5Z" />
        <path d="M3.9 19.2c.7-3.2 2.4-5 4.8-5s4.1 1.8 4.8 5M13 18.4c.6-2.3 1.8-3.6 3.6-3.6 1.7 0 2.9 1.2 3.5 3.6" />
      </svg>
    );
  }

  return (
    <svg aria-hidden="true" viewBox="0 0 24 24">
      <path d="M10.8 18.1a7.3 7.3 0 1 0 0-14.6 7.3 7.3 0 0 0 0 14.6Z" />
      <path d="m16 16 4.5 4.5" />
    </svg>
  );
}
