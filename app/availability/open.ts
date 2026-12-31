export const AVAIL_OPEN = "sdt-avail-open";
export const BASKET_REVIEW_OPEN = "sdt-basket-review-open";
export const PLAN_POPUP_OPEN = "sdt-plan-popup-open";

export type AvailChoice = { id: string; label: string };

export type AvailRate = {
  key: string;
  period: string;
  start?: string;
  end?: string;
  adult: number | null;
  reduced: number | null;
  child: number | null;
  private: number | null;
};

export type AvailabilityOpen = {
  id: string;
  title: string;
  photo?: string;
  price?: string;
  date: string;
  people: number;
  maxGuests: number;
  basketOn: boolean;
  page?: string;
  confirmNote?: string;
  choices?: AvailChoice[];
  choiceId?: string;
  departures?: string[];
  departure?: string;
  rates?: AvailRate[];
  exclusive?: boolean;
  requireDate?: boolean;
};

type PendingPlan = { fromBasket: boolean };

declare global {
  interface Window {
    __sdtAvailOpen?: AvailabilityOpen;
    __sdtBasketReview?: boolean;
    __sdtPlanOpen?: PendingPlan;
  }
}

export function openAvailabilityPopup(detail: AvailabilityOpen) {
  window.__sdtAvailOpen = detail;
  window.dispatchEvent(new CustomEvent(AVAIL_OPEN, { detail }));
}

export function openBasketReviewPopup() {
  window.__sdtBasketReview = true;
  window.dispatchEvent(new Event(BASKET_REVIEW_OPEN));
}

export function openPlanTripPopup(fromBasket = false) {
  window.__sdtPlanOpen = { fromBasket };
  window.dispatchEvent(new CustomEvent(PLAN_POPUP_OPEN, { detail: { fromBasket } }));
}
