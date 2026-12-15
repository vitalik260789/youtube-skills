"""Ищет на Commons картинки по списку запросов и качает первые N кандидатов (для выбора).
python3 tools/fetch_candidates.py tools/wanted.tsv  -> assets/cand/<key>_<i>.jpg + assets/cand/index.jsonl"""
import json, pathlib, sys, time, urllib.request
sys.path.insert(0, str(pathlib.Path(__file__).resolve().parent))
from commons import search, UA, ROOT
out = ROOT / "assets" / "cand"; out.mkdir(parents=True, exist_ok=True)
idx = open(out / "index.jsonl", "a", encoding="utf-8")
seen = set()
for line in open(sys.argv[1], encoding="utf-8"):
    if not line.strip() or line.startswith("#"): continue
    key, n, q = line.rstrip("\n").split("\t")
    vid = key.startswith("v_")
    try:
        if vid: res = [m for m in search(q + " filetype:video", 40) if (m["mime"] or "").startswith("video") and (m["h"] or 0) >= 1000 and (m["w"] or 0) > (m["h"] or 0)][:int(n)]
        else: res = [m for m in search(q, 40) if (m["mime"] or "") in ("image/jpeg", "image/png") and (m["w"] or 0) >= 1600 and (m["w"] or 0) > (1.65 if key.startswith("w_") else 1.2) * (m["h"] or 1)][:int(n)]
    except Exception as e:
        print("search failed", key, e); continue
    res = [m for m in res if m["title"] not in seen]
    for i, m in enumerate(res):
        seen.add(m["title"])
        dest = out / (f"{key}_{i}.src" if vid else f"{key}_{i}.jpg")
        ok = False
        for att in range(5):
            try:
                with urllib.request.urlopen(urllib.request.Request(m["url"], headers=UA), timeout=180) as r: dest.write_bytes(r.read())
                ok = True; break
            except Exception as e:
                print("dl retry", key, i, e); time.sleep(15 * (att + 1))
        if not ok: continue
        if vid:
            import subprocess
            mp4 = out / f"{key}_{i}.mp4"
            r = subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(dest), "-t", "30", "-an", "-vf", "scale=1920:-2,fps=30", "-c:v", "libx264", "-crf", "22", "-preset", "fast", "-pix_fmt", "yuv420p", str(mp4)])
            subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", str(mp4), "-vf", "fps=1/5,scale=480:-2,tile=3x2", "-frames:v", "1", str(out / f"{key}_{i}_sheet.jpg")])
            dest.unlink()
            if r.returncode or not mp4.exists(): continue
            dest = mp4
        m["file"] = f"assets/cand/{dest.name}"; m["key"] = key; m["q"] = q
        idx.write(json.dumps(m, ensure_ascii=False) + "\n"); idx.flush()
        print(key, i, m["license"], m["title"]); time.sleep(4)
