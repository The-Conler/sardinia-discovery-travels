export const PARTNER_POPUP_OPEN = "sdt-partner-popup-open";

declare global {
  interface Window {
    __sdtPartnerOpen?: boolean;
    SDT_PARTNER_ENDPOINT?: string;
  }
}

export function openPartnerPopup() {
  window.__sdtPartnerOpen = true;
  window.dispatchEvent(new Event(PARTNER_POPUP_OPEN));
}

export function partnerHref(href: string) {
  try {
    const url = new URL(href, window.location.href);
    const path = url.pathname.replace(/\/$/, "") || "/";
    if (path.endsWith("/termini-partner")) return false;
    return path.endsWith("/partner");
  } catch {
    return false;
  }
}
