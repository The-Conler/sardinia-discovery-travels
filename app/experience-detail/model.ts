export type DetailPhoto = { src: string; alt: string; srcSet?: string };

export type DetailFact = { label: string; value: string };

export type DetailStep = { time?: string; title: string; text?: string; image?: string };

export type DetailModel = {
  it: boolean;
  backHref: string;
  backLabel: string;
  crumbs: { href?: string; label: string }[];
  badges: string[];
  title: string;
  lead: string;
  meta: DetailFact[];
  photos: DetailPhoto[];
  about: DetailFact[];
  highlights: string[];
  overview: string[];
  specs: DetailFact[];
  included: string[];
  excluded: string[];
  steps: DetailStep[];
  stepNote?: string;
  extras: { title: string; eyebrow?: string; lines: string[] }[];
  departure?: string;
  returning?: string;
  bring: string[];
  know: string[];
  overviewTitle?: string;
  cancelBoat?: boolean;
  priceLine?: string;
  saved: boolean;
  onSave: () => void;
  onShare: () => void;
  shareLabel: string;
};
