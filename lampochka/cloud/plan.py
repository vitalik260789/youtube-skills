#!/usr/bin/env python3
"""Делит ролик на куски для облачного рендера.
python3 cloud/plan.py <segments> <machines> <chunk_seconds>
segments: "01-06", "03,05" или "all" (все блоки, у которых есть и озвучка, и сцена).
Пишет cloud/plan.json и печатает matrix-JSON списка машин."""
import json, os, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
TAIL = 0.6   # как в engine/render.js
FPS = 30

def have(s):
    return os.path.exists(f"{ROOT}/voice/out/{s}.mp3") and os.path.exists(f"{ROOT}/engine/shots/{s}.js")

def parse(spec):
    spec = spec.strip()
    if spec in ("", "all"):
        return [f"{i:02d}" for i in range(1, 100) if have(f"{i:02d}")]
    out = []
    for part in spec.split(","):
        if "-" in part:
            a, b = part.split("-")
            out += [f"{i:02d}" for i in range(int(a), int(b) + 1)]
        else:
            out.append(f"{int(part):02d}")
    missing = [s for s in out if not have(s)]
    if missing:
        sys.exit(f"нет озвучки или сцены для блоков: {', '.join(missing)}")
    return out

def dur(s):
    d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                                       "-of", "csv=p=0", f"{ROOT}/voice/out/{s}.mp3"]).decode())
    return d + TAIL

segs, machines, step = parse(sys.argv[1]), int(sys.argv[2]), float(sys.argv[3])
chunks, seg_info = [], []
for s in segs:
    d = dur(s)
    # границы кусков кратны кадру, чтобы склейка была без дыр
    nf = round(d * FPS)
    sf = max(1, round(step * FPS))
    k = 0
    for f0 in range(0, nf, sf):
        f1 = min(nf, f0 + sf)
        chunks.append({"seg": s, "k": k, "from": round(f0 / FPS, 4), "to": round(f1 / FPS, 4)})
        k += 1
    seg_info.append({"seg": s, "dur": d, "chunks": k})
machines = max(1, min(machines, 20, len(chunks)))
# раскладываем куски по машинам по кругу, чтобы тяжёлые блоки не попали на одну
for i, c in enumerate(chunks):
    c["m"] = i % machines
json.dump({"segments": seg_info, "chunks": chunks, "machines": machines}, open(f"{ROOT}/cloud/plan.json", "w"), indent=1)
print(json.dumps(list(range(machines))))
