"use client";

import { useEffect, useState } from "react";
import { useSiteLang } from "./siteLang";

function scrollY() {
  const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTop?: () => number } | undefined } }).ScrollSmoother?.get?.();
  if (typeof smoother?.scrollTop === "function") return smoother.scrollTop();
  return window.scrollY;
}

function scrollToTop() {
  window.scrollTo({ top: 0, behavior: "smooth" });
  const smoother = (window as unknown as { ScrollSmoother?: { get?: () => { scrollTo?: (value: number, smooth?: boolean) => void } | undefined } }).ScrollSmoother?.get?.();
  smoother?.scrollTo?.(0, true);
}

export function BackToTop() {
  const it = useSiteLang() === "it";
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const update = () => setVisible(scrollY() > 450);
    update();
    window.addEventListener("scroll", update, { passive: true });
    const smootherHost = window as unknown as { ScrollTrigger?: { addEventListener?: (type: string, fn: () => void) => void; removeEventListener?: (type: string, fn: () => void) => void } };
    const attach = () => smootherHost.ScrollTrigger?.addEventListener?.("scroll", update);
    attach();
    const boot = window.setInterval(attach, 200);
    const stop = window.setTimeout(() => window.clearInterval(boot), 4000);
    return () => {
      window.removeEventListener("scroll", update);
      smootherHost.ScrollTrigger?.removeEventListener?.("scroll", update);
      window.clearInterval(boot);
      window.clearTimeout(stop);
    };
  }, []);

  return (
    <button
      type="button"
      className={`sdt-top${visible ? " is-on" : ""}`}
      aria-label={it ? "Torna su" : "Back to top"}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      onClick={scrollToTop}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M12 19V5" />
        <path d="m6 11 6-6 6 6" />
      </svg>
    </button>
  );
}
