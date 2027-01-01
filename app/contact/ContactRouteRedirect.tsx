"use client";

import { useEffect } from "react";

export function ContactRouteRedirect({ italian }: { italian?: boolean }) {
  useEffect(() => {
    const incoming = new URLSearchParams(window.location.search);
    const next = new URLSearchParams(incoming);
    next.set("contact", "1");
    const lang = incoming.get("lang");
    if (italian || lang === "it") next.set("lang", "it");
    else if (!lang) next.set("lang", "en");
    const base = window.location.pathname.startsWith("/sardinia-discovery-travels") ? "/sardinia-discovery-travels" : "";
    window.location.replace(`${base}/?${next.toString()}`);
  }, [italian]);
  return null;
}
