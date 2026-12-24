type Smoother = {
  paused: (value: boolean) => void;
  scrollTop?: (value?: number) => number | void;
};

let lockCount = 0;
let releaseTimer = 0;
let unlockActive: (() => void) | null = null;

function readScroll(smoother: Smoother | undefined) {
  if (typeof smoother?.scrollTop === "function") {
    const top = smoother.scrollTop();
    if (typeof top === "number") return top;
  }
  const wrapper = document.getElementById("smooth-wrapper");
  return wrapper?.scrollTop || window.scrollY;
}

function writeScroll(smoother: Smoother | undefined, top: number) {
  if (typeof smoother?.scrollTop === "function") {
    smoother.scrollTop(top);
    return;
  }
  const wrapper = document.getElementById("smooth-wrapper");
  if (wrapper) wrapper.scrollTop = top;
  window.scrollTo(0, top);
}

function applyLock() {
  const mobile = window.matchMedia("(max-width: 1023px)").matches;
  const smoother = (window as unknown as { ScrollSmoother?: { get?: () => Smoother | undefined } }).ScrollSmoother?.get?.();
  const top = readScroll(smoother);
  smoother?.paused(true);

  if (!mobile) {
    const prevHtmlOverflow = document.documentElement.style.overflow;
    const prevBodyOverflow = document.body.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
    return () => {
      smoother?.paused(false);
      document.documentElement.style.overflow = prevHtmlOverflow;
      document.body.style.overflow = prevBodyOverflow;
    };
  }

  const allowInsideMenu = (event: Event) => {
    const target = event.target as HTMLElement | null;
    return Boolean(target?.closest(".phone-menu-scroll, .phone-menu-strip"));
  };
  const blockPageScroll = (event: Event) => {
    if (allowInsideMenu(event)) return;
    event.preventDefault();
  };

  document.addEventListener("touchmove", blockPageScroll, { passive: false });
  document.addEventListener("wheel", blockPageScroll, { passive: false });

  return () => {
    document.removeEventListener("touchmove", blockPageScroll);
    document.removeEventListener("wheel", blockPageScroll);
    smoother?.paused(false);
    if (Math.abs(readScroll(smoother) - top) > 1) writeScroll(smoother, top);
  };
}

/** Lock page scroll while the menu is open. Mobile avoids overflow toggles that jump iOS Safari. */
export function lockMenuScroll() {
  if (releaseTimer) {
    window.clearTimeout(releaseTimer);
    releaseTimer = 0;
  }
  lockCount += 1;
  if (!unlockActive) unlockActive = applyLock();
}

export function unlockMenuScroll(delayMs = 0) {
  lockCount = Math.max(0, lockCount - 1);
  if (lockCount > 0) return;
  const release = () => {
    releaseTimer = 0;
    if (lockCount > 0) return;
    unlockActive?.();
    unlockActive = null;
  };
  if (delayMs > 0) releaseTimer = window.setTimeout(release, delayMs);
  else release();
}
