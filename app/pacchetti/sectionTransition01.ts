type HostGsap = {
  registerPlugin: (...plugins: unknown[]) => void;
  set: (target: unknown, vars: Record<string, unknown>) => void;
  to: (target: unknown, vars: Record<string, unknown>) => unknown;
  timeline: (vars?: Record<string, unknown>) => {
    to: (target: unknown, vars: Record<string, unknown>, position?: number) => unknown;
    fromTo: (target: unknown, from: Record<string, unknown>, to: Record<string, unknown>, position?: number) => unknown;
  };
};
type HostScrollTrigger = {
  create: (vars: Record<string, unknown>) => unknown;
  config?: (vars: { ignoreMobileResize: boolean }) => void;
};

/** The page scroller is the CDN GSAP (layout.tsx). Tweens must use that
 *  same copy with its ScrollTrigger registered. Mixing in the bundled
 *  plugin leaves scrollTrigger unrecognised, so the tween plays at once. */
function pageGsap(): { g: HostGsap; ST: HostScrollTrigger } | null {
  if (typeof window === "undefined") return null;
  const hosted = window as unknown as { gsap?: HostGsap; ScrollTrigger?: HostScrollTrigger };
  if (!hosted.gsap || !hosted.ScrollTrigger) return null;
  hosted.gsap.registerPlugin(hosted.ScrollTrigger);
  hosted.ScrollTrigger.config?.({ ignoreMobileResize: true });
  return { g: hosted.gsap, ST: hosted.ScrollTrigger };
}

