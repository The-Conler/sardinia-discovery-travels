export function maxGuestsFrom(text: string | undefined, fallback = 12) {
  const nums = (text || "").match(/\d+/g)?.map(Number).filter((n) => Number.isFinite(n) && n > 0) || [];
  if (!nums.length) return fallback;
  return Math.min(30, Math.max(...nums));
}
