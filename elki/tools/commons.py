"""Поиск и скачивание файлов Wikimedia Commons с лицензией и автором.

  python tools/commons.py search "Novovoronezh nuclear power plant" [--n 15]
  python tools/commons.py get "File:Name.jpg" assets/img/name.jpg
Каждое скачивание дописывает строку в assets/credits.jsonl.
"""
import json
import pathlib
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

ROOT = pathlib.Path(__file__).resolve().parent.parent
API = "https://commons.wikimedia.org/w/api.php"
UA = {"User-Agent": "VideoResearchBot/0.1 (educational video asset lookup)"}


def api(params):
    params = dict(params, format="json", formatversion=2)
    req = urllib.request.Request(API + "?" + urllib.parse.urlencode(params), headers=UA)
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=60) as r:
                time.sleep(1.5)
                return json.loads(r.read().decode())
        except urllib.error.HTTPError as e:
            if e.code != 429 or attempt == 5:
                raise
            time.sleep(10 * (attempt + 1))


def strip(html):
    return re.sub(r"<[^>]+>", "", html or "").strip()


def info(pages):
    out = []
    for p in pages:
        ii = (p.get("imageinfo") or [{}])[0]
        md = ii.get("extmetadata", {})
        out.append({
            "title": p["title"], "w": ii.get("width"), "h": ii.get("height"), "mime": ii.get("mime"),
            "license": strip(md.get("LicenseShortName", {}).get("value")),
            "artist": strip(md.get("Artist", {}).get("value"))[:80],
            "date": strip(md.get("DateTimeOriginal", {}).get("value"))[:20],
            "desc": strip(md.get("ImageDescription", {}).get("value"))[:140],
            "url": ii.get("url") if (ii.get("mime") or "").startswith(("video","audio")) else (ii.get("thumburl") or ii.get("url")), "page": ii.get("descriptionurl"),
        })
    return out


def search(q, n=15):
    d = api({"action": "query", "generator": "search", "gsrsearch": q, "gsrnamespace": 6, "gsrlimit": n,
             "prop": "imageinfo", "iiprop": "url|extmetadata|size|mime", "iiurlwidth": 1920})
    pages = sorted(d.get("query", {}).get("pages", []), key=lambda p: p.get("index", 0))
    return info(pages)


def get(title, dest):
    d = api({"action": "query", "titles": title, "prop": "imageinfo", "iiprop": "url|extmetadata|size|mime",
             "iiurlwidth": 1920})
    meta = info(d["query"]["pages"])[0]
    dest = ROOT / dest
    dest.parent.mkdir(parents=True, exist_ok=True)
    req = urllib.request.Request(meta["url"], headers=UA)
    for attempt in range(6):
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                dest.write_bytes(r.read())
            break
        except urllib.error.HTTPError as e:
            if e.code != 429 or attempt == 5:
                raise
            time.sleep(15 * (attempt + 1))
    time.sleep(2)
    meta["file"] = str(dest.relative_to(ROOT)).replace("\\", "/")
    with open(ROOT / "assets" / "credits.jsonl", "a", encoding="utf-8") as f:
        f.write(json.dumps(meta, ensure_ascii=False) + "\n")
    print("saved", meta["file"], meta["license"], "|", meta["artist"])


if __name__ == "__main__":
    if sys.argv[1] == "search":
        n = int(sys.argv[sys.argv.index("--n") + 1]) if "--n" in sys.argv else 15
        for m in search(sys.argv[2], n):
            print(json.dumps({k: m[k] for k in ("title", "w", "h", "license", "artist", "date", "desc")}, ensure_ascii=False))
    elif sys.argv[1] == "get":
        get(sys.argv[2], sys.argv[3])
