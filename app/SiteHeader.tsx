"use client";

import { useEffect, useRef, useState } from "react";
import { useLanguageMenu } from "./useLanguageMenu";
import { SITE_LANG_EVENT, isSiteLang, readSiteLang, writeSiteLang } from "./siteLang";
import { createPortal } from "react-dom";
import type { CSSProperties } from "react";
import { StockMark } from "./stock/StockLabel";
import { menuThumb, preloadMenuThumbs } from "./menuThumbs";
import { PhoneMenu } from "./PhoneMenu";
import { syncHeaderChrome } from "./headerChrome";
import { HeaderDropdownBackdrop } from "./HeaderDropdownBackdrop";

// Shared site header: the same nav pill + dropdowns + slide-in menu as the
// homepage, self-contained so any page can render it. Links point to /#… so
// they navigate to the homepage sections from sub-pages.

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

const languages = [
  { code: "en", label: "English", shortLabel: "EN", flag: "🇬🇧" },
  { code: "it", label: "Italian", shortLabel: "IT", flag: "🇮🇹" },
  { code: "nl", label: "Dutch", shortLabel: "NL", flag: "🇳🇱" },
];

type DropdownKey = "explore" | "experiences" | "services" | "destinations";

function NavButton({ label, active, onOpen }: { label: string; active: boolean; onOpen: () => void }) {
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

export function SiteHeader() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState<DropdownKey | null>(null);
  const [renderedDropdown, setRenderedDropdown] = useState<DropdownKey | null>(null);
  const [isDropdownSwitching, setIsDropdownSwitching] = useState(false);
  const [activeExplore, setActiveExplore] = useState(0);
  const [activeDestination, setActiveDestination] = useState(0);
  const [selectedLanguage, setSelectedLanguage] = useState(languages[0]);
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
  const [menuMounted, setMenuMounted] = useState(false);
  const [menuOrigin, setMenuOrigin] = useState<CSSProperties>({});
  const closeTimer = useRef<number | null>(null);
  const switchTimer = useRef<number | null>(null);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const apply = () => {
      const code = readSiteLang();
      const found = languages.find((language) => language.code === code);
      if (found) setSelectedLanguage(found);
    };
    apply();
    const q = new URLSearchParams(window.location.search).get("lang");
    if (isSiteLang(q)) writeSiteLang(q);
    window.addEventListener(SITE_LANG_EVENT, apply);
    return () => window.removeEventListener(SITE_LANG_EVENT, apply);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const wrapper = document.getElementById("smooth-wrapper");
      const scrolled = Math.max(window.scrollY, wrapper?.scrollTop ?? 0) > 120;
      setIsScrolled(scrolled);
      syncHeaderChrome(scrolled);
      setActiveDropdown(null);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    const wrapper = document.getElementById("smooth-wrapper");
    wrapper?.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", handleScroll);
      wrapper?.removeEventListener("scroll", handleScroll);
    };
  }, []);

  useEffect(() => {
    if (switchTimer.current) window.clearTimeout(switchTimer.current);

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

    const w = window as unknown as {
      ScrollSmoother?: { get?: () => { paused: (v: boolean) => void } | undefined };
    };
    const smoother = w.ScrollSmoother?.get?.();
    smoother?.paused(true);
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";

    window.requestAnimationFrame(() => {
      const closeBtn = panel?.querySelector<HTMLElement>(".site-menu-close");
      (closeBtn || focusables()[0])?.focus();
    });

    return () => {
      window.removeEventListener("keydown", onKeyDown);
      smoother?.paused(false);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
      (menuButtonRef.current ?? previouslyFocused)?.focus?.({ preventScroll: true });
    };
  }, [isMenuOpen]);

  const captureMenuOrigin = () => {
    const button = menuButtonRef.current;
    if (!button) return;
    const rect = button.getBoundingClientRect();
    setMenuOrigin({
      "--menu-pill-top": `${rect.top}px`,
      "--menu-pill-right": `${window.innerWidth - rect.right}px`,
      "--menu-pill-width": `${rect.width}px`,
      "--menu-pill-height": `${rect.height}px`,
    } as CSSProperties);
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

  const openDropdown = (menu: DropdownKey) => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    if (switchTimer.current) window.clearTimeout(switchTimer.current);
    if (menu === "explore" && activeDropdown !== "explore") setActiveExplore(0);
    if (menu === "destinations" && activeDropdown !== "destinations") setActiveDestination(0);
    setIsLanguageOpen(false);
    setIsDropdownSwitching(false);
    closeSiteMenu();
    setRenderedDropdown(menu);
    setActiveDropdown(menu);
  };

  const closeDropdown = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    if (switchTimer.current) window.clearTimeout(switchTimer.current);
    setIsDropdownSwitching(false);
    setActiveDropdown(null);
    setRenderedDropdown(null);
  };

  const scheduleClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
    closeTimer.current = window.setTimeout(() => setActiveDropdown(null), 120);
  };

  const cancelClose = () => {
    if (closeTimer.current) window.clearTimeout(closeTimer.current);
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
            <NavButton label={selectedLanguage.code === "it" ? "Esperienze" : "Experiences"} active={activeDropdown === "experiences"} onOpen={() => openDropdown("experiences")} />
            <NavButton label={selectedLanguage.code === "it" ? "Servizi" : "Services"} active={activeDropdown === "services"} onOpen={() => openDropdown("services")} />
            <a className="nav-link nav-link-static" href="/pacchetti" onMouseEnter={closeDropdown} onFocus={closeDropdown}>
              {selectedLanguage.code === "it" ? "Pacchetti" : "Packages"}
            </a>
            <NavButton label={selectedLanguage.code === "it" ? "Esplora" : "Explore"} active={activeDropdown === "explore"} onOpen={() => openDropdown("explore")} />
            <NavButton label={selectedLanguage.code === "it" ? "Destinazioni" : "Destinations"} active={activeDropdown === "destinations"} onOpen={() => openDropdown("destinations")} />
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
                    className={`language-option ${selectedLanguage.code === language.code ? "is-selected" : ""}`}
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
                    className={`explore-image-layer ${activeExplore === index ? "is-visible" : ""}`}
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
                const href = "href" in item && item.href ? item.href : item.title === "hotel" ? "/hotels" : item.title === "off road" ? "/off-road" : "/#experiences";
                return (
                <a className="experience-card" href={href} key={item.title}>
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
                    className={`destination-option ${activeDestination === index ? "is-active" : ""}`}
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
                    className={`destination-image-layer ${activeDestination === index ? "is-visible" : ""}`}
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

      {menuMounted &&
        createPortal(
          <div className={`site-menu-overlay ${isMenuOpen ? "is-open" : ""}`} style={menuOrigin}>
        <button className="site-menu-backdrop" type="button" aria-label="Close menu" onClick={closeSiteMenu} />
        <aside
          className="site-menu-panel"
          id="site-menu-panel"
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
            aria-hidden={!isMenuOpen}
            inert={!isMenuOpen}
        >
          <button className="site-menu-close" type="button" aria-label="Close menu" onClick={closeSiteMenu}>
            <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
              <path d="M6.4 6.4 17.6 17.6M17.6 6.4 6.4 17.6" />
            </svg>
          </button>

          <div className="site-menu-content">
            <PhoneMenu
              lang={selectedLanguage.code === "it" ? "it" : "en"}
              onClose={closeSiteMenu}
              onNavigate={(event, href) => { closeSiteMenu(); followMenuLink(event, href); }}
            />
            <div className="site-menu-legacy">
            <p className="site-menu-kicker"><span className="item-reveal">{selectedLanguage.code === "it" ? "Navigazione" : "Navigation"}</span></p>
            {([
              {
                kicker: selectedLanguage.code === "it" ? "Esperienze" : "Experiences",
                items: experienceItems.map((item) => ({
                  label: selectedLanguage.code === "it" && item.titleIt ? item.titleIt : item.title,
                  href: item.href ?? (item.title === "off road" ? "/off-road" : "/escursioni"),
                })),
              },
              {
                kicker: selectedLanguage.code === "it" ? "Servizi" : "Services",
                items: serviceItems.map((item) => ({
                  label: selectedLanguage.code === "it" && item.titleIt ? item.titleIt : item.title,
                  href: item.href,
                })),
              },
              {
                kicker: selectedLanguage.code === "it" ? "Esplora" : "Explore",
                items: exploreItems.map((item) => ({
                  label: selectedLanguage.code === "it" && item.titleIt ? item.titleIt : item.title,
                  href: item.href,
                })),
              },
              {
                kicker: selectedLanguage.code === "it" ? "Destinazioni" : "Destinations",
                items: destinationItems.map((item) => ({
                  label: selectedLanguage.code === "it" && item.titleIt ? item.titleIt : item.title,
                  href: destinationHref(item.title),
                })),
              },
              {
                kicker: selectedLanguage.code === "it" ? "Pagine" : "Pages",
                items: [
                  { label: "Home", href: "/" },
                  { label: selectedLanguage.code === "it" ? "Pacchetti" : "Packages", href: "/pacchetti" },
                  { label: selectedLanguage.code === "it" ? "Pianifica il viaggio" : "Plan your trip", href: "/plan-your-trip" },
                  { label: selectedLanguage.code === "it" ? "Contatti" : "Contact", href: "/contact" },
                  { label: "Partner", href: `/partner?lang=${selectedLanguage.code === "it" ? "it" : "en"}` },
                ],
              },
            ] as const).map((group) => (
              <div className="site-menu-group" key={group.kicker}>
                <p className="site-menu-kicker">{group.kicker}</p>
                <nav className="site-menu-sublinks" aria-label={group.kicker}>
                  {group.items.map((item) => (
                    <a
                      href={item.href}
                      key={item.href + item.label}
                      onClick={(event) => { closeSiteMenu(); followMenuLink(event, item.href); }}
                    >
                      {item.label}
                    </a>
                  ))}
                </nav>
              </div>
            ))}

            <div className="site-menu-divider" aria-hidden="true" />

            <div className="site-menu-social">
              <a href="https://www.instagram.com/" target="_blank" rel="noreferrer noopener" data-drawer-item="" style={{ "--item-index": 8 } as CSSProperties}>
                  <span className="item-reveal"><span className="item-label">Instagram</span></span>
                </a>
              <a href="https://www.facebook.com/" target="_blank" rel="noreferrer noopener" data-drawer-item="" style={{ "--item-index": 8 } as CSSProperties}>
                  <span className="item-reveal"><span className="item-label">Facebook</span></span>
                </a>
            </div>

            <div className="site-menu-copy">
              <p className="site-menu-tagline">{selectedLanguage.code === "it" ? "Scopri la Sardegna, oltre l'ordinario." : "Discover Sardinia, beyond the ordinary."}</p>
              <p className="site-menu-sub">
                {selectedLanguage.code === "it" ? "Esperienze autentiche, persone del posto e luoghi ancora intatti." : "Authentic experiences, local people and untouched places."}
              </p>
            </div>
            <div className="site-menu-photo-note"><StockMark src="/menu/cliffs-dusk.webp" /></div>
            </div>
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

    </>
  );
}
