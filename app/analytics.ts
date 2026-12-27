type DataLayerWindow = Window & { dataLayer?: Record<string, unknown>[] };

function push(event: string, payload: Record<string, unknown> = {}) {
  if (typeof window === "undefined") return;
  const host = window as DataLayerWindow;
  host.dataLayer = host.dataLayer || [];
  host.dataLayer.push({ event, ...payload });
}

export function trackWhatsAppClick() {
  push("whatsapp_click");
}

export function trackPhoneClick() {
  push("phone_click");
}

export function trackEmailClick() {
  push("email_click");
}

export function trackBeginTripPlan(source = "site") {
  push("begin_trip_plan", { source });
}

export function trackViewExperience(name: string, path: string) {
  push("view_experience", { name, path });
}

export function trackViewPackage(name: string, path: string) {
  push("view_package", { name, path });
}

export function trackGenerateLead(source = "contact") {
  push("generate_lead", { source });
}
