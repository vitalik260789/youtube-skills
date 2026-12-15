"""Черновая озвучка бесплатным голосом Silero (офлайн, модель v4_ru): voice/full/full.txt -> voice/full/full.mp3.
python3 tools/tts_silero.py eugene   (голоса: aidar, eugene)"""
import pathlib, re, subprocess, sys, urllib.request
import torch, numpy as np
ROOT = pathlib.Path(__file__).resolve().parent.parent
spk = sys.argv[1] if len(sys.argv) > 1 else "eugene"
mp = pathlib.Path("/tmp/v4_ru.pt")
if not mp.exists(): urllib.request.urlretrieve("https://models.silero.ai/models/tts/ru/v4_ru.pt", mp)
model = torch.package.PackageImporter(str(mp)).load_pickle("tts_models", "model"); torch.set_num_threads(4)
SR = 48000
paras = [p.strip() for p in (ROOT / "voice/full/full.txt").read_text(encoding="utf-8").split("\n\n") if p.strip()]
out = []
for i, p in enumerate(paras):
    sents = [s.strip() for s in re.findall(r"[^.!?…]+[.!?…]+[»\"]?|[^.!?…]+$", p) if s.strip()]
    for s in sents:
        s = s.replace("—", ",").replace("«", "").replace("»", "")
        a = model.apply_tts(text=s, speaker=spk, sample_rate=SR, put_accent=True, put_yo=True)
        out.append(a.numpy()); out.append(np.zeros(int(SR * .18), np.float32))
    out.append(np.zeros(int(SR * .35), np.float32)); print(i, flush=True)
pcm = np.concatenate(out); pcm = (pcm / max(1e-6, np.abs(pcm).max()) * .89 * 32767).astype(np.int16)
subprocess.run(["ffmpeg", "-v", "error", "-y", "-f", "s16le", "-ar", str(SR), "-ac", "1", "-i", "-", "-ar", "44100", "-c:a", "libmp3lame", "-b:a", "160k", str(ROOT / "voice/full/full.mp3")], input=pcm.tobytes(), check=True)
print("ok", len(pcm) / SR, "c")
