import type { StyledCard } from "../styled-experiences/data";
import { publicText } from "./copy";
import type { DetailModel } from "./model";

function t(copy: { en: string; it: string }, it: boolean) {
  return publicText(it ? copy.it : copy.en);
}

function blockLines(card: StyledCard, it: boolean, match: RegExp) {
  return card.blocks
    .filter((block) => match.test(block.title.en))
    .flatMap((block) => block.lines.map((line) => t(line, it)))
    .filter(Boolean);
}

export function styledGroup(card: StyledCard, it: boolean) {
  if (card.group === "escursioni") return { href: "/escursioni", label: "Escursioni" };
  if (card.group === "kayak") return { href: "/kayak", label: "Kayak" };
  if (card.group === "shepherd-experiences") return { href: "/shepherd-experiences", label: it ? "Esperienze del pastore" : "Shepherd experiences" };
  if (card.group === "workshop") return { href: "/workshop", label: it ? "Laboratorio" : "Workshop" };
  if (card.group === "food-and-wine") return { href: "/food-and-wine", label: it ? "Cibo e vino" : "Food & Wine" };
  return { href: "/cooking-class", label: it ? "Corso di cucina" : "Cooking class" };
}

function stepFrom(line: string) {
  const cut = line.split(/(?<=[.!?])\s+/)[0] || line;
  const title = cut.length > 90 ? `${cut.slice(0, 87).trim()}…` : cut;
  return { title, text: line === title ? undefined : line };
}

export function styledModel(card: StyledCard, it: boolean, saved: boolean, onSave: () => void, onShare: () => void, shareLabel: string): DetailModel {
  const group = styledGroup(card, it);
  const title = t(card.title, it);
  const fullLead = t(card.text, it);
  const lead = fullLead.split(/(?<=[.!?])\s+/).slice(0, 2).join(" ") || fullLead;
  const route = card.blocks.find((block) => /route|trip|experience|visit|programme|workshop|ride|walk|destination|itinerary|percorso/i.test(block.title.en));
  const food = card.blocks.filter((block) => /lunch|menu|tasting|food|basket|pranzo|degust/i.test(block.title.en));
  const departureLines = blockLines(card, it, /departure|partenza|where|dove|meeting/i);
  const departure = departureLines[0] || (card.place ? t(card.place, it) : "");
  const returning = card.when ? t(card.when, it) : "";
  const included = blockLines(card, it, /included|incluso/i).filter((line) => !/not included|non inclus/i.test(line));
  const excluded = blockLines(card, it, /not included|non inclus/i);
  const bring = blockLines(card, it, /bring|portare/i);
  const know = card.blocks
    .filter((block) => /good to know|da sapere|note|booking|private|important/i.test(block.title.en))
    .flatMap((block) => block.lines.map((line) => t(line, it)));
  const statedIncluded = included.length ? included : know.filter((line) => /\bincluded\b|\binclus[oaie]\b/i.test(line) && !/not included|non inclus|if not included|se non inclus/i.test(line));
  const about = [
    card.duration ? { label: it ? "Durata" : "Duration", value: t(card.duration, it) } : null,
    card.people ? { label: it ? "Gruppo" : "Group size", value: t(card.people, it) } : null,
    card.place ? { label: it ? "Luogo" : "Location", value: t(card.place, it) } : null,
    card.when ? { label: it ? "Quando" : "When", value: t(card.when, it) } : null,
    { label: it ? "Tipo" : "Experience", value: t(card.badge, it) },
  ].filter((item): item is { label: string; value: string } => !!item?.value);
  const routeLines = (route?.lines || []).map((line) => t(line, it)).filter(Boolean);
  const highlights = routeLines.length ? routeLines.slice(0, 5) : lead.split(/(?<=[.!?])\s+/).filter(Boolean).slice(0, 4);
  const photos = (card.gallery?.length ? card.gallery : [card.image]).map((src) => ({ src, alt: title }));
  const tastingLine = [lead, ...know].find((line) => /tasting|degust|lunch|pranzo|aperitif|aperitivo/i.test(line));
  return {
    it,
    backHref: group.href,
    backLabel: group.label,
    crumbs: [{ href: "/", label: "Home" }, { href: group.href, label: group.label }, { label: title }],
    badges: [t(card.badge, it)],
    title,
    lead,
    meta: about.slice(0, 4),
    photos,
    about: about.slice(0, 6),
    highlights,
    overview: [fullLead],
    specs: about.slice(0, 4),
    included: statedIncluded,
    excluded,
    steps: routeLines.map(stepFrom),
    extras: food.length
      ? food.map((block) => ({ title: t(block.title, it), lines: block.lines.map((line) => t(line, it)) }))
      : tastingLine ? [{ title: it ? "Degustazione" : "Tasting", eyebrow: it ? "Cibo e vino" : "Food and tasting", lines: [tastingLine] }] : [],
    departure: departure || undefined,
    returning: returning || undefined,
    bring,
    know,
    saved,
    onSave,
    onShare,
    shareLabel,
  };
}
