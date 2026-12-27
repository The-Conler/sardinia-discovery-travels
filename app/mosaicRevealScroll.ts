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

/** Layout offset of `el` inside `ancestor`, ignoring transforms. */
function layoutOffset(el: HTMLElement, ancestor: HTMLElement) {
  let left = 0;
  let top = 0;
  let node: HTMLElement | null = el;
  while (node && node !== ancestor) {
    left += node.offsetLeft;
    top += node.offsetTop;
    node = node.offsetParent as HTMLElement | null;
  }
  return { left, top };
}

/** Start scale that lets the featured photo cover the camera.
 *  On a phone the collage sits in the padded area under the header, so its
 *  centre is below the camera centre. Matching the camera height alone leaves
 *  a strip of the other photos and the dark gap above the main photo. */
function mosaicStartScale(
  camera: HTMLElement,
  featured: HTMLElement,
  phone: boolean,
) {
  const z = siteZoom();
  const featW = featured.offsetWidth * z;
  const featH = featured.offsetHeight * z;
  if (!phone || featW <= 0 || featH <= 0) {
    return Math.max(camera.clientWidth / featW, camera.clientHeight / featH);
  }
  const pos = layoutOffset(featured, camera);
  const cx = pos.left + featured.offsetWidth / 2;
  const cy = pos.top + featured.offsetHeight / 2;
  const camW = camera.clientWidth;
  const camH = camera.clientHeight;
  // Two pixels of bleed so subpixel rounding cannot reopen the strip.
  const coverW = 2 * Math.max(cx, camW - cx) + 2;
  const coverH = 2 * Math.max(cy, camH - cy) + 2;
  return Math.max(coverW / featW, coverH / featH);
}

/** Phone stage height stays locked while the iOS toolbar opens or closes. */
function lockPhoneStageHeight() {
  let width = window.innerWidth;
  let height = liveViewHeight();
  return {
    read() {
      if (window.innerWidth !== width) {
        width = window.innerWidth;
        height = liveViewHeight();
      }
      return height;
    },
    relock() {
      width = window.innerWidth;
      height = liveViewHeight();
      return height;
    },
  };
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

    const phoneMq = window.matchMedia("(max-width: 767px)");
    const stage = lockPhoneStageHeight();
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
      // Lock one visible height for the camera, the pin travel, and the
      // section. iOS toolbars change the live viewport after first paint;
      // chasing that height mid-scroll clips tiles and leaves a dark gap.
      const viewH = stage.read();
      camera.style.setProperty("height", `${viewH}px`, "important");
      camera.style.setProperty("max-height", `${viewH}px`, "important");
      // One extra viewport is the zoom travel. The next section follows
      // immediately after the pin, with no blank runway.
      root.style.height = `${viewH * 2}px`;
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
          // Phone pin travel is the live camera height. Measuring the camera
          // after a toolbar resize can still see GSAP's previous max-height.
          // The homepage hold adds a second viewport so the banner can cover
          // the finished collage instead of letting it scroll away.
          end: () => {
            if (phoneMq.matches) return `+=${stage.read()}`;
            return `+=${Math.max(0, root.getBoundingClientRect().height - camera.getBoundingClientRect().height)}`;
          },
          scrub: 0.6,
          invalidateOnRefresh: true,
          pin: camera,
          pinSpacing: false,
          // Anticipating the pin jumps the collage on a phone.
          anticipatePin: phone ? 0 : 1,
          onRefresh: () => syncMobileStage(),
          onEnterBack: () => {
            camera.style.visibility = "";
          },
        },
      });
      // GPU-only shrink: the collage is laid out at its final size and starts
      // scaled up around the centre so the featured photo fills the camera.
      const collage = root.querySelector<HTMLElement>("[data-collage]");
      tl.fromTo(
        collage,
        // The camera is kept unzoomed and the collage inside it is zoomed (see SITE ZOOM in globals.css).
        { scale: () => mosaicStartScale(camera, featured, phoneMq.matches) },
        { scale: 1, duration: 1, ease: "power1.inOut" },
        0,
      );
      tl.fromTo(featured, { "--mosaic-shade": 0 }, { "--mosaic-shade": 0.3, duration: 0.26 }, 0.18);
      // Phone titles stay solid white. The colour sweep and blur cropped or
      // smeared the glyphs on iOS Safari while the collage was zooming.
      if (!phone) {
        tl.fromTo(
          lines,
          { backgroundPosition: "100% 0%", filter: blur },
          { backgroundPosition: "0% 0%", filter: "blur(0px)", duration: 0.32, stagger: 0.1 },
          0.18,
        );
      }
    }, root);

    let refreshTimer: ReturnType<typeof setTimeout> | undefined;
    let lastWidth = window.innerWidth;
    const onViewportChange = () => {
      if (!phoneMq.matches) return;
      // Toolbar show/hide changes height only. Relocking then would resize
      // the pinned camera and jump the zoom.
      if (window.innerWidth === lastWidth) return;
      lastWidth = window.innerWidth;
      stage.relock();
      syncMobileStage();
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        ScrollTrigger.refresh();
        syncMobileStage();
      }, 80);
    };
    const onOrientation = () => {
      if (!phoneMq.matches) return;
      lastWidth = window.innerWidth;
      stage.relock();
      syncMobileStage();
      clearTimeout(refreshTimer);
      refreshTimer = setTimeout(() => {
        ScrollTrigger.refresh();
        syncMobileStage();
      }, 80);
    };
    window.visualViewport?.addEventListener("resize", onViewportChange);
    window.addEventListener("resize", onViewportChange);
    window.addEventListener("orientationchange", onOrientation);

    const cleanup = () => {
      clearTimeout(refreshTimer);
      window.visualViewport?.removeEventListener("resize", onViewportChange);
      window.removeEventListener("resize", onViewportChange);
      window.removeEventListener("orientationchange", onOrientation);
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
