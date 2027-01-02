"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { useSiteLang } from "../siteLang";
import { PARTNER_POPUP_OPEN, openPartnerPopup, partnerHref } from "./open";

// Empty until the application receiver exists. Set window.SDT_PARTNER_ENDPOINT
// to a URL and the pop-up POSTs the full JSON payload with an Idempotency-Key.
const SDT_PARTNER_ENDPOINT = "";

const CSS = [
  "assets/vendor/fontawesome/css/all.min.css",
  "css/contact-modal.css",
  "css/consult-redesign.css",
  "css/sdt-partner.css",
  "css/partner-graphics.css",
  "css/partner-parity.css",
  "css/partner-site-shield.css",
];

const CORE_JS = [
  "js/partner-data.js",
  "js/partner-catalog.js",
  "js/comuni-sardegna.js",
  "js/it-money.js",
  "js/partner-parity.js",
  "js/partner-graphics.js",
  "js/partner-flow.js",
];

const HEAVY_JS = [
  "assets/vendor/three/three-bundle.min.js",
  "assets/models/models-b64.js",
];

function assetBase() {
  const prefix = window.location.pathname.startsWith("/sardinia-discovery-travels") ? "/sardinia-discovery-travels" : "";
  return `${prefix}/partner-popup/`;
}

function loadCss(href: string) {
  if (document.querySelector(`link[data-sdt-partner-css="${href}"]`)) return Promise.resolve();
  return new Promise<void>((resolve, reject) => {
    const link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = href;
    link.dataset.sdtPartnerCss = href;
    link.onload = () => resolve();
    link.onerror = () => reject(new Error(href));
    document.head.appendChild(link);
  });
}

function loadScript(src: string) {
  const existing = document.querySelector(`script[data-sdt-partner-js="${src}"]`) as HTMLScriptElement | null;
  if (existing) {
    if (existing.dataset.loaded === "1") return Promise.resolve();
    return new Promise<void>((resolve, reject) => {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error(src)), { once: true });
    });
  }
  return new Promise<void>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = false;
    script.dataset.sdtPartnerJs = src;
    script.onload = () => {
      script.dataset.loaded = "1";
      resolve();
    };
    script.onerror = () => reject(new Error(src));
    document.body.appendChild(script);
  });
}

let assetsReady: Promise<void> | null = null;

function ensureAssets() {
  if (!assetsReady) {
    const base = assetBase();
    assetsReady = (async () => {
      window.SDT_PARTNER_ENDPOINT = window.SDT_PARTNER_ENDPOINT || SDT_PARTNER_ENDPOINT;
      await Promise.all(CSS.map((file) => loadCss(base + file)));
      for (const file of CORE_JS) await loadScript(base + file);
      for (const file of HEAVY_JS) await loadScript(base + file);
    })().catch((error) => {
      assetsReady = null;
      throw error;
    });
  }
  return assetsReady;
}

function closeSiteMenu() {
  const close = document.querySelector<HTMLElement>(".site-menu-close, .phone-menu-close");
  if (close && document.querySelector(".site-menu-overlay.is-open, .site-menu-panel")) close.click();
}

export function PartnerPopupHost() {
  const lang = useSiteLang();
  const it = lang === "it";
  const mounted = useSyncExternalStore(() => () => {}, () => true, () => false);
  const [session, setSession] = useState(0);

  useEffect(() => {
    const onOpen = () => setSession((n) => n + 1);
    window.addEventListener(PARTNER_POPUP_OPEN, onOpen);
    const onPartnerClick = (event: MouseEvent) => {
      if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const link = (event.target as Element | null)?.closest?.("a[href]");
      if (!link) return;
      const href = link.getAttribute("href") || "";
      if (!partnerHref(href)) return;
      event.preventDefault();
      event.stopPropagation();
      event.stopImmediatePropagation();
      closeSiteMenu();
      openPartnerPopup();
    };
    document.addEventListener("click", onPartnerClick, true);
    if (window.__sdtPartnerOpen) queueMicrotask(() => onOpen());
    return () => {
      window.removeEventListener(PARTNER_POPUP_OPEN, onOpen);
      document.removeEventListener("click", onPartnerClick, true);
    };
  }, []);

  useEffect(() => {
    if (!mounted || !session) return;
    let cancelled = false;
    void ensureAssets().then(() => {
      if (cancelled) return;
      const api = (window as unknown as { SDTPartnerPopup?: { mount: (opts: { lang: "it" | "en"; autoOpen: boolean }) => void } }).SDTPartnerPopup;
      api?.mount({ lang: lang === "it" ? "it" : "en", autoOpen: true });
    });
    return () => { cancelled = true; };
  }, [lang, mounted, session]);

  if (!mounted || !session) return null;

  return createPortal(
    <div data-consult-modal>
      <dialog className="wl-modal" data-wl-dialog aria-labelledby="cm-title">
        <div className="wl-shade" data-wl-shade />
        <canvas className="wl-sweep" data-wl-sweep aria-hidden="true" />
        <div className="wl-center" data-wl-center>
          <div className="wl-popup" data-wl-popup tabIndex={-1}>
            <div className="wl-head">
              <div className="wl-arrows">
                <button type="button" className="wl-btn wl-icon" data-wl-back aria-label={it ? "Indietro" : "Back"}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M14.5 6 9 12l5.5 6" /></svg>
                </button>
                <button type="button" className="wl-btn wl-icon" data-wl-forward aria-label={it ? "Avanti" : "Next"}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"><path d="M9.5 6 15 12l-5.5 6" /></svg>
                </button>
              </div>
              <div className="wl-as" data-wl-as hidden>
                <small data-wl-as-label>{it ? "Candidatura di" : "Application from"}</small>
                <b data-wl-as-name />
              </div>
              <div className="wl-head-right">
                <span className="wl-exit-label" aria-hidden="true">{it ? "Esci" : "Exit"}</span>
                <button type="button" className="wl-btn wl-icon wl-close" data-wl-close aria-label={it ? "Chiudi" : "Close"}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round"><path d="m7 7 10 10M17 7 7 17" /></svg>
                </button>
              </div>
            </div>
            <div className="wl-body" data-wl-body />
            <ol className="wl-foot" data-wl-foot aria-label={it ? "Avanzamento" : "Progress"} />
          </div>
        </div>
      </dialog>
    </div>,
    document.body,
  );
}
