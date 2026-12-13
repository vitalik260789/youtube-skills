"""Тайминги фраз из текста озвучки (voice/tts/NN.txt) и слов Whisper (voice/align/NN_words.json).
python3 tools/sent_from_words.py 07 08 ...  -> voice/align/NN_sentences.json и печать"""
import difflib, json, pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
AL = ROOT / "voice" / "align"
norm = lambda w: re.sub(r"[^а-яёa-z0-9]", "", w.lower().replace("ё", "е").replace("́", ""))
for b in sys.argv[1:]:
    text = (ROOT / "voice" / "tts" / f"{b}.txt").read_text(encoding="utf-8")
    sents = [s.strip() for s in re.findall(r"[^.!?…]+[.!?…]+[»\"]?|[^.!?…]+$", text.replace("\n", " ")) if s.strip()]
    tw, owner = [], []
    for i, s in enumerate(sents):
        for w in s.split():
            n = norm(w)
            if n: tw.append(n); owner.append(i)
    ww = json.loads((AL / f"{b}_words.json").read_text(encoding="utf-8"))
    wn = [norm(w["w"]) for w in ww]
    sm = difflib.SequenceMatcher(None, tw, wn, autojunk=False)
    t_of = [None] * len(tw)
    for a, bb, n in sm.get_matching_blocks():
        for k in range(n): t_of[a + k] = (ww[bb + k]["t0"], ww[bb + k]["t1"])
    out = []
    for i, s in enumerate(sents):
        idx = [k for k in range(len(tw)) if owner[k] == i]
        ts = [t_of[k] for k in idx if t_of[k]]
        out.append({"t0": ts[0][0] if ts else None, "t1": ts[-1][1] if ts else None, "text": s})
    for i, o in enumerate(out):  # дыры: между соседями
        if o["t0"] is None:
            prev = next((x["t1"] for x in reversed(out[:i]) if x["t1"] is not None), 0)
            nxt = next((x["t0"] for x in out[i + 1:] if x["t0"] is not None), prev + 2)
            o["t0"], o["t1"], o["guess"] = prev + .1, nxt - .1, True
    (AL / f"{b}_sentences.json").write_text(json.dumps(out, ensure_ascii=False, indent=1), encoding="utf-8")
    print(f"## {b}  ({sum(1 for x in t_of if x)}/{len(tw)} слов совпало)")
    for o in out: print(f"{o['t0']:6.2f}-{o['t1']:6.2f}{' ?' if o.get('guess') else ''}  {o['text']}")
