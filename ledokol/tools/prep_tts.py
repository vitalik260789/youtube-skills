"""Текст озвучки из сценария: абзацы -> блоки voice/tts/NN.txt и voice/full/full.txt.
python3 tools/prep_tts.py voice/scenario.txt"""
import pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
# номер абзаца, с которого начинается блок
STARTS = [0, 5, 7, 12, 14, 17, 19, 22, 25, 29, 31, 35, 38, 44, 47, 49]
PRON = []  # (regex, замена) для TTS, если голос ошибается
paras = [p.strip() for p in pathlib.Path(sys.argv[1]).read_text(encoding="utf-8").split("\n\n") if p.strip()]
full = []
for i, a in enumerate(STARTS):
    z = STARTS[i + 1] if i + 1 < len(STARTS) else len(paras)
    t = "\n\n".join(paras[a:z])
    for x, y in PRON: t = re.sub(x, y, t)
    (ROOT / f"voice/tts/{i + 1:02d}.txt").write_text(t + "\n", encoding="utf-8")
    full.append(t); print(f"{i + 1:02d} {len(t.split()):4d} слов  {paras[a][:50]}")
(ROOT / "voice/full/full.txt").write_text("\n\n".join(full) + "\n", encoding="utf-8")
print("всего слов:", sum(len(t.split()) for t in full))
