type ScrollTriggerLike = {
  config?: (vars: { ignoreMobileResize: boolean }) => void;
};

/** Keep iOS address-bar height changes from refreshing pinned sections mid-scroll. */
export function lockMobileScrollTrigger() {
  const trigger = (window as unknown as { ScrollTrigger?: ScrollTriggerLike }).ScrollTrigger;
  trigger?.config?.({ ignoreMobileResize: true });
}

/** Re-measure a pin length only when the viewport width changes. */
export function stablePinSpan(measure: () => number) {
  let width = window.innerWidth;
  let span = measure();
  return () => {
    if (window.innerWidth !== width) {
      width = window.innerWidth;
      span = measure();
    }
    return span;
  };
}

export function isVerticalOnlyResize(previousWidth: number) {
  return window.innerWidth === previousWidth && window.matchMedia("(max-width: 1023px), (pointer: coarse)").matches;
}
