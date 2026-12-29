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

export function mosaicRevealScroll(scope: Element | Document = document): () => void {
  const w = window as unknown as { gsap?: GsapLike; ScrollTrigger?: ScrollTriggerLike };
  const gsap = w.gsap;
  const ScrollTrigger = w.ScrollTrigger;
  if (!gsap || !ScrollTrigger) return () => {};
  gsap.registerPlugin(ScrollTrigger);

  const selector = "[data-mosaic-reveal]";
  const roots: MosaicRoot[] = [];
  if (scope instanceof HTMLElement && scope.matches(selector)) roots.push(scope);
  scope.querySelectorAll<HTMLElement>(selector).forEach((root) => roots.push(root));

  const cleanups = roots.map((root) => {
    root.mosaicRevealCleanup?.();
    // iOS cannot keep this scrub smooth: it resizes tiles, blurs the headline,
    // and pins a 400svh scene on every scroll frame. Mobile uses the static collage.
    if (window.matchMedia("(max-width: 767px)").matches) {
      const cleanup = () => {
        if (root.mosaicRevealCleanup === cleanup) delete root.mosaicRevealCleanup;
      };
      root.mosaicRevealCleanup = cleanup;
      return cleanup;
    }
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
