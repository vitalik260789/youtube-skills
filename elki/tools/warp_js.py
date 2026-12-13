"""Подгонка анимации блоков с жёсткими таймингами (01–06) под новую озвучку.
Берёт voice/align/NN_sentences_old.json (старая озвучка) и NN_sentences.json (новая) -> engine/warp.js
python3 tools/warp_js.py 01 02 03 04 05 06"""
import json, pathlib, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
W = {}
for b in sys.argv[1:]:
    old = json.loads((ROOT / f"voice/align/{b}_sentences_old.json").read_text(encoding="utf-8"))
    new = json.loads((ROOT / f"voice/align/{b}_sentences.json").read_text(encoding="utf-8"))
    pts = [[0.0, 0.0]]
    for o, n in zip(old, new):
        for k in ("t0", "t1"):
            if o.get(k) is not None and n.get(k) is not None and n[k] > pts[-1][0] + .05 and o[k] > pts[-1][1] + .05: pts.append([n[k], o[k]])
    W[b] = pts
(ROOT / "engine/warp.js").write_text("// Новое время озвучки -> старое время анимации (tools/warp_js.py)\nconst WARP = " + json.dumps(W) + ";\n", encoding="utf-8")
print({b: len(p) for b, p in W.items()})
