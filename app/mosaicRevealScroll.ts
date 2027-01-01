/* Mosaic Reveal Scroll — vanilla GSAP + ScrollTrigger.
 * gsap / ScrollTrigger are loaded globally from the CDN in app/layout.tsx,
 * so this reads them from window instead of importing a second copy. */

type MosaicRoot = HTMLElement & { mosaicRevealCleanup?: () => void };

type GsapLike = {
  registerPlugin: (plugin: unknown) => void;
  context: (fn: () => void, scope: Element) => { revert: () => void };
  timeline: (vars: unknown) => {
    fromTo: (target: unknown, from: unknown, to: unknown, position?: number) => unknown;
  };
};

type ScrollTriggerLike = {
  refresh: () => void;
};

function releaseStickyAncestors(root: HTMLElement) {
  const smoother = (window as unknown as {
    ScrollSmoother?: { get?: () => { kill: () => void } | undefined };
  }).ScrollSmoother?.get?.();
  smoother?.kill();

  const wrapper = document.getElementById("smooth-wrapper");
  const content = document.getElementById("smooth-content");
  if (wrapper) {
    wrapper.style.overflow = "visible";
    wrapper.style.transform = "none";
  }
  if (content) {
    content.style.transform = "none";
    content.style.willChange = "auto";
  }

  let node: HTMLElement | null = root.parentElement;
  while (node && node !== document.body) {
    const style = getComputedStyle(node);
    if (style.transform !== "none") node.style.transform = "none";
    if (style.overflow === "hidden" || style.overflowX === "hidden" || style.overflowY === "hidden") {
      node.style.overflow = "visible";
    }
    node = node.parentElement;
  }
}

function bindMobileMosaic(root: MosaicRoot): () => void {
  const camera = root.querySelector<HTMLElement>(".camera");
  const collage = root.querySelector<HTMLElement>("[data-collage]");
  const featured = root.querySelector<HTMLElement>("[data-featured]");
  const headline = root.querySelector<HTMLElement>("[data-mosaic-headline]");
  if (!camera || !collage || !featured) return () => {};

  releaseStickyAncestors(root);
  root.classList.add("is-live");

  let start = 0;
  let travel = 1;
  let fromScale = 1;
  let frame = 0;

  const measure = () => {
    const view = camera.offsetHeight || window.innerHeight;
    start = root.getBoundingClientRect().top + window.scrollY;
    travel = Math.max(1, root.offsetHeight - view);
    const featuredW = featured.offsetWidth || 1;
    const featuredH = featured.offsetHeight || 1;
    fromScale = Math.max(camera.clientWidth / featuredW, view / featuredH);
  };

  const paint = () => {
    frame = 0;
    const progress = Math.min(1, Math.max(0, (window.scrollY - start) / travel));
    const scale = fromScale + (1 - fromScale) * progress;
    collage.style.transform = `translate3d(0, 50%, 0) scale(${scale})`;
    featured.style.setProperty("--mosaic-shade", String(0.28 * progress));
    if (headline) {
      const inView = window.scrollY + (camera.offsetHeight || window.innerHeight) > start;
      headline.style.opacity = inView ? "1" : "0";
    }
  };

  const onScroll = () => {
    if (!frame) frame = window.requestAnimationFrame(paint);
  };
  const onResize = () => {
    measure();
    onScroll();
  };

  measure();
  paint();
  window.addEventListener("scroll", onScroll, { passive: true });
  window.addEventListener("resize", onResize);
  window.addEventListener("load", onResize);
  const observer = new ResizeObserver(onResize);
  observer.observe(document.body);
  return () => {
    observer.disconnect();
    window.removeEventListener("scroll", onScroll);
    window.removeEventListener("resize", onResize);
    window.removeEventListener("load", onResize);
    if (frame) window.cancelAnimationFrame(frame);
    root.classList.remove("is-live");
    collage.style.transform = "";
    featured.style.removeProperty("--mosaic-shade");
    if (headline) headline.style.opacity = "";
  };
}

