"""Черновая озвучка бесплатным голосом Microsoft Edge: voice/full/full.txt -> voice/full/full.mp3.
python3 tools/tts_edge.py ru-RU-DmitryNeural +0%   (абзацы озвучиваются по одному и склеиваются)"""
import asyncio, pathlib, subprocess, sys
import edge_tts
ROOT = pathlib.Path(__file__).resolve().parent.parent
voice, rate = sys.argv[1], sys.argv[2]
paras = [p.strip() for p in (ROOT / "voice/full/full.txt").read_text(encoding="utf-8").split("\n\n") if p.strip()]
tmp = ROOT / "voice/full/parts"; tmp.mkdir(exist_ok=True)
async def one(i, t):
    for att in range(5):
        try:
            await edge_tts.Communicate(t, voice, rate=rate).save(str(tmp / f"{i:03d}.mp3")); return
        except Exception as e:
            print("retry", i, e); await asyncio.sleep(5 * (att + 1))
    raise SystemExit(f"абзац {i} не озвучен")
async def main():
    for i, t in enumerate(paras): await one(i, t); print(i, len(t), flush=True)
asyncio.run(main())
# пауза 0.45 с между абзацами
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", "0.45", "-c:a", "libmp3lame", "-b:a", "48k", str(tmp / "gap.mp3")], check=True)
lst = tmp / "list.txt"
lst.write_text("".join(f"file '{tmp}/{i:03d}.mp3'\nfile '{tmp}/gap.mp3'\n" for i in range(len(paras))))
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "concat", "-safe", "0", "-i", str(lst), "-ar", "44100", "-c:a", "libmp3lame", "-b:a", "160k", str(ROOT / "voice/full/full.mp3")], check=True)
for f in tmp.iterdir(): f.unlink()
tmp.rmdir()
print("ok")
