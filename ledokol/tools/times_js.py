"""Собирает engine/times.js: TS['NN'] = начала фраз (с) из voice/align/NN_sentences.json.
Если файла нет — грубая оценка по длине текста (для черновой проверки).
python3 tools/times_js.py"""
import json, pathlib, re, subprocess
ROOT = pathlib.Path(__file__).resolve().parent.parent
out = {}
for b in sorted(p.stem for p in (ROOT / "voice" / "tts").glob("*.txt")):
    p = ROOT / "voice" / "align" / f"{b}_sentences.json"
    if p.exists():
        out[b] = [round(s["t0"], 2) for s in json.loads(p.read_text(encoding="utf-8"))]
        continue
    text = (ROOT / "voice" / "tts" / f"{b}.txt").read_text(encoding="utf-8").replace("\n", " ")
    ss = [s.strip() for s in re.findall(r"[^.!?…]+[.!?…]+[»\"]?|[^.!?…]+$", text) if s.strip()]
    d = float(subprocess.check_output(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(ROOT / "voice" / "out" / f"{b}.mp3")]))
    tot = sum(len(s) + 12 for s in ss); acc = 0; ts = []
    for s in ss: ts.append(round(acc / tot * d, 2)); acc += len(s) + 12
    out[b] = ts
js = "// Начала фраз озвучки по блокам (секунды). Собирается tools/times_js.py — не править руками.\nconst TS = " + json.dumps(out) + ";\n"
(ROOT / "engine" / "times.js").write_text(js, encoding="utf-8")
print({k: len(v) for k, v in out.items()})
