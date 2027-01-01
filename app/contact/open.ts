export const CONTACT_POPUP_OPEN = "sdt-contact-popup-open";

declare global {
  interface Window {
    __sdtContactOpen?: boolean;
    __sdtContactQuery?: string;
  }
}

export function openContactPopup(query = "") {
  window.__sdtContactOpen = true;
  window.__sdtContactQuery = query;
  window.dispatchEvent(new Event(CONTACT_POPUP_OPEN));
}

export function contactHref(href: string) {
  try {
    const url = new URL(href, window.location.href);
    const path = url.pathname.replace(/\/$/, "") || "/";
    return path.endsWith("/contact") || path.endsWith("/contatti");
  } catch {
    return false;
  }
}
