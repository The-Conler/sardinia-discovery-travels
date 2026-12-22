#!/usr/bin/env python3
"""Resize and recompress site photos. Writes WebP beside JPG/PNG sources."""
from __future__ import annotations

import json
import os
from concurrent.futures import ProcessPoolExecutor, as_completed
from pathlib import Path

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1] / "public"
EXTS = {".jpg", ".jpeg", ".png", ".webp"}
SKIP_PARTS = {"favicon"}
HERO_HINTS = (
    "hero",
    "opening",
    "cinematic-hero",
    "closing-coast",
    "ns-hero",
    "destinations/",
)


def max_width(path: Path, width: int) -> int:
    text = str(path).replace("\\", "/")
    if any(hint in text for hint in HERO_HINTS):
        return 1920
    if "/menu/" in text or "/menu" in text:
        return 640
    return 1600


def encode(im: Image.Image, dest: Path, quality: int) -> None:
    dest.parent.mkdir(parents=True, exist_ok=True)
    save = im
    if save.mode not in ("RGB", "RGBA"):
        save = save.convert("RGBA" if "A" in save.getbands() else "RGB")
    save.save(dest, "WEBP", quality=quality, method=4, exact=False)


def work(path_str: str) -> dict:
    path = Path(path_str)
    before = path.stat().st_size
    try:
        with Image.open(path) as raw:
            im = ImageOps.exif_transpose(raw)
            im.load()
            width, height = im.size
    except Exception as exc:
        return {"path": path_str, "error": str(exc)}

    limit = max_width(path, width)
    resized = im
    if width > limit:
        height = round(height * (limit / width))
        resized = im.resize((limit, height), Image.Resampling.LANCZOS)

    dest = path if path.suffix.lower() == ".webp" else path.with_suffix(".webp")
    if dest != path and dest.exists():
        return {"path": path_str, "before": before, "after": dest.stat().st_size, "skipped": True, "converted": True, "out": str(dest)}
    tmp = dest.with_name(f"{dest.name}.{os.getpid()}.tmp")
    quality = 82
    encode(resized, tmp, quality)
    after = tmp.stat().st_size
    # Never replace a file with a heavier encode. A resize still has to win on bytes.
    if dest == path and after >= before:
        tmp.unlink(missing_ok=True)
        return {"path": path_str, "before": before, "after": before, "skipped": True}
    if dest != path and dest.exists() and after >= dest.stat().st_size:
        tmp.unlink(missing_ok=True)
        return {"path": path_str, "before": before, "after": dest.stat().st_size, "skipped": True}

    tmp.replace(dest)
    mobile = None
    text = str(path).replace("\\", "/")
    if any(hint in text for hint in HERO_HINTS) and resized.size[0] > 960:
        mobile_path = dest.with_name(dest.stem + "-m.webp")
        mw = 900
        mh = round(resized.size[1] * (mw / resized.size[0]))
        encode(resized.resize((mw, mh), Image.Resampling.LANCZOS), mobile_path, 78)
        mobile = {"path": str(mobile_path), "bytes": mobile_path.stat().st_size}

    return {
        "path": path_str,
        "out": str(dest),
        "before": before,
        "after": dest.stat().st_size,
        "from": [width, height],
        "to": list(resized.size),
        "converted": dest != path,
        "mobile": mobile,
    }


def main() -> None:
    files = [
        p
        for p in ROOT.rglob("*")
        if p.is_file() and p.suffix.lower() in EXTS and not any(part in SKIP_PARTS for part in p.parts)
    ]
    results = []
    with ProcessPoolExecutor(max_workers=6) as pool:
        futures = [pool.submit(work, str(p)) for p in files]
        for fut in as_completed(futures):
            results.append(fut.result())
    before = sum(r.get("before", 0) for r in results)
    after = 0
    for r in results:
        if r.get("skipped"):
            after += r.get("before", 0)
        else:
            after += r.get("after", 0)
            if r.get("mobile"):
                after += r["mobile"]["bytes"]
    report = {
        "files": len(results),
        "before_mb": round(before / 1024 / 1024, 2),
        "after_mb": round(after / 1024 / 1024, 2),
        "errors": [r for r in results if r.get("error")],
        "converted": [r["path"] for r in results if r.get("converted")],
    }
    out = Path("/tmp/image-optimize-report.json")
    out.write_text(json.dumps({"summary": report, "results": results}))
    print(json.dumps(report))


if __name__ == "__main__":
    main()
