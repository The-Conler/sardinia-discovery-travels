/** Left or right arrow, when the key is not editing a field. */
export function galleryArrow(event: KeyboardEvent): 1 | -1 | null {
  if (event.altKey || event.metaKey || event.ctrlKey || event.shiftKey) return null;
  const target = event.target;
  if (target instanceof Element && target.closest("input, textarea, select, [contenteditable='true']")) return null;
  if (event.key === "ArrowRight") return 1;
  if (event.key === "ArrowLeft") return -1;
  return null;
}

/** A photo lightbox is already handling the arrow keys. */
export function modalGalleryOpen() {
  return !!document.querySelector(".xd-light, .ort-lb, .north-lightbox, .bf-sheet");
}
