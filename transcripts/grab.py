# Выгрузка транскриптов залетевших роликов конкурентов (yt-dlp, без разбора).
import json, os, re, statistics, subprocess, sys, glob

PER_CHANNEL = int(os.environ.get("PER_CHANNEL", "3"))
OUT = sys.argv[1] if len(sys.argv) > 1 else "transcripts/out"
CHANNELS = sys.argv[2] if len(sys.argv) > 2 else "transcripts/channels.txt"
LOG = sys.argv[3] if len(sys.argv) > 3 else None
os.makedirs(OUT, exist_ok=True)

def ytdlp(*a):
    return subprocess.run([sys.executable, "-m", "yt_dlp", "--no-warnings", "--extractor-args", "youtube:lang=ru", *a], capture_output=True, text=True, encoding="utf-8", errors="replace")

def vtt_to_text(path):
    lines, last = [], None
    ts = None
    for raw in open(path, encoding="utf-8"):
        raw = raw.strip()
        m = re.match(r"(\d\d):(\d\d):(\d\d)\.\d+ -->", raw)
        if m:
            ts = f"{m.group(1)}:{m.group(2)}:{m.group(3)}"; continue
        if not raw or raw.startswith(("WEBVTT", "Kind:", "Language:", "NOTE")) or raw.isdigit():
            continue
        txt = re.sub(r"<[^>]+>", "", raw).strip()
        if txt and txt != last:
            lines.append(f"[{ts}] {txt}"); last = txt
    return lines

n = len([p for p in glob.glob(os.path.join(OUT, "*.txt")) if re.match(r"\d\d - ", os.path.basename(p))])
log = []
for line in [l.strip() for l in open(CHANNELS, encoding="utf-8") if l.strip()]:
    lang, url = line.split(" ", 1)
    r = ytdlp("--flat-playlist", "-J", "--playlist-end", "60", url)
    if r.returncode:
        log.append(f"FAIL list {url}: {r.stderr[-400:]}"); continue
    data = json.loads(r.stdout)
    chan = data.get("channel") or data.get("uploader") or data.get("title")
    vids = [e for e in data.get("entries", []) if e.get("view_count") and (e.get("duration") or 0) >= 300]
    if not vids:
        log.append(f"no videos {url}"); continue
    med = statistics.median(v["view_count"] for v in vids)
    vids.sort(key=lambda v: v["view_count"] / med, reverse=True)
    log.append(f"{chan}: {len(vids)} long videos, median views {med:.0f}")
    for v in vids[:PER_CHANNEL]:
        vid, title = v["id"], v.get("title", "")
        mult = v["view_count"] / med
        import tempfile
        tmp = os.path.join(tempfile.gettempdir(), f"sub_{vid}")
        r = ytdlp("--skip-download", "--write-subs", "--write-auto-subs", "--sub-langs", f"{lang},{lang}-orig",
                  "--sub-format", "vtt", "-o", tmp, f"https://www.youtube.com/watch?v={vid}")
        subs = sorted(glob.glob(tmp + "*.vtt"), key=lambda p: ("orig" not in p, p))
        if not subs:
            log.append(f"  no subs {vid} {title}: {r.stderr[-300:]}"); continue
        text = vtt_to_text(subs[0])
        n += 1
        safe = re.sub(r'[\\/:*?"<>|]', "", f"{n:02d} - {chan} - {title}")[:150]
        dur = v.get("duration") or 0
        words = sum(len(l.split()) - 1 for l in text)
        fn = os.path.join(OUT, safe + ".txt")
        if os.path.exists(fn):
            log.append(f"  skip exists {safe}"); n -= 1; continue
        with open(fn, "w", encoding="utf-8") as f:
            f.write(f"Канал: {chan}\nСсылка: https://www.youtube.com/watch?v={vid}\nПросмотры: {v['view_count']}\n"
                    f"Множитель к медиане канала: x{mult:.1f}\nДлительность: {int(dur)//60}:{int(dur)%60:02d}\n"
                    f"Субтитры: {os.path.basename(subs[0])}\nСлов: {words}\n\n")
            f.write("\n".join(text) + "\n")
        log.append(f"  ok x{mult:.1f} {title}")
if LOG: open(LOG, "w", encoding="utf-8").write("\n".join(log) + "\n")
print("\n".join(log).encode("ascii", "replace").decode())
