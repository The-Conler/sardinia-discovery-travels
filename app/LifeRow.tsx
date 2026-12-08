import type { ReactNode } from "react";

/** The Blue Zone “A way of life” row. `end` is only for the expandable plus. */
export function LifeRow({
  icon,
  title,
  line,
  end,
}: {
  icon: ReactNode;
  title: string;
  line?: string;
  end?: ReactNode;
}) {
  return (
    <>
      <span className="life-row-tile">{icon}</span>
      <span className="life-row-sep" aria-hidden="true" />
      <span className="life-row-copy">
        <strong>{title}</strong>
        {line ? <span>{line}</span> : null}
      </span>
      {end}
    </>
  );
}
