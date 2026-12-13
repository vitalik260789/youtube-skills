"""Доля экранного времени живых фото по блокам: python3 tools/photo_share.py [блоки]"""
import json, pathlib, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
bl = sys.argv[1:] or [f"{i:02d}" for i in range(1, 19)]
TOT = PH = 0
for b in bl:
    out = subprocess.run(["node", "engine/render.js", b, "--shots"], cwd=ROOT, capture_output=True, text=True).stdout
    d = json.loads(out.split("SHOTS ", 1)[1]); sh = d["sh"]; dur = d["dur"]; ph = 0
    for i, s in enumerate(sh):
        end = sh[i + 1]["t0"] if i + 1 < len(sh) else dur
        if s["type"] in ("photo", "video"): ph += end - s["t0"]
    iv = [(s["t0"], (sh[i + 1]["t0"] if i + 1 < len(sh) else dur)) for i, s in enumerate(sh) if s["type"] in ("photo", "video")]
    for x in d.get("ins", []):
        w = (x["t1"] - x["t0"]) * (.4 if x["card"] else 1)
        ov = sum(max(0, min(b, x["t1"]) - max(a, x["t0"])) for a, b in iv)
        ph += max(0, w - ov)
    TOT += dur; PH += ph; print(f"{b}: {ph:5.1f}/{dur:5.1f} c  {100*ph/dur:4.0f}%")
print(f"ВСЕГО: {PH:.0f}/{TOT:.0f} c = {100*PH/TOT:.0f}%")
