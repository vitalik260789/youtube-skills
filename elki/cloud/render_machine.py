#!/usr/bin/env python3
"""Рендерит куски одной машины: python3 cloud/render_machine.py <номер машины>"""
import json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
m = int(sys.argv[1])
plan = json.load(open(f"{ROOT}/cloud/plan.json"))
mine = [c for c in plan["chunks"] if c["m"] == m]
print(f"машина {m}: {len(mine)} кусков", flush=True)
for c in mine:
    out = f"{ROOT}/render/chunks/c_{c['seg']}_{c['k']:03d}.mp4"
    subprocess.run(["node", "engine/render.js", c["seg"], "--from", str(c["from"]), "--to", str(c["to"]),
                    "--silent", "--out", out], cwd=ROOT, check=True)
