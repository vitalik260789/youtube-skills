"""Тайминги слов озвучки (faster-whisper) -> voice/align/NN_words.json. python3 tools/words.py 07 08 ..."""
import json, pathlib, subprocess, sys
import numpy as np
from faster_whisper import WhisperModel
ROOT = pathlib.Path(__file__).resolve().parent.parent
(ROOT / "voice" / "align").mkdir(parents=True, exist_ok=True)
m = WhisperModel("medium", device="cpu", compute_type="int8")
for b in sys.argv[1:]:
    pcm = subprocess.run(["ffmpeg", "-v", "error", "-i", str(ROOT / "voice" / "full" / "full.mp3") if b == "full" else str(ROOT / "voice" / "out" / f"{b}.mp3"), "-ac", "1", "-ar", "16000", "-f", "f32le", "-"], capture_output=True, check=True).stdout
    segs, _ = m.transcribe(np.frombuffer(pcm, np.float32), language="ru", word_timestamps=True, beam_size=5)
    words = [{"w": w.word.strip(), "t0": round(w.start, 2), "t1": round(w.end, 2)} for s in segs for w in s.words]
    (ROOT / "voice" / "align" / f"{b}_words.json").write_text(json.dumps(words, ensure_ascii=False, indent=0), encoding="utf-8")
    print(b, len(words), "words", flush=True)
