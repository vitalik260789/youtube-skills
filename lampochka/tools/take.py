"""Взять кандидата в ассеты: python3 tools/take.py <папка_кандидатов> <файл_кандидата> <имя_в_assets/img>"""
import json, pathlib, sys
from PIL import Image
ROOT = pathlib.Path(__file__).resolve().parent.parent
src_dir, f, name = pathlib.Path(sys.argv[1]), sys.argv[2], sys.argv[3]
im = Image.open(src_dir / f).convert("RGB"); im.thumbnail((2560, 2560)); im.save(ROOT / "assets/img" / f"{name}.jpg", quality=88)
for l in open(src_dir / "index.jsonl", encoding="utf-8"):
    d = json.loads(l)
    if d["file"].endswith("/" + f):
        d["file"] = f"assets/img/{name}.jpg"; open(ROOT / "assets/credits.jsonl", "a", encoding="utf-8").write(json.dumps(d, ensure_ascii=False) + "\n"); break
print(name, im.size)
