"use client";

export { maxGuestsFrom } from "./guestCap";

export function GuestSelect({
  it,
  value,
  max,
  onChange,
  className,
}: {
  it: boolean;
  value: number;
  max: number;
  onChange: (next: number) => void;
  className?: string;
}) {
  const cap = Math.max(1, max);
  const current = Math.min(Math.max(1, value || 1), cap);
  return (
    <label className={className}>
      {it ? "Persone" : "Guests"}
      <select value={current} onChange={(event) => onChange(Number(event.target.value))}>
        {Array.from({ length: cap }, (_, index) => index + 1).map((count) => (
          <option key={count} value={count}>{count}</option>
        ))}
      </select>
    </label>
  );
}
