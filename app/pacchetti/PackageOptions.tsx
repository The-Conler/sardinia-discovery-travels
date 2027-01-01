"use client";

import type { PackageOption } from "./packages";

export function PackageOptions({
  options,
  lang,
  value,
  onChange,
}: {
  options: PackageOption[];
  lang: "it" | "en";
  value: string;
  onChange: (id: string) => void;
}) {
  return (
    <div className="pkd-options" role="tablist" aria-label={lang === "it" ? "Durata del viaggio" : "Trip length"}>
      {options.map((option) => (
        <button
          key={option.id}
          type="button"
          role="tab"
          aria-selected={value === option.id}
          className={value === option.id ? "is-on" : ""}
          onClick={() => onChange(option.id)}
        >
          {option.name[lang]}
        </button>
      ))}
    </div>
  );
}
