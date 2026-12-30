import { camminiAlt, camminiFocus, camminiSrcSet } from "./camminiPhotos";
import { coastalAlt, coastalFocus, coastalSrcSet } from "./coastalPhotos";

export function packagePhotoAlt(src: string | null | undefined, lang: "it" | "en") {
  return camminiAlt(src, lang) || coastalAlt(src, lang);
}

export function packagePhotoSrcSet(src: string | null | undefined) {
  return camminiSrcSet(src) || coastalSrcSet(src);
}

export function packagePhotoFocus(src: string | null | undefined) {
  return camminiFocus(src) || coastalFocus(src);
}
