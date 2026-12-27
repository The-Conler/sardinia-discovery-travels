"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export function HeaderDropdownBackdrop({ open }: { open: boolean }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  if (!mounted) return null;
  return createPortal(
    <div className={`header-dropdown-backdrop${open ? " is-open" : ""}`} aria-hidden="true" />,
    document.body,
  );
}
