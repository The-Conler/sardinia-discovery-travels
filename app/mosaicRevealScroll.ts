/* Mosaic Reveal Scroll — vanilla GSAP + ScrollTrigger.
 * gsap / ScrollTrigger are loaded globally from the CDN in app/layout.tsx,
 * so this reads them from window instead of importing a second copy. */
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
type MosaicRoot = HTMLElement & { mosaicRevealCleanup?: () => void };
import { siteZoom } from "./siteZoom";
import { lockMobileScrollTrigger } from "./scrollTriggerMobile";

export function mosaicRevealScroll(scope: Element | Document = document): () => void {
  const w = window as Any;
  const gsap = w.gsap;
  const ScrollTrigger = w.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return () => {};
  gsap.registerPlugin(ScrollTrigger);
  lockMobileScrollTrigger();

  const roots: MosaicRoot[] = [];
  if (scope instanceof HTMLElement && scope.matches("[data-mosaic-reveal]")) roots.push(scope);
  scope.querySelectorAll<HTMLElement>("[data-mosaic-reveal]").forEach((r) => roots.push(r));

  const cleanups = roots.map((root) => {
    root.mosaicRevealCleanup?.();
    const camera = root.querySelector<HTMLElement>(".camera");
    const featured = root.querySelector<HTMLElement>("[data-featured]");
    const lines = root.querySelectorAll<HTMLElement>("[data-mosaic-headline] .line");
    if (!camera || !featured) return () => {};

    const phoneMq = window.matchMedia("(max-width: 768px)");
    const syncMobileStage = () => {
      if (!phoneMq.matches) {
        root.style.height = "";
        root.style.removeProperty("--mosaic-header");
        camera.style.removeProperty("height");
        return;
      }
      const header = document.querySelector<HTMLElement>(".travel-header");
      if (header) {
        root.style.setProperty("--mosaic-header", `${Math.ceil(header.getBoundingClientRect().bottom)}px`);
      }
      // Keep the camera on the live visible viewport. iOS toolbars change dvh
      // after first paint, and a frozen pixel height leaves a black band or
      // clips the bottom row.
      const viewH = Math.round(window.visualViewport?.height || window.innerHeight);
      // GSAP pin writes an inline height. Replace it with the live viewport so
      // a toolbar shrink cannot leave the old taller stage clipping the photos.
      camera.style.setProperty("height", `${viewH}px`, "important");
      const camH = Math.round(camera.getBoundingClientRect().height) || viewH;
      if (camH > 0) root.style.height = `${camH * 2}px`;
    };
    syncMobileStage();

    const context = gsap.context(() => {
      const blur = getComputedStyle(root).getPropertyValue("--mosaic-sweep-blur").trim() || "blur(6px)";
      const phone = phoneMq.matches;
      // The site wraps every page in ScrollSmoother, which transforms
      // #smooth-content, so native sticky can't hold the camera. Always hold it
      // with a ScrollTrigger pin over the same interval (section height gives the space).
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          // Screen-pixel heights so the pin length is right under the site zoom.
          end: () => `+=${Math.max(0, root.getBoundingClientRect().height - camera.getBoundingClientRect().height)}`,
          scrub: 0.6,
          invalidateOnRefresh: true,
          pin: camera,
          pinSpacing: false,
          // Anticipating the pin jumps the collage on a phone.
          anticipatePin: phone ? 0 : 1,
        },
      });
      // GPU-only shrink: the collage is laid out at its final size and starts
      // scaled up around the centre so the featured photo fills the camera.
      const collage = root.querySelector<HTMLElement>("[data-collage]");
      tl.fromTo(
        collage,
        // The camera is kept unzoomed and the collage inside it is zoomed (see SITE ZOOM in globals.css).
        { scale: () => { const z = siteZoom(); return Math.max(camera.clientWidth / (featured.offsetWidth * z), camera.clientHeight / (featured.offsetHeight * z)); } },
        { scale: 1, duration: 1, ease: "power1.inOut" },
        0,
      );
      tl.fromTo(featured, { "--mosaic-shade": 0 }, { "--mosaic-shade": 0.3, duration: 0.26 }, 0.18);
      tl.fromTo(
        lines,
        { backgroundPosition: "100% 0%", filter: blur },
        { backgroundPosition: "0% 0%", filter: "blur(0px)", duration: 0.32, stagger: 0.1 },
        0.18,
      );
    }, root);

    let refreshTimer: ReturnType<typeof setTimeout> | undefined;
    const onViewportChange = () => {
      if (!phoneMq.matches) return;
      syncMobileStage();
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        ScrollTrigger.refresh();
        syncMobileStage();
      }, 80);
    };
    window.visualViewport?.addEventListener("resize", onViewportChange);
    window.addEventListener("resize", onViewportChange);
    window.addEventListener("orientationchange", onViewportChange);

    const cleanup = () => {
      clearTimeout(refreshTimer);
      window.visualViewport?.removeEventListener("resize", onViewportChange);
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("orientationchange", onViewportChange);
      context.revert();
      root.style.height = "";
      root.style.removeProperty("--mosaic-header");
      camera.style.removeProperty("height");
      if (root.mosaicRevealCleanup === cleanup) delete root.mosaicRevealCleanup;
    };
    root.mosaicRevealCleanup = cleanup;
    return cleanup;
  });

  return () => cleanups.forEach((c) => c());
}
