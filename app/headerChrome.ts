export function syncHeaderChrome(scrolled: boolean) {
  const color = scrolled ? "#000000" : "#1f1d1c";
  document.documentElement.toggleAttribute("data-header-scrolled", scrolled);
  let meta = document.querySelector('meta[name="theme-color"]');
  if (!meta) {
    meta = document.createElement("meta");
    meta.setAttribute("name", "theme-color");
    document.head.appendChild(meta);
  }
  if (document.documentElement.classList.contains("hs-sheet-open")) return;
  meta.setAttribute("content", color);
}
