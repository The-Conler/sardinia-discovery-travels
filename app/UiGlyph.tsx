import type { SVGProps } from "react";

type GlyphProps = SVGProps<SVGSVGElement>;

function Glyph({ children, className, ...props }: GlyphProps) {
  return (
    <svg
      className={className ? `ui-glyph ${className}` : "ui-glyph"}
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      {children}
    </svg>
  );
}

export function UiArrow(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </Glyph>
  );
}

export function UiArrowDown(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M12 5v14" />
      <path d="m6 13 6 6 6-6" />
    </Glyph>
  );
}

export function UiArrowLeft(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M19 12H5" />
      <path d="m11 6-6 6 6 6" />
    </Glyph>
  );
}

export function UiArrowUpRight(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M7 17 17 7" />
      <path d="M8 7h9v9" />
    </Glyph>
  );
}

export function UiChevronLeft(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="m15 6-6 6 6 6" />
    </Glyph>
  );
}

export function UiChevronRight(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="m9 6 6 6-6 6" />
    </Glyph>
  );
}

export function UiCheck(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="m5 12 5 5L20 7" />
    </Glyph>
  );
}

export function UiCross(props: GlyphProps) {
  return (
    <Glyph {...props}>
      <path d="M6 6 18 18" />
      <path d="M18 6 6 18" />
    </Glyph>
  );
}

export function UiStar({ filled = true, ...props }: GlyphProps & { filled?: boolean }) {
  return (
    <svg
      className={props.className ? `ui-glyph ${props.className}` : "ui-glyph"}
      viewBox="0 0 24 24"
      width="1em"
      height="1em"
      fill={filled ? "currentColor" : "none"}
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
      {...props}
    >
      <path d="m12 3.4 2.5 5.1 5.6.8-4 3.9.9 5.6L12 16.2 7 18.8l.9-5.6-4-3.9 5.6-.8L12 3.4Z" />
    </svg>
  );
}
