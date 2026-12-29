"""Create hashed, responsive WebP derivatives. Never edit original assets."""
import hashlib
import json
import os
import sys
from pathlib import Path
from PIL import Image, ImageOps

WIDTHS = (320, 640, 1280, 1920, 2560)
site, main = map(Path, sys.argv[1:3])
out = site / "_optimized"
out.mkdir(exist_ok=True)
manifest = {}
report = {"source_images": 0, "source_bytes": 0, "optimized_images": 0,
          "variants": 0, "variant_bytes": 0, "comparison_original_bytes": 0,
          "comparison_640_bytes": 0, "skipped": []}
for branch, root in (("development", site), ("main", main)):
    for path in sorted((root / "assets").rglob("*")):
        if not path.is_file() or path.suffix.lower() not in (".jpg", ".jpeg", ".png", ".webp"):
            continue
        key = branch + "/" + path.relative_to(root).as_posix()
        original_bytes = path.stat().st_size
        report["source_images"] += 1
        report["source_bytes"] += original_bytes
        try:
            with Image.open(path) as source:
                if source.mode == "CMYK":
                    report["skipped"].append({"path": key, "reason": "CMYK original color space retained"})
                    continue
                if getattr(source, "is_animated", False):
                    report["skipped"].append({"path": key, "reason": "animated original"})
                    continue
                image = ImageOps.exif_transpose(source)
                # Retain embedded color profile and transparency.
                icc = source.info.get("icc_profile")
                image = image.convert("RGBA" if "A" in image.getbands() or "transparency" in source.info else "RGB")
                w, h = image.size
                digest = hashlib.sha256(path.read_bytes()).hexdigest()[:20]
                widths = sorted(set([min(w, n) for n in WIDTHS]))
                variants = []
                for width in widths:
                    # Preserve aspect ratio; no upscaling.
                    height = max(1, round(h * width / w))
                    target = out / f"{digest}-{width}w.webp"
                    if not target.exists():
                        resized = image if width == w else image.resize((width, height), Image.Resampling.LANCZOS)
                        resized.save(target, "WEBP", quality=88, method=5, **({"icc_profile": icc} if icc else {}))
                    # Larger than original? Leave it out; no need to transfer extra bytes.
                    if target.stat().st_size >= original_bytes:
                        continue
                    variants.append([width, "_optimized/" + target.name])
                if variants:
                    manifest[key] = {"v": variants, "w": w, "h": h}
                    report["optimized_images"] += 1
                    candidate = next((v for v in variants if v[0] >= 640), variants[-1])
                    report["comparison_original_bytes"] += original_bytes
                    report["comparison_640_bytes"] += (site / candidate[1]).stat().st_size
                else:
                    report["skipped"].append({"path": key, "reason": "original already smaller"})
        except (OSError, ValueError) as exc:
            # LFS pointers, corrupt sources or unsupported files must be visible.
            report["skipped"].append({"path": key, "reason": f"Decode failed: {exc}"})
            print(f"::warning::Image skipped: {key}: {exc}")
used = {v[1] for item in manifest.values() for v in item["v"]}
for path in out.glob("*.webp"):
    if "_optimized/" + path.name not in used:
        path.unlink()
report["variants"] = len(used)
report["variant_bytes"] = sum((site / name).stat().st_size for name in used)
report["development_commit"] = os.environ.get("GITHUB_SHA", "")
report["main_commit"] = os.environ.get("MAIN_SHA", "")
report["run_id"] = os.environ.get("GITHUB_RUN_ID", "")
(site / "image-optimization-report.json").write_text(json.dumps(report, indent=2, ensure_ascii=False), encoding="utf-8")
helper = (site / "image-variants.js").read_text(encoding="utf-8")
(site / "image-variants.js").write_text("globalThis.PORTFOLIO_IMAGE_MANIFEST=" + json.dumps(manifest, separators=(",", ":"), ensure_ascii=True) + ";\n" + helper, encoding="utf-8")
original = report["comparison_original_bytes"]
saved = 100 * (1 - report["comparison_640_bytes"] / original) if original else 0
summary = f"""## Portfolio image optimization
- Source images: {report['source_images']} ({report['source_bytes']/1e6:.2f} MB)
- Images with optimized versions: {report['optimized_images']}
- Generated unique WebP variants: {report['variants']} ({report['variant_bytes']/1e6:.2f} MB)
- Approximate transfer reduction in a 640px-candidate comparison: {saved:.1f}% (not a measured page load)
- Original files preserved; lightboxes use original URLs.
- Skipped: {len(report['skipped'])}
"""
print(summary)
if os.environ.get("GITHUB_STEP_SUMMARY"):
    with open(os.environ["GITHUB_STEP_SUMMARY"], "a", encoding="utf-8") as file:
        file.write(summary)