export function mosaicRevealScroll(scope: Element | Document = document): () => void {
  const w = window as unknown as { gsap?: GsapLike; ScrollTrigger?: ScrollTriggerLike };
  const gsap = w.gsap;
  const ScrollTrigger = w.ScrollTrigger;
  const phone = window.matchMedia("(max-width: 767px)").matches;
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (phone) {
    const selector = "[data-mosaic-reveal]";
    const roots: MosaicRoot[] = [];
    if (scope instanceof HTMLElement && scope.matches(selector)) roots.push(scope);
    scope.querySelectorAll<HTMLElement>(selector).forEach((root) => roots.push(root));
    const cleanups = roots.map((root) => {
      root.mosaicRevealCleanup?.();
      if (reduce) {
        const cleanup = () => {
          if (root.mosaicRevealCleanup === cleanup) delete root.mosaicRevealCleanup;
        };
        root.mosaicRevealCleanup = cleanup;
        return cleanup;
      }
      const stop = bindMobileMosaic(root);
      const cleanup = () => {
        stop();
        if (root.mosaicRevealCleanup === cleanup) delete root.mosaicRevealCleanup;
      };
      root.mosaicRevealCleanup = cleanup;
      return cleanup;
    });
    return () => cleanups.forEach((cleanup) => cleanup());
  }
  if (!gsap || !ScrollTrigger) return () => {};
  gsap.registerPlugin(ScrollTrigger);

  const selector = "[data-mosaic-reveal]";
  const roots: MosaicRoot[] = [];
  if (scope instanceof HTMLElement && scope.matches(selector)) roots.push(scope);
  scope.querySelectorAll<HTMLElement>(selector).forEach((root) => roots.push(root));

  const cleanups = roots.map((root) => {
    root.mosaicRevealCleanup?.();
    releaseStickyAncestors(root);
    const camera = root.querySelector<HTMLElement>(".camera");
    const collage = root.querySelector<HTMLElement>("[data-collage]");
    const featured = root.querySelector<HTMLElement>("[data-featured]");
    const headline = root.querySelector<HTMLElement>("[data-mosaic-headline]");
    const lines = headline ? [...headline.querySelectorAll<HTMLElement>(".line")] : [];
    if (!camera || !collage || !featured || !lines.length) {
      throw new Error("Mosaic Reveal Scroll requires a camera, collage, featured tile, and headline lines.");
    }

    const context = gsap.context(() => {
      const timeline = gsap.timeline({
        scrollTrigger: {
          trigger: root,
          start: "top top",
          end: () => `+=${root.clientHeight - camera.clientHeight}`,
          scrub: true,
          invalidateOnRefresh: true,
        },
      });
      timeline.fromTo(
        collage,
        { "--mosaic-scale": 1 },
        { "--mosaic-scale": 0.5, duration: 0.752, ease: "none" },
        0,
      );
      timeline.fromTo(
        lines,
        {
          backgroundPosition: "100% 0%",
          filter: () => `blur(${getComputedStyle(root).getPropertyValue("--mosaic-sweep-blur").trim()})`,
        },
        {
          backgroundPosition: "0% 0%",
          filter: "blur(0px)",
          duration: 0.32,
          stagger: 0.1,
          ease: "none",
        },
        0.18,
      );
      timeline.fromTo(
        featured,
        { "--mosaic-shade": 0 },
        { "--mosaic-shade": 0.3, duration: 0.26, ease: "none" },
        0.18,
      );
    }, root);

    const cleanup = () => {
      context.revert();
      if (root.mosaicRevealCleanup === cleanup) delete root.mosaicRevealCleanup;
    };
    root.mosaicRevealCleanup = cleanup;
    return cleanup;
  });

  return () => cleanups.forEach((cleanup) => cleanup());
}
