"""Нарезка сплошной озвучки на блоки.
voice/full/full.mp3 + voice/align/full_words.json (Whisper) + voice/tts/NN.txt -> voice/out/NN.mp3 и voice/align/NN_words.json
python3 tools/split_full.py 01 02 ... 18"""
import difflib, json, pathlib, re, subprocess, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
norm = lambda w: re.sub(r"[^а-яёa-z0-9]", "", w.lower().replace("ё", "е").replace("́", ""))
blocks = sys.argv[1:]
tw, owner = [], []
for b in blocks:
    for w in (ROOT / f"voice/tts/{b}.txt").read_text(encoding="utf-8").split():
        n = norm(w)
        if n: tw.append(n); owner.append(b)
ww = json.loads((ROOT / "voice/align/full_words.json").read_text(encoding="utf-8")); wn = [norm(w["w"]) for w in ww]
sm = difflib.SequenceMatcher(None, tw, wn, autojunk=False); m = {}
for a, c, n in sm.get_matching_blocks():
    for k in range(n): m[a + k] = c + k
first, last = {}, {}
for k, b in enumerate(owner):
    if k in m: first.setdefault(b, m[k]); last[b] = m[k]
dur = float(subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", str(ROOT / "voice/full/full.mp3")], capture_output=True, text=True).stdout)
cuts = [0.0]
for i in range(1, len(blocks)):
    e, s = ww[last[blocks[i - 1]]]["t1"], ww[first[blocks[i]]]["t0"]; cuts.append(round((e + s) / 2, 3))
cuts.append(dur)
for i, b in enumerate(blocks):
    a, z = cuts[i], cuts[i + 1]
    lead = max(0.0, ww[first[b]]["t0"] - a - 0.15)  # не тянуть длинную паузу в начало блока
    a2 = a + lead
    subprocess.run(["ffmpeg", "-v", "error", "-y", "-ss", f"{a2:.3f}", "-to", f"{z:.3f}", "-i", str(ROOT / "voice/full/full.mp3"), "-c:a", "libmp3lame", "-b:a", "192k", str(ROOT / f"voice/out/{b}.mp3")], check=True)
    words = [{"w": w["w"], "t0": round(w["t0"] - a2, 2), "t1": round(w["t1"] - a2, 2)} for w in ww if a2 <= w["t0"] < z]
    (ROOT / f"voice/align/{b}_words.json").write_text(json.dumps(words, ensure_ascii=False, indent=0), encoding="utf-8")
    print(b, f"{a2:.2f}-{z:.2f}", f"{z - a2:.1f} c", len(words), "слов")
print("совпало слов:", len(m), "из", len(tw))
