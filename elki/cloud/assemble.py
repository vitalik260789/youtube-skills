#!/usr/bin/env python3
"""Склейка: куски -> блоки со звуком -> один ролик. python3 cloud/assemble.py <имя файла>"""
import json, os, subprocess, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
EQ = json.load(open(os.path.join(ROOT, "voice", "eq.json"))) if os.path.exists(os.path.join(ROOT, "voice", "eq.json")) else {}
name = sys.argv[1]
plan = json.load(open(f"{ROOT}/cloud/plan.json"))
CH, SEG = f"{ROOT}/render/chunks", f"{ROOT}/render/segments"
os.makedirs(SEG, exist_ok=True)
ff = lambda *a: subprocess.run(["ffmpeg", "-y", "-v", "error", *a], check=True)
seg_files = []
for s in plan["segments"]:
    parts = [f"{CH}/c_{s['seg']}_{k:03d}.mp4" for k in range(s["chunks"])]
    miss = [p for p in parts if not os.path.exists(p)]
    if miss:
        sys.exit("не хватает кусков: " + ", ".join(os.path.basename(p) for p in miss))
    lst = f"{CH}/list_{s['seg']}.txt"
    open(lst, "w").write("".join(f"file '{p}'\n" for p in parts))
    out = f"{SEG}/{s['seg']}.mp4"
    d = f"{s['dur']:.3f}"
    # тот же звук, что в engine/render.js: 48 кГц, добито тишиной до длины блока
    e = EQ.get(s["seg"], {})  # выравнивание тембра и громкости между блоками (tools/voice_eq.py)
    tone = f"bass=g={e.get('bass', 0)}:f=200,treble=g={e.get('treble', 0)}:f=3000,volume={e.get('gain', 0)}dB,"
    ff("-f", "concat", "-safe", "0", "-i", lst, "-i", f"{ROOT}/voice/out/{s['seg']}.mp3",
       "-filter_complex", f"[1:a]aresample=48000,{tone}apad,atrim=0:{d}[a]", "-map", "0:v", "-map", "[a]",
       "-c:v", "copy", "-c:a", "aac", "-b:a", "192k", "-ac", "2", "-ar", "48000", "-movflags", "+faststart", out)
    seg_files.append(out)
    print("блок", s["seg"], "готов", flush=True)
lst = f"{SEG}/list.txt"
open(lst, "w").write("".join(f"file '{p}'\n" for p in seg_files))
ff("-f", "concat", "-safe", "0", "-i", lst, "-c", "copy", "-movflags", "+faststart", f"{ROOT}/render/{name}")
print("готово:", f"render/{name}")
