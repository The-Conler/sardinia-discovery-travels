/* Mosaic Reveal Scroll — vanilla GSAP + ScrollTrigger.
 * gsap / ScrollTrigger are loaded globally from the CDN in app/layout.tsx,
 * so this reads them from window instead of importing a second copy. */
/* eslint-disable @typescript-eslint/no-explicit-any */
type Any = any;
type MosaicRoot = HTMLElement & { mosaicRevealCleanup?: () => void };
import { siteZoom } from "./siteZoom";
import { lockMobileScrollTrigger } from "./scrollTriggerMobile";

function liveViewHeight() {
  return Math.round(window.visualViewport?.height || window.innerHeight);
}

function footerCoversMosaic(root: HTMLElement) {
  const main = root.closest("main");
  const footer = root.ownerDocument.querySelector("[data-footer-2]");
  if (!main || !footer || main.nextElementSibling !== footer) return false;
  const last = main.lastElementChild;
  return last === root || Boolean(last?.contains(root));
}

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
        camera.style.removeProperty("max-height");
        return;
      }
      const header = document.querySelector<HTMLElement>(".travel-header");
      if (header) {
        root.style.setProperty("--mosaic-header", `${Math.ceil(header.getBoundingClientRect().bottom)}px`);
      }
      // One live visible height for the camera, the pin travel, and the
      // section. iOS toolbars change dvh after first paint; a leftover GSAP
      // max-height from the previous viewport leaves slivers and a dark gap.
      const viewH = liveViewHeight();
      camera.style.setProperty("height", `${viewH}px`, "important");
      camera.style.setProperty("max-height", `${viewH}px`, "important");
      // Homepage mosaic is followed by the closing banner. An extra viewport
      // keeps the collage pinned while that banner covers it, so tiles never
      // scroll under the fixed header as thin slivers.
      root.style.height = `${viewH * (footerCoversMosaic(root) ? 3 : 2)}px`;
    };
    syncMobileStage();

    const context = gsap.context(() => {
      const blur = getComputedStyle(root).getPropertyValue("--mosaic-sweep-blur").trim() || "blur(6px)";
      const phone = phoneMq.matches;
      const cover = phone && footerCoversMosaic(root);
      // The site wraps every page in ScrollSmoother, which transforms
      // #smooth-content, so native sticky can't hold the camera. Always hold it
      // with a ScrollTrigger pin over the same interval (section height gives the space).
      const tl = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: root,
          start: "top top",
          // Phone pin travel is the live camera height. Measuring the camera
          // after a toolbar resize can still see GSAP's previous max-height.
          // The homepage hold adds a second viewport so the banner can cover
          // the finished collage instead of letting it scroll away.
          end: () => {
            if (phoneMq.matches) return `+=${liveViewHeight() * (footerCoversMosaic(root) ? 2 : 1)}`;
            return `+=${Math.max(0, root.getBoundingClientRect().height - camera.getBoundingClientRect().height)}`;
          },
          scrub: 0.6,
          invalidateOnRefresh: true,
          pin: camera,
          pinSpacing: false,
          // Anticipating the pin jumps the collage on a phone.
          anticipatePin: phone ? 0 : 1,
          onRefresh: () => syncMobileStage(),
          onLeave: () => {
            if (phoneMq.matches && footerCoversMosaic(root)) camera.style.visibility = "hidden";
          },
          onEnterBack: () => {
            camera.style.visibility = "";
          },
        },
      });
      // GPU-only shrink: the collage is laid out at its final size and starts
      // scaled up around the centre so the featured photo fills the camera.
      const collage = root.querySelector<HTMLElement>("[data-collage]");
      const zoomSpan = cover ? 0.5 : 1;
      tl.fromTo(
        collage,
        // The camera is kept unzoomed and the collage inside it is zoomed (see SITE ZOOM in globals.css).
        { scale: () => { const z = siteZoom(); return Math.max(camera.clientWidth / (featured.offsetWidth * z), camera.clientHeight / (featured.offsetHeight * z)); } },
        { scale: 1, duration: zoomSpan, ease: "power1.inOut" },
        0,
      );
      tl.fromTo(featured, { "--mosaic-shade": 0 }, { "--mosaic-shade": 0.3, duration: cover ? 0.13 : 0.26 }, cover ? 0.09 : 0.18);
      tl.fromTo(
        lines,
        { backgroundPosition: "100% 0%", filter: blur },
        { backgroundPosition: "0% 0%", filter: "blur(0px)", duration: cover ? 0.16 : 0.32, stagger: cover ? 0.05 : 0.1 },
        cover ? 0.09 : 0.18,
      );
      if (cover) tl.to({}, { duration: 0.5 });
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
      camera.style.removeProperty("max-height");
      camera.style.visibility = "";
      if (root.mosaicRevealCleanup === cleanup) delete root.mosaicRevealCleanup;
    };
    root.mosaicRevealCleanup = cleanup;
    return cleanup;
  });

  return () => cleanups.forEach((c) => c());
}
