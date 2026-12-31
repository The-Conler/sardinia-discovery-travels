"use client";

import { useEffect, useState, type ReactNode } from "react";
import { ExperienceDetailView } from "./ExperienceDetailView";
import { HeroFadeDetailView } from "./HeroFadeDetailView";
import type { DetailModel } from "./model";

/** Same split as the boat tour detail: the gallery layout on wider screens, the existing phone layout below 768px. */
export function BoatStyleDetail({
  model,
  booking,
  basketOn = false,
  onBasket,
  onCheck,
}: {
  model: DetailModel;
  booking: ReactNode;
  basketOn?: boolean;
  onBasket?: () => void;
  onCheck?: () => void;
}) {
  const [phone, setPhone] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(max-width: 767px)");
    const sync = () => setPhone(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);
  if (phone) {
    return <HeroFadeDetailView model={model} booking={booking} basketOn={basketOn} onBasket={onBasket} onCheck={onCheck} />;
  }
  return <ExperienceDetailView model={model} booking={booking} onCheck={onCheck} />;
}
