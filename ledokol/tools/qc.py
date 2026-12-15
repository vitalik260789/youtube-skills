"""Контрольные кадры блока: python3 tools/qc.py 07 [шаг] -> render/qc_NN.jpg (сетка)"""
import json, pathlib, subprocess, sys, re
from PIL import Image, ImageDraw
ROOT = pathlib.Path(__file__).resolve().parent.parent
b = sys.argv[1]
ts = json.loads(re.search(r"const TS = (.*);", (ROOT / "engine/times.js").read_text()).group(1))[b]
pts = sorted(set([round(t + 1.6, 2) for t in ts]))
subprocess.run(["node", "engine/render.js", b, "--stills", ",".join(map(str, pts))], cwd=ROOT, check=True, capture_output=True)
ims = []
for t in pts:
    im = Image.open(ROOT / f"render/stills/{b}_{t}.png").convert("RGB").resize((480, 270)); ImageDraw.Draw(im).text((6, 4), f"{b} {t}", fill=(255, 255, 0)); ims.append(im)
cols = 4; rows = (len(ims) + cols - 1) // cols
S = Image.new("RGB", (cols * 480, rows * 270))
for i, im in enumerate(ims): S.paste(im, ((i % cols) * 480, (i // cols) * 270))
S.save(ROOT / f"render/qc_{b}.jpg", quality=82); print(len(ims), "кадров")
