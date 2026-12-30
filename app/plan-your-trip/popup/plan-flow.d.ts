export {};

declare global {
  interface Window {
    SDTPlanPopup?: { mount: (opts: unknown) => void };
    SDTPlanFlow?: { open: () => void; close: () => void };
  }
}
