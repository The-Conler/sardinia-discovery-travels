import type { ReactNode } from "react";

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {children}
    </svg>
  );
}

export function OpeningIcon({ id }: { id: string }) {
  switch (id) {
    case "Catamaran":
      return (
        <Icon>
          <path d="M3.5 15.2h7.2l1.2 3.1H4.8L3.5 15.2Z" />
          <path d="M13.3 15.2h7.2L19.2 18.3h-7.1L13.3 15.2Z" />
          <path d="M7.2 15.2V6.2" />
          <path d="M16.8 15.2V6.2" />
          <path d="M7.2 6.2h9.6" />
          <path d="M7.2 8.4h4.2L7.2 13.2" />
          <path d="M16.8 8.4h-4.2l4.2 4.8" />
        </Icon>
      );
    case "Sailboat":
      return (
        <Icon>
          <path d="M11.2 3.4v12.4" />
          <path d="M11.2 4.2 18.8 14.6H11.2Z" />
          <path d="M11.2 7.6 5.4 14.6h5.8" />
          <path d="M4 16.6h16l-2.2 3.2H6.4L4 16.6Z" />
        </Icon>
      );
    case "Monomaran":
      return (
        <Icon>
          <path d="M12 3.6v11.6" />
          <path d="M12 4.4 18.4 14.4H12Z" />
          <path d="M5.2 16.2c1.8-.2 3.4-1.4 6.8-1.4s5 .9 6.8 1.4" />
          <path d="M6.4 16.4c.6 2 2.6 3.2 5.6 3.2s5-1.2 5.6-3.2" />
        </Icon>
      );
    case "RIB":
      return (
        <Icon>
          <path d="M3.2 13.6c2.2-2.2 5.2-3.2 8.8-3.2s6.6 1 8.8 3.2" />
          <path d="M4.4 13.8c.2 3.2 3.2 5.2 7.6 5.2s7.4-2 7.6-5.2" />
          <path d="M8.6 12.2c.8-2.4 2-3.6 3.4-3.6s2.6 1.2 3.4 3.6" />
          <path d="M15.8 8.2h2.4" />
        </Icon>
      );
    case "Yacht":
      return (
        <Icon>
          <path d="M3.4 15.2h17.2l-2 3.6H6.2L3.4 15.2Z" />
          <path d="M6.6 15.2V10.4h7.2l3 4.8" />
          <path d="M8.4 10.4V7.6h4.2v2.8" />
          <path d="M16.8 7.2v3.2" />
          <path d="M15.4 7.2h2.8" />
        </Icon>
      );
    case "holiday":
      return (
        <Icon>
          <rect x="4" y="8" width="16" height="11" rx="2" />
          <path d="M9 8V6.4A1.4 1.4 0 0 1 10.4 5h3.2A1.4 1.4 0 0 1 15 6.4V8" />
          <path d="M4 12.5h16" />
        </Icon>
      );
    case "break":
      return (
        <Icon>
          <rect x="4.5" y="6" width="15" height="13" rx="2" />
          <path d="M8 4.5v3M16 4.5v3M4.5 10h15" />
        </Icon>
      );
    case "experience":
      return (
        <Icon>
          <circle cx="12" cy="12" r="7.2" />
          <path d="M12 8.2v4.1l2.6 1.6" />
        </Icon>
      );
    case "Half day":
      return (
        <Icon>
          <circle cx="12" cy="12" r="3.2" />
          <path d="M12 4.2v1.6M12 18.2v1.6M4.2 12h1.6M18.2 12h1.6M6.4 6.4l1.1 1.1M16.5 16.5l1.1 1.1M17.6 6.4l-1.1 1.1M7.5 16.5l-1.1 1.1" />
        </Icon>
      );
    case "Full day":
      return (
        <Icon>
          <path d="M4 16.5 9.2 8.8l3.2 4.2 2.2-2.8L20 16.5" />
          <path d="M4 18.5h16" />
        </Icon>
      );
    case "Hotels":
      return (
        <Icon>
          <path d="M5 19V7.5A1.5 1.5 0 0 1 6.5 6h11A1.5 1.5 0 0 1 19 7.5V19" />
          <path d="M9 19v-4h6v4" />
          <path d="M8.2 9.2h1.6M14.2 9.2h1.6M8.2 12.2h1.6M14.2 12.2h1.6" />
        </Icon>
      );
    case "Villas":
      return (
        <Icon>
          <path d="M4 11.2 12 5l8 6.2" />
          <path d="M6.2 10.4V19h11.6v-8.6" />
          <path d="M10.2 19v-4.2h3.6V19" />
        </Icon>
      );
    case "Apartments":
      return (
        <Icon>
          <rect x="6" y="4.5" width="12" height="15" rx="1.2" />
          <path d="M9 8h1.6M13.4 8H15M9 11.2h1.6M13.4 11.2H15M9 14.4h1.6M13.4 14.4H15" />
        </Icon>
      );
    case "Resorts":
      return (
        <Icon>
          <path d="M4 18.5c2.2-4.8 4.2-7.2 8-7.2s5.8 2.4 8 7.2" />
          <path d="M12 11.3V6.2" />
          <path d="M12 6.2c2.4.2 4.2 1.4 5.2 3.2" />
          <path d="M4 18.5h16" />
        </Icon>
      );
    case "Agriturismi":
      return (
        <Icon>
          <path d="M4.5 18.5V11l7.5-5.5 7.5 5.5v7.5" />
          <path d="M9.2 18.5v-4.4h5.6v4.4" />
          <path d="M8 11.2h2M14 11.2h2" />
        </Icon>
      );
    case "pin":
      return (
        <Icon>
          <path d="M12 20.2s6-5.1 6-9.2a6 6 0 1 0-12 0c0 4.1 6 9.2 6 9.2Z" />
          <circle cx="12" cy="11" r="1.8" />
        </Icon>
      );
    default:
      return (
        <Icon>
          <circle cx="12" cy="12" r="3.2" />
        </Icon>
      );
  }
}