export function sectionTransition01(scopeOrConfig: ParentNode | Record<string, unknown> = document, maybeConfig: Record<string, unknown> = {}) {
  const DEFAULT_CONFIG = {
    parallaxY: 400,
    revealY: 0,
    overlayColor: "black",
    mobile: {
      breakpoint: 768,
      strategy: "simplify",
    },
  };

  const isScope = (value: unknown): value is ParentNode => value instanceof Element || value instanceof Document;

  const getConfig = (overrides: Record<string, unknown> = {}) => ({
    ...DEFAULT_CONFIG,
    ...overrides,
    mobile: {
      ...DEFAULT_CONFIG.mobile,
      ...((overrides.mobile as Record<string, unknown> | undefined) || {}),
    },
  });

  const getYValue = (section: HTMLElement, fallback: number) => {
    const yValue = parseFloat(section.dataset.stY || String(fallback));
    return Number.isNaN(yValue) ? fallback : yValue;
  };

  const getOpacityValue = (section: HTMLElement) => {
    const opacityValue = parseFloat(section.dataset.stOpacity || "");
    if (Number.isNaN(opacityValue)) return null;
    return Math.max(0, Math.min(1, opacityValue));
  };

  const getOverlayColor = (section: HTMLElement, fallback: string) => section.dataset.stOverlay || fallback;

  const getOverlayElement = (section: HTMLElement, color: string) => {
    let overlay = section.querySelector<HTMLElement>("[data-st-overlay-el]");

    if (!overlay) {
      overlay = document.createElement("div");
      overlay.setAttribute("data-st-overlay-el", "");
      overlay.setAttribute("aria-hidden", "true");
      section.append(overlay);
    }

    if (getComputedStyle(section).position === "static") {
      section.style.position = "relative";
    }

    section.style.isolation = "isolate";

    Object.assign(overlay.style, {
      position: "absolute",
      inset: "0",
      zIndex: "1",
      pointerEvents: "none",
      background: color,
      opacity: "0",
      willChange: "opacity",
    });

    return overlay;
  };

  const resetOverlay = (section: HTMLElement) => {
    const existingOverlay = section.querySelector("[data-st-overlay-el]");
    if (existingOverlay) {
      g.set(existingOverlay, { opacity: 0 });
    }
  };

  const getConfiguredYValue = (section: HTMLElement, mode: string, config: typeof DEFAULT_CONFIG) => {
    if (mode === "reveal") {
      return getYValue(section, config.revealY);
    }

    if (mode === "parallax") {
      return getYValue(section, config.parallaxY);
    }

    return 0;
  };

  const isMobileViewport = (config: typeof DEFAULT_CONFIG) => (
    window.matchMedia(`(max-width: ${config.mobile.breakpoint}px)`).matches
  );

  const getMobileStrategy = (config: typeof DEFAULT_CONFIG) => {
    const allowed = new Set(["same", "disable", "simplify"]);
    return allowed.has(config.mobile.strategy)
      ? config.mobile.strategy
      : DEFAULT_CONFIG.mobile.strategy;
  };

  const hasYMotion = (mode: string, y: number) => mode === "parallax" || (mode === "reveal" && y !== 0);

  const resolveTransition = (mode: string, y: number, strategy: string, isMobile: boolean) => {
    if (!isMobile || strategy === "same" || !hasYMotion(mode, y)) {
      return { mode, y };
    }

    if (strategy === "disable") {
      return { mode: "none", y: 0 };
    }

    if (mode === "parallax") {
      return { mode: "pin", y: 0 };
    }

    return { mode, y: 0 };
  };

  const scope = isScope(scopeOrConfig) ? scopeOrConfig : document;
  const config = getConfig(isScope(scopeOrConfig) ? maybeConfig : scopeOrConfig);
  const hosted = pageGsap();
  if (!hosted) return;
  const { g, ST } = hosted;
  const mobileStrategy = getMobileStrategy(config);
  const isMobile = isMobileViewport(config);
  const sections = scope.querySelectorAll<HTMLElement>("[data-st-01]");

  sections.forEach((section) => {
    const configuredMode = section.getAttribute("data-st-01") || "parallax";
    const configuredY = getConfiguredYValue(section, configuredMode, config);
    const opacity = getOpacityValue(section);
    const { mode, y } = resolveTransition(
      configuredMode,
      configuredY,
      mobileStrategy,
      isMobile,
    );

    if (mode === "none") {
      resetOverlay(section);
      return;
    }

    if (mode === "reveal") {
      const previousSection = section.previousElementSibling;
      if (!previousSection) return;

      g.set(previousSection, { zIndex: 1 });
      g.set(section, {
        position: "sticky",
        bottom: 0,
        zIndex: 0,
      });

      if (opacity === null) resetOverlay(section);

      if (y === 0 && opacity === null) return;

      const timeline = g.timeline({
        scrollTrigger: {
          trigger: previousSection,
          start: "bottom bottom",
          end: () => `+=${section.offsetHeight}`,
          scrub: true,
        },
      });

      if (y !== 0) {
        timeline.fromTo(section, {
          y,
        }, {
          y: 0,
          ease: "none",
          force3D: true,
        }, 0);
      }

      if (opacity !== null) {
        const overlay = getOverlayElement(section, getOverlayColor(section, config.overlayColor));
        g.set(overlay, { opacity });
        timeline.to(overlay, { opacity: 0, ease: "none" }, 0);
      }

      return;
    }

    const nextSection = section.nextElementSibling;
    if (!nextSection) return;

    if (mode === "pin") {
      ST.create({
        trigger: nextSection,
        start: "top bottom",
        end: "top top",
        pin: section,
        pinSpacing: false,
        anticipatePin: 1,
      });

      if (configuredMode === "parallax" && opacity !== null) {
        const overlay = getOverlayElement(section, getOverlayColor(section, config.overlayColor));

        g.timeline({
          scrollTrigger: {
            trigger: nextSection,
            start: "top bottom",
            end: "top top",
            scrub: true,
          },
        }).to(overlay, { opacity, ease: "none" }, 0);
        return;
      }

      resetOverlay(section);
      return;
    }

    const scrollTrigger = {
      trigger: nextSection,
      start: "top bottom",
      end: "top top",
      scrub: true,
    };

    const tween = {
      y,
      ease: "none",
      force3D: true,
    };

    if (opacity === null) {
      resetOverlay(section);
      g.to(section, { ...tween, scrollTrigger });
      return;
    }

    const overlay = getOverlayElement(section, getOverlayColor(section, config.overlayColor));

    g.timeline({ scrollTrigger })
      .to(section, tween, 0)
      .to(overlay, { opacity, ease: "none" }, 0);
  });
}
