"use client";

export function maxGuestsFrom(text: string | undefined, fallback = 12) {
  const nums = (text || "").match(/\d+/g)?.map(Number).filter((n) => Number.isFinite(n) && n > 0) || [];
  if (!nums.length) return fallback;
  return Math.min(30, Math.max(...nums));
}

export function GuestSelect({
  it,
  value,
  max,
  onChange,
}: {
  it: boolean;
  value: number;
  max: number;
  onChange: (next: number) => void;
}) {
  const cap = Math.max(1, max);
  const current = Math.min(Math.max(1, value || 1), cap);
  return (
    <label>
      {it ? "Persone" : "Guests"}
      <select value={current} onChange={(event) => onChange(Number(event.target.value))}>
        {Array.from({ length: cap }, (_, index) => index + 1).map((count) => (
          <option key={count} value={count}>{count}</option>
        ))}
      </select>
    </label>
  );
}
