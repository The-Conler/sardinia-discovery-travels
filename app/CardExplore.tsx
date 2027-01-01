import { UiArrow } from "./UiGlyph";
import type { AnchorHTMLAttributes, ButtonHTMLAttributes, ReactNode } from "react";

function ExploreChrome({ children }: { children: ReactNode }) {
  return (
    <>
      <span className="inner">{children}</span>
      <span className="circle" aria-hidden="true"><span><UiArrow /></span></span>
    </>
  );
}

export function CardExploreLink({
  className = "",
  children,
  ...props
}: AnchorHTMLAttributes<HTMLAnchorElement> & { children: ReactNode }) {
  return (
    <a className={`xp-card-explore${className ? ` ${className}` : ""}`} {...props}>
      <ExploreChrome>{children}</ExploreChrome>
    </a>
  );
}

export function CardExploreButton({
  className = "",
  children,
  ...props
}: ButtonHTMLAttributes<HTMLButtonElement> & { children: ReactNode }) {
  return (
    <button type="button" className={`xp-card-explore${className ? ` ${className}` : ""}`} {...props}>
      <ExploreChrome>{children}</ExploreChrome>
    </button>
  );
}
