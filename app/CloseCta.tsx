function Arrow() {
  return (
    <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12h14" /><path d="m12 5 7 7-7 7" />
    </svg>
  );
}

export function CloseCta({
  id,
  line1,
  line2,
  cta,
  href,
  className,
}: {
  id: string;
  line1: string;
  line2: string;
  cta: string;
  href: string;
  className?: string;
}) {
  return (
    <section className={`close-cta${className ? ` ${className}` : ""}`} aria-labelledby={id}>
      <div className="close-cta-panel">
        <h2 id={id}>
          <span>{line1}</span>
          <span className="close-cta-accent">{line2}</span>
        </h2>
        <span className="close-cta-rule" aria-hidden="true" />
        <a className="close-cta-pill" href={href}>{cta} <Arrow /></a>
      </div>
    </section>
  );
}
