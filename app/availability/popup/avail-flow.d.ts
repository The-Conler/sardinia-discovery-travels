export {};

declare global {
  interface Window {
    SDTAvailPopup?: { mount: (opts: unknown) => unknown; unmount: () => void };
    SDTAvailFlow?: { open: () => void; close: () => void };
  }
}
