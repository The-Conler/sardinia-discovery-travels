const CLOCK = String.raw`\d{1,2}[:.]\d{2}(?:\s*[AaPp]\.?[Mm]\.?)?`;

function cleanClock(value: string) {
  return value.replace(/\./g, (dot, index, source) => (source[index - 1] === "." || /\d\.\d/.test(source) ? ":" : "")).replace(/\s+/g, " ").replace(/\s*([AaPp])\.?[Mm]\.?/i, (_, ap: string) => ` ${ap.toUpperCase()}M`).trim();
}

function tidy(value: string) {
  return value
    .replace(/\b(scheduled|previsto|prevista|expected|approximately|around|intorno|circa|for)\b/gi, " ")
    .replace(/\s{2,}/g, " ")
    .replace(/^[\s,;:–—-]+|[\s,;:–—-]+$/g, "")
    .replace(/\s+\./g, ".")
    .trim();
}

export function splitItineraryStop(text: string, index: number, lang: "en" | "it") {
  const raw = text.replace(/\s+/g, " ").trim();
  const range = raw.match(new RegExp(`(?:between|tra le|dalle)\\s+(${CLOCK})\\s*(?:and|e)\\s+(?:le\\s+)?(${CLOCK})`, "i"))
    || raw.match(new RegExp(`(${CLOCK})\\s*[–-]\\s*(${CLOCK})`, "i"));
  if (range) {
    const when = `${cleanClock(range[1])} – ${cleanClock(range[2])}`;
    const rest = tidy(raw.replace(range[0], " "));
    return { when, text: rest || raw };
  }
  const marked = raw.match(new RegExp(`(?:\\bat\\b|\\balle(?:\\s+ore)?\\b|\\bore\\b|\\baround\\b|\\bintorno alle\\b|\\bcirca(?:\\s+alle)?\\b)\\s+(${CLOCK})`, "i"));
  const leading = raw.match(new RegExp(`^(${CLOCK})\\b(?:\\s*[–—-]\\s*|\\s+)`));
  const trailing = raw.match(new RegExp(`\\b(${CLOCK})\\s*$`, "i"));
  const hit = marked || leading || trailing;
  if (hit) {
    const when = cleanClock(hit[1]);
    const rest = tidy(raw.replace(hit[0], " "));
    return { when, text: rest || raw };
  }
  return { when: lang === "it" ? `Tappa ${index + 1}` : `Stop ${index + 1}`, text: raw };
}
