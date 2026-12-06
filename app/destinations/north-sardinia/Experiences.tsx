"use client";

import { useEffect, useRef, useState } from "react";
import raw from "../../../data/experiences-data.json";
import { HIcon } from "../../hotels/icons";

type Facts = {
  duration: string | null;
  times: string | null;
  participants: string | null;
  location: string | null;
  period: string | null;
};

type Experience = {
  id: string;
  name: string;
  group_slug: string;
  text: string | null;
  facts: Facts;
  image: string | null;
};

const data = raw as { _meta: { image_base_path: string }; experiences: Experience[] };

const GROUPS: { slug: string; label: string; icon: string }[] = [
  { slug: "boat-tours", label: "Boat tour", icon: "ship" },
  { slug: "food-wine", label: "Food & Wine", icon: "wine" },
  { slug: "culture-city-tours", label: "City tour", icon: "landmark" },
  { slug: "culture-artisan-crafts", label: "Artisan crafts", icon: "utensils" },
  { slug: "culture-historical-sites", label: "Historical sites", icon: "landmark" },
  { slug: "local-events", label: "Local events", icon: "calendar" },
  { slug: "adventure", label: "Adventure", icon: "mountain" },
];

const groupOf = (slug: string) => GROUPS.find((g) => g.slug === slug);

function chips(e: Experience, barLabel: string | null) {
  const f = e.facts;
  const out: { icon: string; label: string }[] = [];
  if (f.times) out.push({ icon: "clock", label: f.times });
  if (f.participants) out.push({ icon: "users", label: f.participants });
  if (f.location) out.push({ icon: "pin", label: f.location });
  if (f.period && barLabel !== "Period") out.push({ icon: "calendar", label: f.period });
  if (f.duration && barLabel !== "Duration") out.push({ icon: "clock", label: f.duration });
  return out;
}

function barFor(e: Experience) {
  const event = e.group_slug === "local-events";
  if (event) return e.facts.period ? { label: "Period", value: e.facts.period } : null;
  return e.facts.duration ? { label: "Duration", value: e.facts.duration } : null;
}

export function Experiences() {
  const [group, setGroup] = useState("");
  const trackRef = useRef<HTMLDivElement>(null);
  const list = data.experiences.filter((e) => !group || e.group_slug === group);

  useEffect(() => {
    if (trackRef.current) trackRef.current.scrollLeft = 0;
  }, [group]);

  const step = (dir: number) => {
    const t = trackRef.current;
    if (!t) return;
    const card = t.querySelector<HTMLElement>(".ht-card");
    const gap = 20;
    t.scrollBy({ left: dir * ((card?.offsetWidth || 340) + gap), behavior: "smooth" });
  };

  return (
    <section className="ns-exp ht-page" id="experiences" aria-labelledby="ns-exp-title">
      <div className="ns-exp-head">
        <h2 id="ns-exp-title">Experiences</h2>
        <div className="ns-exp-tools">
          <div className="ht-filter" role="group" aria-label="Experience type">
            <button type="button" className={`ht-fpill${group === "" ? " is-on" : ""}`} aria-pressed={group === ""} onClick={() => setGroup("")}>
              All
            </button>
            {GROUPS.map((g) => (
              <button key={g.slug} type="button" className={`ht-fpill${group === g.slug ? " is-on" : ""}`} aria-pressed={group === g.slug} onClick={() => setGroup(g.slug)}>
                {g.label}
              </button>
            ))}
          </div>
          <div className="ht-arrows">
            <button type="button" className="ht-arrow" aria-label="Previous experiences" onClick={() => step(-1)}>
              <HIcon name="arrowLeft" size={20} />
            </button>
            <button type="button" className="ht-arrow" aria-label="Next experiences" onClick={() => step(1)}>
              <HIcon name="arrowRight" size={20} />
            </button>
          </div>
        </div>
      </div>
      <div className="ht-track" ref={trackRef} role="list" aria-label="Experiences">
        {list.map((e) => {
          const g = groupOf(e.group_slug);
          const event = e.group_slug === "local-events";
          const tag = event ? "Event" : g?.label ?? "";
          const icon = event ? "calendar" : g?.icon ?? "compass";
          const bar = barFor(e);
          const src = e.image ? `${data._meta.image_base_path}${e.image}` : null;
          const facts = chips(e, bar?.label ?? null);
          return (
            <article key={e.id} className="ht-card or-card ns-exp-card" role="listitem" aria-label={e.name}>
              {src ? (
                <img className="ht-card-img" src={src} alt="" loading="lazy" decoding="async" draggable={false} />
              ) : (
                <p className="ns-exp-soon">Photo coming soon</p>
              )}
              <div className="ht-card-shade" aria-hidden="true" />
              <div className="ht-card-body or-card-body">
                <h3 className="ht-card-title">{e.name}</h3>
                <p className="or-card-type">
                  <HIcon name={icon} size={16} />
                  {tag}
                </p>
                {e.text ? <p className="ht-card-text">{e.text}</p> : null}
                {facts.length > 0 && (
                  <ul className="or-chips" aria-label="Details">
                    {facts.map((f) => (
                      <li key={f.icon + f.label}>
                        <HIcon name={f.icon} size={16} />
                        {f.label}
                      </li>
                    ))}
                  </ul>
                )}
                <div className="or-bar">
                  {bar ? (
                    <p className="or-bar-value">
                      <span>{bar.label}</span>
                      <strong>{bar.value}</strong>
                    </p>
                  ) : (
                    <span />
                  )}
                  <a className="or-ask" href="/contact" aria-label={`Ask about ${e.name}`}>
                    Ask about this
                    <HIcon name="arrowRight" size={16} />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
