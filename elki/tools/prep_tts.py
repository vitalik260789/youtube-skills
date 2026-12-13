"""Текст озвучки из сценария: блоки -> voice/tts/NN.txt и voice/full/full.txt.
python3 tools/prep_tts.py /mnt/project-files/scripts/elki-aes-scenariy.md"""
import pathlib, re, sys
ROOT = pathlib.Path(__file__).resolve().parent.parent
PRON = [(r"вэвээ́р-тысяча двести", "вэвээ́р тысяча двести"), (r"ВВЭР-1200", "вэвээ́р тысяча двести"),
        (r"в 2016 году", "в две тысячи шестнадцатом году"), (r"АЭС", "аэ́с")]
md = pathlib.Path(sys.argv[1]).read_text(encoding="utf-8")
body = md.split("## 2. Сценарий", 1)[1].split("\n## 3.", 1)[0]
full = []
for i, part in enumerate(re.split(r"^### ", body, flags=re.M)[1:], 1):
    title, _, text = part.partition("\n")
    paras = [l.strip() for l in text.splitlines() if l.strip() and not l.strip().startswith(("[", "---"))]
    t = "\n\n".join(paras)
    for a, b in PRON: t = re.sub(a, b, t)
    (ROOT / f"voice/tts/{i:02d}.txt").write_text(t + "\n", encoding="utf-8")
    full.append(t); print(f"{i:02d} {len(t):5d} {title.strip()}")
(ROOT / "voice/full/full.txt").write_text("\n\n".join(full) + "\n", encoding="utf-8")
print("всего знаков:", sum(map(len, full)))
