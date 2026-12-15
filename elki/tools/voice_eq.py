"""Выравнивание тембра озвучки между блоками: считает поправки EQ (бас/верх) и громкость -> voice/eq.json.
Используется cloud/assemble.py при сведении звука."""
import json, pathlib, subprocess, numpy as np
ROOT = pathlib.Path(__file__).resolve().parent.parent
def bands(p):
    x = np.frombuffer(subprocess.run(['ffmpeg', '-v', 'error', '-i', str(p), '-ac', '1', '-ar', '22050', '-f', 'f32le', '-'], capture_output=True).stdout, np.float32)
    S = np.abs(np.fft.rfft(x[:len(x) // 4096 * 4096].reshape(-1, 4096) * np.hanning(4096), axis=1)).mean(0); f = np.fft.rfftfreq(4096, 1 / 22050)
    b = lambda a, c: 20 * np.log10(S[(f >= a) & (f < c)].mean())
    m = b(300, 2000); return b(80, 300) - m, b(2000, 6000) - m
fs = sorted((ROOT / "voice/out").glob("[0-9][0-9].mp3")); B = {p.stem: bands(p) for p in fs}
lo = np.median([v[0] for v in B.values()]); hi = np.median([v[1] for v in B.values()])
import re
def lufs(p):
    o = subprocess.run(['ffmpeg', '-hide_banner', '-i', str(p), '-af', 'ebur128', '-f', 'null', '-'], capture_output=True, text=True).stderr
    return float(re.findall(r"I:\s*(-?[0-9.]+) LUFS", o)[-1])
eq = {k: {"bass": round(float(np.clip(lo - v[0], -3, 3)), 1), "treble": round(float(np.clip(hi - v[1], -3, 3)), 1),
          "gain": round(-15.5 - lufs(ROOT / f"voice/out/{k}.mp3"), 1)} for k, v in B.items()}
(ROOT / "voice/eq.json").write_text(json.dumps(eq, indent=1)); print(eq)
