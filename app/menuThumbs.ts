/** Small copy of a header-card photo. The page keeps the original file. */
export function menuThumb(src: string) {
  const [dir, file] = src.split("/").filter(Boolean).slice(-2);
  const name = `${dir}--${file.replace(/\.[^.]+$/, ".webp")}`;
  return `/menu/${name}`;
}

export function preloadMenuThumbs(srcs: string[]) {
  for (const src of srcs) {
    const href = menuThumb(src);
    if (document.head.querySelector(`link[data-menu-thumb="${href}"]`)) continue;
    const link = document.createElement("link");
    link.rel = "preload";
    link.as = "image";
    link.href = href;
    link.dataset.menuThumb = href;
    document.head.appendChild(link);
  }
}
