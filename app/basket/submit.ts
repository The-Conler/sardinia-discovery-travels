import { emptyData } from "../contact/contactData";
import { submitContactRequest } from "../contact/submit";
import { extraFieldsFor } from "./fields";
import type { SiteLang } from "../siteLang";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export type RequestLine = {
  id: string;
  title: string;
  page: string;
  date: string;
  period: string;
  people: number;
  answers: { id: string; label: string; value: string }[];
};

export type ExperienceRequest = {
  name: string;
  email: string;
  phone: string;
  country: string;
  channel: "" | "email" | "phone" | "whatsapp";
  notes: string;
  privacy: boolean;
  lang: SiteLang;
  lines: RequestLine[];
};

export function validateExperienceRequest(input: ExperienceRequest): string {
  if (!input.lines.length) return "basket";
  for (const line of input.lines) {
    if (!line.title) return "gone";
    if (!line.date && !line.period) return "date";
    if (!Number.isFinite(line.people) || line.people < 1) return "people";
    for (const field of extraFieldsFor(line.id)) {
      const answer = line.answers.find((item) => item.id === field.id);
      if (!answer?.value.trim()) return "extra";
    }
  }
  if (!input.name.trim()) return "name";
  if (!EMAIL.test(input.email.trim())) return "email";
  if (!input.channel) return "channel";
  if ((input.channel === "phone" || input.channel === "whatsapp") && input.phone.replace(/\D/g, "").length < 6) return "phone";
  if (!input.privacy) return "privacy";
  return "";
}

function requestText(input: ExperienceRequest) {
  const when = new Date().toISOString();
  const configured = Boolean(process.env.SDT_EXPERIENCE_REQUEST_EMAIL);
  const channel = input.channel === "whatsapp" ? "WhatsApp" : input.channel === "phone" ? "Phone" : "Email";
  const lines = [
    `New experience request — ${input.name.trim()} — ${input.lines.length}`,
    "",
    "CUSTOMER DETAILS",
    `Full name: ${input.name.trim()}`,
    `Email: ${input.email.trim()}`,
    `Phone / WhatsApp: ${input.phone.trim()}`,
    `Country: ${input.country.trim()}`,
    `Preferred contact method: ${channel}`,
    "",
    "SELECTED EXPERIENCES",
  ];
  input.lines.forEach((line, index) => {
    lines.push(`${index + 1}. ${line.title}`);
    lines.push(`Experience ID: ${line.id}`);
    if (line.page) lines.push(`Page: ${line.page}`);
    if (line.date) lines.push(`Preferred date: ${line.date}`);
    if (line.period) lines.push(`Approximate period: ${line.period}`);
    lines.push(`Number of people: ${line.people}`);
    for (const answer of line.answers) lines.push(`${answer.label}: ${answer.value}`);
    lines.push("");
  });
  lines.push("ADDITIONAL INFORMATION");
  lines.push(`Notes: ${input.notes.trim()}`);
  lines.push("Privacy consent: Yes");
  lines.push(`Submission date: ${when}`);
  lines.push(`Website language: ${input.lang}`);
  lines.push(configured
    ? "Recipient: configured in SDT_EXPERIENCE_REQUEST_EMAIL."
    : "Recipient: not configured. Set SDT_EXPERIENCE_REQUEST_EMAIL before this request can be delivered.");
  lines.push("Delivery: same hook as Plan your trip. Email is not sent until that hook is connected.");
  return lines.join("\n");
}

/** Same delivery hook as the planner. The recipient address is never hardcoded. */
export async function submitExperienceRequest(input: ExperienceRequest): Promise<{ ok: true } | { ok: false; error: string }> {
  const error = validateExperienceRequest(input);
  if (error) return { ok: false, error };
  const [firstName, ...rest] = input.name.trim().split(/\s+/);
  try {
    await submitContactRequest({
      ...emptyData,
      mode: "guided",
      firstName: firstName || "",
      lastName: rest.join(" "),
      email: input.email.trim(),
      phone: input.phone.trim(),
      country: input.country.trim(),
      replyVia: input.channel === "whatsapp" ? "whatsapp" : input.channel === "email" ? "email" : "",
      message: requestText(input),
      adults: 0,
    }, requestText(input));
    return { ok: true };
  } catch {
    return { ok: false, error: "fail" };
  }
}
